import { supabase } from "@/lib/supabase";
import { Ionicons } from "@expo/vector-icons";
import { Alert, Image, StyleSheet, TouchableOpacity, View } from "react-native"; // Añadí Alert

type Props = {
    uri: string;
    onCancel: () => void;
    newPhoto: () => void;
    onSave: (uri: string) => void;
};

export function ImagePreview({ uri, onCancel, newPhoto, onSave }: Props) {

  const uploadImage = async (uri: string) => {
    try { 
      // 1. Convertir imagen a ArrayBuffer
      const fileData = await fetch(uri).then(res => res.arrayBuffer());     
      // 2. Crear nombre único
      const fileName = `public/photo-${Date.now()}.jpg`;
     // nombre del archivo > fileName
      
      // 3. Subir a Supabase Storage
      const { error: storageError } = await supabase.storage
        .from("images")  
        .upload(fileName, fileData, {
          contentType: "image/jpeg",
        });

      if (storageError) {
        Alert.alert("Error Storage", storageError.message);
        return;  // dice q si hay error se sale
      }
      
    

      // 4. Obtener URL pública
      const { data: urlData } = supabase.storage
        .from("images")  
        .getPublicUrl(fileName);

      const publicUrl = urlData.publicUrl;
    

      // 5. Guardar en Base de Datos (tabla 'images')
    
      const { data: insertData, error: dbError } = await supabase
        .from("images")
        .insert([{
          url: publicUrl  
        }])
        .select();  // ← Añadido para ver qué se insertó

      if (dbError) {
        console.error(" Error al guardar en BD:", dbError.message);
        Alert.alert("Error BD", dbError.message);
        return; 
      }
      
      onSave(publicUrl); 
      
    } catch (error) {
      console.error("Error", error);
      
    }
  };

  return (
    <View style={styles.container}>
      <Image style={styles.photo} source={{ uri }} />
      <View style={styles.buttons}>
        <TouchableOpacity onPress={onCancel}>
          <Ionicons name="close" size={32} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => uploadImage(uri)}>
          <Ionicons name="save-outline" size={32} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={newPhoto}>
          <Ionicons name="camera-outline" size={32} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "black",
  },
  photo: {
    height: "100%",
    objectFit: "contain",
  },
  buttons: {
    display: "flex",
    flexDirection: "row",
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "space-around",
  },
});