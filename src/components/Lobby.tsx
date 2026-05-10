import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert
} from 'react-native';
import { useGame } from '../context/GameContext';

export const Lobby: React.FC = () => {
    const { createRoom, joinRoom } = useGame();
    const [name, setName] = useState('');
    const [roomCode, setRoomCode] = useState('');
    const [mode, setMode] = useState<'menu' | 'join'>('menu');
    const [error, setError] = useState<string | null>(null);

    const handleCreate = async () => {
        if (!name) {
            setError('Please enter your name');
            return;
        }
        setError(null);
        try {
            await createRoom(name);
        } catch (err: any) {
            setError(err.toString());
            Alert.alert('Error', err.toString());
        }
    };

    const handleJoin = async () => {
        if (!name || !roomCode) {
            setError('Please enter name and room code');
            return;
        }
        setError(null);
        try {
            await joinRoom(roomCode, name);
        } catch (err: any) {
            setError(err.toString());
            Alert.alert('Error', err.toString());
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.backgroundBlob1} />
                <View style={styles.backgroundBlob2} />

                <View style={styles.card}>
                    <Text style={styles.title}>
                        <Text style={styles.titleBlue}>LELAM</Text>{' '}
                        <Text style={styles.titlePurple}>28</Text>
                    </Text>
                    <Text style={styles.subtitle}>Multiplayer Card Game</Text>

                    {error && (
                        <View style={styles.errorContainer}>
                            <Text style={styles.errorText}>
                                <Text style={{ fontWeight: 'bold' }}>Error: </Text>
                                {error}
                            </Text>
                        </View>
                    )}

                    <View style={styles.form}>
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Your Name</Text>
                            <TextInput
                                style={styles.input}
                                value={name}
                                onChangeText={setName}
                                placeholder="Enter Name..."
                                placeholderTextColor="rgba(255,255,255,0.2)"
                            />
                        </View>

                        <View style={styles.divider} />
                        <Text style={styles.menuLabel}>Game Menu</Text>

                        {mode === 'menu' && (
                            <View style={styles.buttonRow}>
                                <TouchableOpacity
                                    style={[styles.button, styles.createButton, !name && styles.disabledButton]}
                                    onPress={handleCreate}
                                    disabled={!name}
                                >
                                    <Text style={styles.buttonText}>Create Room</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.button, styles.secondaryButton, !name && styles.disabledButton]}
                                    onPress={() => setMode('join')}
                                    disabled={!name}
                                >
                                    <Text style={styles.buttonText}>Join Room</Text>
                                </TouchableOpacity>
                            </View>
                        )}

                        {mode === 'join' && (
                            <View style={styles.joinContainer}>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Room Code</Text>
                                    <TextInput
                                        style={[styles.input, styles.roomCodeInput]}
                                        value={roomCode}
                                        onChangeText={(text) => setRoomCode(text.toUpperCase())}
                                        placeholder="######"
                                        placeholderTextColor="rgba(255,255,255,0.2)"
                                        maxLength={6}
                                        autoCapitalize="characters"
                                    />
                                </View>
                                <TouchableOpacity
                                    style={[styles.button, styles.joinActionButton]}
                                    onPress={handleJoin}
                                >
                                    <Text style={styles.buttonText}>Enter Room</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.cancelButton}
                                    onPress={() => {
                                        setMode('menu');
                                        setError(null);
                                    }}
                                >
                                    <Text style={styles.cancelText}>Cancel</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
    },
    backgroundBlob1: {
        position: 'absolute',
        top: -100,
        left: -100,
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: 'rgba(147, 51, 234, 0.2)', // Purple
    },
    backgroundBlob2: {
        position: 'absolute',
        bottom: -100,
        right: -100,
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: 'rgba(37, 99, 235, 0.2)', // Blue
    },
    card: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        padding: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 10,
    },
    title: {
        fontSize: 36,
        fontWeight: '900',
        textAlign: 'center',
        letterSpacing: -1,
        marginBottom: 8,
    },
    titleBlue: {
        color: '#60a5fa',
    },
    titlePurple: {
        color: '#a78bfa',
    },
    subtitle: {
        textAlign: 'center',
        color: '#9ca3af',
        fontSize: 12,
        textTransform: 'uppercase',
        letterSpacing: 2,
        marginBottom: 32,
    },
    errorContainer: {
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.5)',
        padding: 12,
        borderRadius: 8,
        marginBottom: 24,
    },
    errorText: {
        color: '#fecaca',
        fontSize: 14,
    },
    form: {
        gap: 24,
    },
    inputContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    label: {
        fontSize: 10,
        fontWeight: '700',
        color: '#9ca3af',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 8,
    },
    input: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
        padding: 0,
    },
    roomCodeInput: {
        textAlign: 'center',
        fontSize: 24,
        letterSpacing: 8,
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        marginTop: 16,
    },
    menuLabel: {
        textAlign: 'center',
        fontSize: 10,
        color: '#6b7280',
        textTransform: 'uppercase',
        letterSpacing: 2,
        marginBottom: 16,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 16,
    },
    button: {
        flex: 1,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    createButton: {
        backgroundColor: '#2563eb', // blue-600
    },
    secondaryButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    joinActionButton: {
        backgroundColor: '#9333ea', // purple-600
        width: '100%',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
    disabledButton: {
        opacity: 0.5,
    },
    joinContainer: {
        gap: 16,
    },
    cancelButton: {
        alignItems: 'center',
        paddingVertical: 8,
    },
    cancelText: {
        color: '#6b7280',
        fontSize: 14,
    },
});
