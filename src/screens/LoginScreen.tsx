import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Dimensions, StatusBar, Image } from 'react-native';
import { Text, TextInput, Button, Card, Snackbar, SegmentedButtons } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, registerUser } from '../redux/slices/userSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    FadeIn,
    Layout
} from 'react-native-reanimated';
import LoadingOverlay from '../components/LoadingOverlay';

const { width } = Dimensions.get('window');

const LoginScreen = () => {
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state: any) => state.user);

    const [isRegister, setIsRegister] = useState(false);

    // Form states
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [location, setLocation] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('player');

    // Snackbar state
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarColor, setSnackbarColor] = useState('#D32F2F');

    useEffect(() => {
        if (error) {
            showMessage(error);
        }
    }, [error]);

    const showMessage = (msg: any, isError = true) => {
        const messageString = typeof msg === 'string' ? msg : JSON.stringify(msg);
        setSnackbarMessage(messageString);
        setSnackbarColor(isError ? '#FF5252' : '#4CAF50');
        setSnackbarVisible(true);
    };

    const toggleMode = () => {
        setIsRegister(!isRegister);
    };

    const validate = () => {
        if (!phone || phone.trim().length !== 10 || !/^\d{10}$/.test(phone)) {
            showMessage('Enter a valid 10-digit phone number');
            return false;
        }

        if (isRegister) {
            if (!name || name.trim().length < 3) {
                showMessage('Name must be at least 3 characters');
                return false;
            }
            if (!location || location.trim().length < 3) {
                showMessage('Location is required');
                return false;
            }
            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showMessage('Enter a valid email address');
                return false;
            }
        }
        return true;
    };

    const handleSubmit = async () => {
        if (!validate()) return;

        try {
            if (isRegister) {
                // Register flow
                if (!name || !location) {
                    showMessage("Please fill all fields"); // Changed from alert to showMessage
                    return;
                }
                const resultAction = await dispatch(registerUser({ name, phone, location, email, roles: [role] }) as any); // Removed password as it's not in state
                if (registerUser.fulfilled.match(resultAction)) {
                    // On success, switch to login or auto-login
                    // For now, let's switch to login mode so they can sign in
                    setIsRegister(false); // Changed setIsLogin to setIsRegister
                    showMessage("Registration successful! Please login.", false); // Changed from alert to showMessage
                } else {
                    showMessage("Registration failed. Please try again."); // Changed from alert to showMessage
                }
            } else {
                // Login flow
                const resultAction = await dispatch(loginUser({ phone }) as any); // Removed password as it's not in state
                if (loginUser.fulfilled.match(resultAction)) {
                    showMessage('Login successful!', false);
                }
            }
        } catch (err) {
            showMessage('Something went wrong. Try again.');
        }
    };

    // Animated Styles
    const loginFormStyle = useAnimatedStyle(() => {
        const isActive = !isRegister;
        return {
            opacity: withTiming(isActive ? 1 : 0),
            transform: [{ scale: withSpring(isActive ? 1 : 0.95) }],
            zIndex: isActive ? 1 : 0,
            position: isActive ? 'relative' : 'absolute',
            width: '100%',
        };
    });

    const registerFormStyle = useAnimatedStyle(() => {
        const isActive = isRegister;
        return {
            opacity: withTiming(isActive ? 1 : 0),
            transform: [{ scale: withSpring(isActive ? 1 : 0.95) }],
            zIndex: isActive ? 1 : 0,
            position: isActive ? 'relative' : 'absolute',
            width: '100%',
        };
    });

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />

            {/* Background Decorative Circles */}
            <View style={styles.bgCircle1} />
            <View style={styles.bgCircle2} />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <Animated.View entering={FadeIn.duration(800)} style={styles.header}>
                        <View style={styles.logoContainer}>
                            <Image
                                source={require('../assets/logo.png')}
                                style={styles.logo}
                                resizeMode="contain"
                            />
                        </View>
                        <Text style={styles.title}><Text style={styles.proText}>NCCL</Text></Text>
                        <Text style={styles.subtitle}>
                            National Corporate Cricket League
                        </Text>
                    </Animated.View>

                    <Card style={styles.card}>
                        <Card.Content style={styles.cardContent}>
                            <Animated.View style={loginFormStyle}>
                                <Text style={styles.formTitle}>Login</Text>
                                <TextInput
                                    label="Mobile Number"
                                    value={phone}
                                    onChangeText={setPhone}
                                    mode="flat"
                                    keyboardType="phone-pad"
                                    style={styles.input}
                                    activeUnderlineColor="rgb(212, 175, 55)"
                                    left={<TextInput.Icon icon="phone" color="rgb(212, 175, 55)" />}
                                />
                                <Button
                                    mode="contained"
                                    onPress={handleSubmit}
                                    style={styles.mainButton}
                                    contentStyle={styles.buttonInner}
                                    buttonColor="rgb(212, 175, 55)"
                                >
                                    Login Now
                                </Button>
                            </Animated.View>

                            <Animated.View style={registerFormStyle}>
                                <Text style={styles.formTitle}>Register</Text>

                                <SegmentedButtons
                                    value={role}
                                    onValueChange={setRole}
                                    buttons={[
                                        { value: 'player', label: 'Player', icon: 'account' },
                                        { value: 'team', label: 'Team', icon: 'account-group' },
                                    ]}
                                    style={styles.roleSelector}
                                    theme={{ colors: { secondaryContainer: '#E0F2F1' } }}
                                />

                                <TextInput
                                    label={role === 'team' ? "Team Name" : "Full Name"}
                                    value={name}
                                    onChangeText={setName}
                                    mode="flat"
                                    style={styles.input}
                                    activeUnderlineColor="rgb(212, 175, 55)"
                                    left={<TextInput.Icon icon={role === 'team' ? "shield-account" : "account"} color="rgb(212, 175, 55)" />}
                                />
                                <TextInput
                                    label="Mobile Number"
                                    value={phone}
                                    onChangeText={setPhone}
                                    mode="flat"
                                    keyboardType="phone-pad"
                                    style={styles.input}
                                    activeUnderlineColor="rgb(212, 175, 55)"
                                    left={<TextInput.Icon icon="phone" color="rgb(212, 175, 55)" />}
                                />
                                <TextInput
                                    label="City"
                                    value={location}
                                    onChangeText={setLocation}
                                    mode="flat"
                                    style={styles.input}
                                    activeUnderlineColor="rgb(212, 175, 55)"
                                    left={<TextInput.Icon icon="map-marker" color="rgb(212, 175, 55)" />}
                                />
                                <Button
                                    mode="contained"
                                    onPress={handleSubmit}
                                    style={styles.mainButton}
                                    contentStyle={styles.buttonInner}
                                    buttonColor="rgb(212, 175, 55)"
                                >
                                    Register as {role === 'team' ? 'Team' : 'Player'}
                                </Button>
                            </Animated.View>

                            <TouchableOpacity onPress={toggleMode} style={styles.toggleContainer}>
                                <Text style={styles.toggleText}>
                                    {isRegister ? 'Already a player? ' : 'New to CricHeroes? '}
                                    <Text style={styles.toggleAction}>
                                        {isRegister ? 'Login Here' : 'Join Now'}
                                    </Text>
                                </Text>
                            </TouchableOpacity>
                        </Card.Content>
                    </Card>

                    {/* Social Login Placeholders */}
                    <View style={styles.socialContainer}>
                        <Text style={styles.orText}>OR LOGIN WITH</Text>
                        <View style={styles.socialButtons}>
                            <TouchableOpacity style={styles.socialIcon}>
                                <MaterialCommunityIcons name="google" size={24} color="#DB4437" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.socialIcon}>
                                <MaterialCommunityIcons name="facebook" size={24} color="#4267B2" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.socialIcon}>
                                <MaterialCommunityIcons name="apple" size={24} color="#000" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            <LoadingOverlay
                visible={loading}
                message={isRegister ? 'Creating your profile...' : 'Getting you back in...'}
            />

            <Snackbar
                visible={snackbarVisible}
                onDismiss={() => setSnackbarVisible(false)}
                duration={3000}
                style={[styles.snackbar, { borderBottomColor: snackbarColor }]}
                action={{
                    label: 'OK',
                    onPress: () => setSnackbarVisible(false),
                }}
            >
                {snackbarMessage}
            </Snackbar>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0D0D0D', // Rich Black for premium feel
    },
    bgCircle1: {
        position: 'absolute',
        top: -100,
        right: -100,
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: 'rgba(212, 175, 55, 0.08)', // Faint Metallic Gold
    },
    bgCircle2: {
        position: 'absolute',
        bottom: -50,
        left: -50,
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: 'rgba(192, 192, 192, 0.15)', // New Sterling Silver accent
    },
    scrollContent: {
        padding: 24,
        paddingTop: 80,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logoContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 10,
        shadowColor: 'rgb(212, 175, 55)',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        marginBottom: 20,
        borderWidth: 2,
        borderColor: 'rgb(212, 175, 55)',
    },
    logo: {
        width: 100,
        height: 100,
    },
    title: {
        fontSize: 40,
        fontWeight: '900',
        color: '#000',
        letterSpacing: 2,
    },
    proText: {
        color: 'rgb(212, 175, 55)',
    },
    subtitle: {
        fontSize: 15,
        color: '#6B7280',
        textAlign: 'center',
        marginTop: 10,
        paddingHorizontal: 20,
        lineHeight: 22,
    },
    card: {
        borderRadius: 24,
        elevation: 5,
        backgroundColor: '#FFF',
        paddingVertical: 10,
        minHeight: 320,
        shadowColor: '#000',
        shadowRadius: 12,
        borderWidth: 1.5,
        borderColor: 'rgb(192, 192, 192)', // Sterling Silver border
    },
    cardContent: {
        minHeight: 280,
    },
    formTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 24,
        textAlign: 'center',
    },
    input: {
        marginBottom: 20,
        backgroundColor: 'transparent',
    },
    mainButton: {
        marginTop: 10,
        borderRadius: 14,
        elevation: 2,
    },
    buttonInner: {
        height: 54,
    },
    toggleContainer: {
        marginTop: 24,
        alignItems: 'center',
    },
    roleSelector: {
        marginBottom: 20,
    },
    toggleText: {
        fontSize: 14,
        color: '#4B5563',
    },
    toggleAction: {
        fontWeight: 'bold',
        color: 'rgb(212, 175, 55)',
    },
    socialContainer: {
        marginTop: 40,
        alignItems: 'center',
    },
    orText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#9CA3AF',
        letterSpacing: 2,
        marginBottom: 24,
    },
    socialButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
    },
    socialIcon: {
        width: 54,
        height: 54,
        borderRadius: 18,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    snackbar: {
        backgroundColor: '#333',
        borderBottomWidth: 4,
        borderRadius: 8,
        margin: 16,
    },
});

export default LoginScreen;
