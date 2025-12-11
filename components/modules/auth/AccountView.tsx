import { supabase } from '@/lib/supabase'
import { Session } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import Avatar from './AvatarView'

export default function AccountView({ session }: { session: Session }) {
    const [loading, setLoading] = useState(true)
    const [username, setUsername] = useState('')
    const [website, setWebsite] = useState('')
    const [avatarUrl, setAvatarUrl] = useState<string | null>('')

    useEffect(() => {
        if (session) getProfile()
    }, [session])

    async function getProfile() {
        try {
            setLoading(true)
            if (!session?.user) throw new Error('No user on the session!')

            const { data, error, status } = await supabase
                .from('profiles')
                .select(`username, website, avatar_url`)
                .eq('id', session.user.id)
                .single()

            if (error && status !== 406) throw error

            if (data) {
                setUsername(data.username)
                setWebsite(data.website)
                setAvatarUrl(data.avatar_url)
            }
        } catch (error) {
            if (error instanceof Error) Alert.alert(error.message)
        } finally {
            setLoading(false)
        }
    }

    async function updateProfile({
        username,
        website,
        avatar_url,
    }: {
        username: string
        website: string
        avatar_url: string | null
    }) {
        try {
            setLoading(true)
            if (!session?.user) throw new Error('No user on the session!')

            const updates = {
                id: session.user.id,
                username,
                website,
                avatar_url,
                updated_at: new Date(),
            }

            const { error } = await supabase.from('profiles').upsert(updates)
            if (error) throw error
        } catch (error) {
            if (error instanceof Error) Alert.alert(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <View style={styles.container}>
            {/* AVATAR */}
            <View style={styles.verticallySpaced}>
                <Avatar
                    size={150}
                    url={avatarUrl}
                    onUpload={(url: string) => {
                        setAvatarUrl(url)
                        updateProfile({ username, website, avatar_url: url })
                    }}
                />
            </View>

            {/* EMAIL */}
            <View style={[styles.verticallySpaced, styles.mt20]}>
                <Text>Email</Text>
                <TextInput value={session?.user?.email} editable={false} style={styles.input} />
            </View>

            {/* USERNAME */}
            <View style={styles.verticallySpaced}>
                <Text>Username</Text>
                <TextInput
                    value={username || ''}
                    onChangeText={(text) => setUsername(text)}
                    style={styles.input}
                />
            </View>

            {/* WEBSITE */}
            <View style={styles.verticallySpaced}>
                <Text>Website</Text>
                <TextInput
                    value={website || ''}
                    onChangeText={(text) => setWebsite(text)}
                    style={styles.input}
                />
            </View>

            {/* UPDATE PROFILE BUTTON */}
            <View style={[styles.verticallySpaced, styles.mt20]}>
                <TouchableOpacity
                    onPress={() => updateProfile({ username, website, avatar_url: avatarUrl })}
                    disabled={loading}
                    style={styles.button}
                >
                    <Text style={styles.buttonText}>{loading ? 'Loading...' : 'Update'}</Text>
                </TouchableOpacity>
            </View>

            {/* SIGN OUT */}
            <View style={styles.verticallySpaced}>
                <TouchableOpacity onPress={() => supabase.auth.signOut()} style={styles.button}>
                    <Text style={styles.buttonText}>Sign Out</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginTop: 40,
        padding: 12,
    },
    verticallySpaced: {
        paddingTop: 4,
        paddingBottom: 4,
        alignSelf: 'stretch',
        alignItems: 'center',
    },
    mt20: {
        marginTop: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 8,
        borderRadius: 6,
    },
    button: {
        backgroundColor: '#007bff',
        padding: 10,
        borderRadius: 6,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
})