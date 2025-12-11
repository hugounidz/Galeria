import { Button, StyleSheet, Text, View } from "react-native";
import { Note } from "../../domain/note.interface";

type Props = {
    note: Note,
    onEdit: (note: Note) => void,
    onDelete: (id: string) => void
}

export function NoteItem({ note, onEdit, onDelete }: Props) {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{note.title}</Text>
            <Text style={styles.description}>{note.description}</Text>
            <Text style={styles.date}>
                {new Date(note.date).toLocaleString()}
            </Text>

            <Button 
                title="Editar"
                color='#ffa200ff'
                onPress={() => onEdit(note)}
            />

            <View style={{ height: 6 }} />

            <Button
                title="Eliminar"
                color="#ffa200ff"
                onPress={() => onDelete(note.id)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 14,
        marginVertical: 8,
        backgroundColor: "#1f2124ff",
        borderRadius: 10
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        color: 'white'
    },
    description: {
        marginTop: 4,
        color: 'white'
    },
    date: {
        marginTop: 6,
        fontSize: 12,
        color: "#555555ff"
    }
});