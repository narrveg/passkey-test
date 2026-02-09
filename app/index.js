import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

// IMPORTANTE: Fíjate en los dos puntos ".." para subir un nivel y buscar modules
import * as MyAndroidPasskey from '../modules/my-android-passkey';

const MOCK_REGISTER_JSON = JSON.stringify({
    challenge: "c29tZS1yYW5kb20tY2hhbGxlbmdlLWJhc2U2NA",
    rp: {
        name: "Mi App Passkey",
        id: "passkeys-codelab.glitch.me",           // Android intentará hacer una petición GET a: 👉 https://passkeys-codelab.glitch.me/.well-known/assetlinks.json
    },
    user: {
        id: "dXNlcl9pZF8xMjM",
        name: "usuario@ejemplo.com",
        displayName: "Usuario Ejemplo",
    },
    pubKeyCredParams: [
        { alg: -7, type: "public-key" },
        { alg: -257, type: "public-key" },
    ],
    timeout: 60000,
    attestation: "none",
    authenticatorSelection: {
        authenticatorAttachment: "platform",
        userVerification: "required",
        residentKey: "required"
    }
});

export default function Page() {

    const handleRegister = async () => {
        try {
            console.log("Intentando crear passkey desde app/index.js...");

            const response = await MyAndroidPasskey.createPasskey(MOCK_REGISTER_JSON);

            console.log("Respuesta:", response);
            Alert.alert("¡Éxito!", "Passkey creada");
        } catch (e) {
            console.log("Error Nativo:", e.message);
            Alert.alert("Respuesta del Sistema", e.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Passkey con Expo Router</Text>
            <Text style={styles.subtitle}>Ruta: app/index.js</Text>

            <View style={{ height: 20 }} />

            <Button title="Crear Passkey" onPress={handleRegister} />

            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
    }
});