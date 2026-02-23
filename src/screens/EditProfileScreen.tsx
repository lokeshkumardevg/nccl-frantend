import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { Text, TextInput, Button, IconButton, useTheme, Snackbar, Avatar } from 'react-native-paper';
import DatePicker from 'react-native-date-picker';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { selectUserProfile, updateProfile } from '../redux/slices/userSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTranslation } from 'react-i18next';
import { launchImageLibrary } from 'react-native-image-picker';
import { useUploadImageMutation } from '../redux/slices/apiSlice';
import { getBaseURL } from '../config/config';

const EditProfileScreen = ({ navigation }: any) => {
    const { t } = useTranslation();
    const userProfile = useAppSelector(selectUserProfile);
    const dispatch = useAppDispatch();
    const [loading, setLoading] = useState(false);
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [uploadImage] = useUploadImageMutation();

    // Form states
    const [name, setName] = useState(userProfile?.name || '');
    const [email, setEmail] = useState(userProfile?.email || '');
    const [location, setLocation] = useState(userProfile?.location || '');
    const [gender, setGender] = useState(userProfile?.gender || '');
    const [playingRole, setPlayingRole] = useState(userProfile?.playing_role || '');
    const [battingStyle, setBattingStyle] = useState(userProfile?.batting_style || '');
    const [bowlingStyle, setBowlingStyle] = useState(userProfile?.bowling_style || '');
    const [dob, setDob] = useState(userProfile?.dob || '');
    const [openDob, setOpenDob] = useState(false);

    const calculateProgress = React.useCallback(() => {
        const fields = [name, email, location, gender, playingRole, battingStyle, bowlingStyle, dob];
        const filled = fields.filter(f => f && f.length > 0).length;
        return Math.floor((filled / fields.length) * 100);
    }, [name, email, location, gender, playingRole, battingStyle, bowlingStyle, dob]);

    const handleSave = React.useCallback(async () => {
        setLoading(true);
        try {
            const resultAction = await dispatch(updateProfile({
                name,
                email,
                location,
                gender,
                playing_role: playingRole,
                batting_style: battingStyle,
                bowling_style: bowlingStyle,
                dob,
                progress: calculateProgress()
            }) as any);

            if (updateProfile.fulfilled.match(resultAction)) {
                setSnackbarMessage('Profile updated successfully!');
                setSnackbarVisible(true);
                setTimeout(() => navigation.goBack(), 1500);
            } else {
                setSnackbarMessage('Update failed');
                setSnackbarVisible(true);
            }
        } catch (err) {
            setSnackbarMessage('Something went wrong');
            setSnackbarVisible(true);
        } finally {
            setLoading(false);
        }
    }, [dispatch, name, email, location, gender, playingRole, battingStyle, bowlingStyle, dob, calculateProgress, navigation]);

    const handleImagePick = React.useCallback(async () => {
        const result = await launchImageLibrary({
            mediaType: 'photo',
            quality: 0.8,
        });

        if (result.assets && result.assets.length > 0) {
            const asset = result.assets[0];
            const formData = new FormData();
            formData.append('image', {
                uri: asset.uri,
                type: asset.type,
                name: asset.fileName || 'profile.jpg',
            } as any);

            try {
                const uploadResult = await uploadImage(formData).unwrap();
                // After successful upload, update the profile with the new avatar URL
                await dispatch(updateProfile({ avatar: uploadResult.url }) as any);
                setSnackbarMessage('Profile picture updated!');
                setSnackbarVisible(true);
            } catch (err) {
                console.error('Upload failed:', err);
                setSnackbarMessage('Failed to upload image');
                setSnackbarVisible(true);
            }
        }
    }, [uploadImage, dispatch]);

    React.useEffect(() => {
        navigation.setOptions({
            headerShown: true,
            title: t('profile.edit_profile') || 'Edit Profile',
            headerRight: () => (
                <Button onPress={handleSave} loading={loading} disabled={loading} textColor="white">
                    {t('common.save') || 'Save'}
                </Button>
            ),
        });
    }, [navigation, t, loading, handleSave]);


    return (
        <View style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Photo Section */}
                    <View style={styles.photoSection}>
                        <View style={styles.avatarContainer}>
                            <Avatar.Image
                                size={120}
                                source={userProfile?.avatar ? { uri: `${getBaseURL()}${userProfile.avatar}` } : { uri: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }}
                                style={styles.avatar}
                            />
                            <TouchableOpacity style={styles.cameraButton} onPress={handleImagePick}>
                                <MaterialCommunityIcons name="camera" size={20} color="white" />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.changePhotoText} onPress={handleImagePick}>Change Profile Photo</Text>
                    </View>

                    {/* Personal Info Group */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Personal Information</Text>
                        <TextInput
                            label={t('profile.name') || "Full Name"}
                            value={name}
                            onChangeText={setName}
                            mode="outlined"
                            style={styles.input}
                            outlineColor="#eee"
                            activeOutlineColor="rgb(212, 175, 55)"
                            left={<TextInput.Icon icon="account-outline" />}
                        />
                        <TextInput
                            label={t('profile.email') || "Email"}
                            value={email}
                            onChangeText={setEmail}
                            mode="outlined"
                            keyboardType="email-address"
                            style={styles.input}
                            outlineColor="#eee"
                            activeOutlineColor="rgb(212, 175, 55)"
                            left={<TextInput.Icon icon="email-outline" />}
                        />
                        <TextInput
                            label={t('profile.location') || "City/Location"}
                            value={location}
                            onChangeText={setLocation}
                            mode="outlined"
                            style={styles.input}
                            outlineColor="#eee"
                            activeOutlineColor="rgb(212, 175, 55)"
                            left={<TextInput.Icon icon="map-marker-outline" />}
                        />
                        <TouchableOpacity onPress={() => setOpenDob(true)}>
                            <View pointerEvents="none">
                                <TextInput
                                    label={t('profile.dob') || "Date of Birth"}
                                    value={dob}
                                    mode="outlined"
                                    style={styles.input}
                                    placeholder="YYYY-MM-DD"
                                    outlineColor="#eee"
                                    activeOutlineColor="rgb(212, 175, 55)"
                                    left={<TextInput.Icon icon="calendar-outline" />}
                                />
                            </View>
                        </TouchableOpacity>
                    </View>

                    <DatePicker
                        modal
                        open={openDob}
                        date={dob ? new Date(dob) : new Date()}
                        mode="date"
                        onConfirm={(date: Date) => {
                            setOpenDob(false);
                            setDob(date.toISOString().split('T')[0]);
                        }}
                        onCancel={() => {
                            setOpenDob(false);
                        }}
                    />

                    {/* Cricket Details Group */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Cricket Details</Text>
                        <TextInput
                            label="Playing Role"
                            value={playingRole}
                            onChangeText={setPlayingRole}
                            mode="outlined"
                            style={styles.input}
                            placeholder="e.g. All Rounder, Batsman"
                            outlineColor="#eee"
                            activeOutlineColor="rgb(212, 175, 55)"
                            left={<TextInput.Icon icon="cricket" />}
                        />
                        <View style={styles.row}>
                            <TextInput
                                label="Batting Style"
                                value={battingStyle}
                                onChangeText={setBattingStyle}
                                mode="outlined"
                                style={[styles.input, { flex: 1, marginRight: 8 }]}
                                outlineColor="#eee"
                                activeOutlineColor="rgb(212, 175, 55)"
                            />
                            <TextInput
                                label="Bowling Style"
                                value={bowlingStyle}
                                onChangeText={setBowlingStyle}
                                mode="outlined"
                                style={[styles.input, { flex: 1 }]}
                                outlineColor="#eee"
                                activeOutlineColor="rgb(212, 175, 55)"
                            />
                        </View>
                        <TextInput
                            label="Gender"
                            value={gender}
                            onChangeText={setGender}
                            mode="outlined"
                            style={styles.input}
                            outlineColor="#eee"
                            activeOutlineColor="rgb(212, 175, 55)"
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            <Snackbar
                visible={snackbarVisible}
                onDismiss={() => setSnackbarVisible(false)}
                duration={3000}
            >
                {snackbarMessage}
            </Snackbar>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 40,
    },
    photoSection: {
        alignItems: 'center',
        marginVertical: 24,
    },
    avatarContainer: {
        position: 'relative',
    },
    avatar: {
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    cameraButton: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: 'rgb(212, 175, 55)',
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: 'white',
    },
    changePhotoText: {
        color: 'rgb(212, 175, 55)',
        marginTop: 12,
        fontWeight: '600',
        fontSize: 14,
    },
    section: {
        marginBottom: 24,
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 16,
        borderLeftWidth: 4,
        borderLeftColor: 'rgb(212, 175, 55)',
        paddingLeft: 10,
    },
    input: {
        marginBottom: 12,
        backgroundColor: 'white',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    }
});

export default EditProfileScreen;
