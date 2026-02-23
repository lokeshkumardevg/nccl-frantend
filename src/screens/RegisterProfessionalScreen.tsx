import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text, TextInput, Button, Avatar } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { selectUserProfile } from '../redux/slices/userSlice';
import { useCreateNetworkItemMutation, useUploadImageMutation } from '../redux/slices/apiSlice';
import { launchImageLibrary } from 'react-native-image-picker';
import { getBaseURL } from '../config/config';

const RegisterProfessionalScreen = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const userProfile = useSelector(selectUserProfile);
    const [createNetworkItem, { isLoading }] = useCreateNetworkItemMutation();
    const [uploadImage] = useUploadImageMutation();

    const category = route.params?.category || 'Professional';
    const singularCategory = category.endsWith('s') ? category.slice(0, -1).toLowerCase() : category.toLowerCase();

    React.useEffect(() => {
        navigation.setOptions({ title: `Add ${singularCategory}` });
    }, [navigation, singularCategory]);

    // Category Groupings
    const isPlace = ['Academies', 'Grounds', 'Box Cricket & Nets'].includes(category);
    const isBusiness = ['Shops'].includes(category);
    const isPro = ['Umpires', 'Scorers', 'Commentators', 'Streamers', 'Physio & Fitness', 'Personal Coaching'].includes(category);
    const isOrg = ['Organisers', 'Associations', 'Teams'].includes(category);

    // Form states
    const [name, setName] = useState(userProfile?.name || '');
    const [phone, setPhone] = useState(userProfile?.phone || '');
    const [city, setCity] = useState(userProfile?.location || '');
    const [feesPerMatch, setFeesPerMatch] = useState('');
    const [feesPerDay, setFeesPerDay] = useState('');
    const [experience, setExperience] = useState('');
    const [address, setAddress] = useState('');
    const [facilities, setFacilities] = useState<string[]>([]);
    const [brands, setBrands] = useState<string[]>([]);
    const [stdCode, setStdCode] = useState('');
    const [landline, setLandline] = useState('');
    const [contactPerson, setContactPerson] = useState('');
    const [secondaryPhone, setSecondaryPhone] = useState('');
    const [description, setDescription] = useState('');
    const [uploadedImageUrl, setUploadedImageUrl] = useState('');

    const toggleFacility = React.useCallback((facility: string) => {
        setFacilities(prev =>
            prev.includes(facility) ? prev.filter(f => f !== facility) : [...prev, facility]
        );
    }, []);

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
                name: asset.fileName || 'upload.jpg',
            } as any);

            try {
                const uploadResult = await uploadImage(formData).unwrap();
                setUploadedImageUrl(uploadResult.url);
                Alert.alert('Success', 'Image uploaded successfully!');
            } catch (err) {
                console.error('Upload failed:', err);
                Alert.alert('Error', 'Failed to upload image');
            }
        }
    }, [uploadImage]);

    const handlePublish = React.useCallback(async () => {
        if (!name || !phone || !city) {
            Alert.alert('Error', 'Please fill all required fields');
            return;
        }

        try {
            await createNetworkItem({
                name,
                category,
                location: city,
                contact_number: phone,
                fees_per_match: Number(feesPerMatch),
                fees_per_day: Number(feesPerDay),
                experience_years: Number(experience),
                address,
                city,
                std_code: stdCode,
                landline_number: landline,
                contact_person_name: contactPerson,
                secondary_contact_number: secondaryPhone,
                description,
                facilities,
                brands,
                image_url: uploadedImageUrl,
                user_id: userProfile?._id || userProfile?.id || 'anonymous',
                is_premium: false,
                total_points: 0,
                stats_count: 0,
                rating: 0,
                review_count: 0
            }).unwrap();

            Alert.alert('Success', `Successfully registered ${singularCategory}!`);
            navigation.goBack();
        } catch (error) {
            console.error('Failed to register:', error);
            Alert.alert('Error', 'Failed to register. Please try again.');
        }
    }, [name, phone, city, feesPerMatch, feesPerDay, experience, address, stdCode, landline, contactPerson, secondaryPhone, description, facilities, brands, uploadedImageUrl, userProfile, createNetworkItem, singularCategory, navigation, category]);

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.photoSection}>
                    <View style={styles.avatarContainer}>
                        {uploadedImageUrl ? (
                            <Avatar.Image size={120} source={{ uri: `${getBaseURL()}${uploadedImageUrl}` }} style={styles.avatar} />
                        ) : (
                            <Avatar.Icon size={120} icon={isPlace ? "home-city" : isBusiness ? "store" : "account"} style={styles.avatar} color="#ccc" />
                        )}
                        <TouchableOpacity style={styles.cameraButton} onPress={handleImagePick}>
                            <MaterialCommunityIcons name="camera" size={20} color="white" />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.changePhotoText} onPress={handleImagePick}>
                        {uploadedImageUrl ? 'Change Photo' : `Add Photo`}
                    </Text>
                </View>

                <TextInput
                    label={`${isPlace ? (category === 'Academies' ? 'Academy' : 'Ground') : isBusiness ? 'Shop' : isOrg ? 'Organisation' : 'Name'} name *`}
                    value={name}
                    onChangeText={setName}
                    mode="flat"
                    style={styles.input}
                    activeUnderlineColor="rgb(212, 175, 55)"
                />

                <TextInput
                    label="Contact number *"
                    value={phone}
                    onChangeText={setPhone}
                    mode="flat"
                    keyboardType="phone-pad"
                    style={styles.input}
                    activeUnderlineColor="rgb(212, 175, 55)"
                />

                <TextInput
                    label="City *"
                    value={city}
                    onChangeText={setCity}
                    mode="flat"
                    style={styles.input}
                    activeUnderlineColor="rgb(212, 175, 55)"
                />

                {isPlace && (
                    <TextInput
                        label="Full Address *"
                        value={address}
                        onChangeText={setAddress}
                        mode="flat"
                        style={styles.input}
                        activeUnderlineColor="rgb(212, 175, 55)"
                        multiline
                    />
                )}

                {isPro && (
                    <>
                        <View style={styles.feesRow}>
                            <View style={styles.feeInputContainer}>
                                <TextInput
                                    label="Fees"
                                    value={feesPerMatch}
                                    onChangeText={setFeesPerMatch}
                                    mode="flat"
                                    keyboardType="numeric"
                                    style={styles.feeInput}
                                    activeUnderlineColor="rgb(212, 175, 55)"
                                />
                                <Text style={styles.feeLabel}>Per match (20 ov.)</Text>
                            </View>
                            <View style={styles.feeInputContainer}>
                                <TextInput
                                    label="Fees"
                                    value={feesPerDay}
                                    onChangeText={setFeesPerDay}
                                    mode="flat"
                                    keyboardType="numeric"
                                    style={styles.feeInput}
                                    activeUnderlineColor="rgb(212, 175, 55)"
                                />
                                <Text style={styles.feeLabel}>per day</Text>
                            </View>
                        </View>

                        <View style={styles.experienceContainer}>
                            <Text style={styles.experienceLabel}>Total {singularCategory} experience (approx)</Text>
                            <View style={styles.experienceInputRow}>
                                <TextInput
                                    value={experience}
                                    onChangeText={setExperience}
                                    mode="outlined"
                                    keyboardType="numeric"
                                    style={styles.experienceInput}
                                />
                                <Text style={styles.yrsText}>yrs</Text>
                            </View>
                        </View>
                    </>
                )}

                {isPlace && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Facilities</Text>
                        <View style={styles.chipsRow}>
                            {['Floodlights', 'Parking', 'Pavillion', 'Drinking Water', 'Washroom', 'Canteen'].map(f => (
                                <TouchableOpacity
                                    key={f}
                                    style={[styles.chip, facilities.includes(f) && styles.activeChip]}
                                    onPress={() => toggleFacility(f)}
                                >
                                    <Text style={[styles.chipText, facilities.includes(f) && styles.activeChipText]}>{f}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                )}

                {isBusiness && (
                    <>
                        <View style={styles.landlineRow}>
                            <View style={styles.stdCodeContainer}>
                                <TextInput
                                    label="Std code"
                                    value={stdCode}
                                    onChangeText={setStdCode}
                                    mode="flat"
                                    keyboardType="numeric"
                                    style={styles.landlineInput}
                                    activeUnderlineColor="rgb(212, 175, 55)"
                                />
                            </View>
                            <View style={styles.landlineNumContainer}>
                                <TextInput
                                    label="Landline number"
                                    value={landline}
                                    onChangeText={setLandline}
                                    mode="flat"
                                    keyboardType="numeric"
                                    style={styles.landlineInput}
                                    activeUnderlineColor="rgb(212, 175, 55)"
                                />
                            </View>
                        </View>

                        <TextInput
                            label="Contact person name *"
                            value={contactPerson}
                            onChangeText={setContactPerson}
                            mode="flat"
                            style={styles.input}
                            activeUnderlineColor="rgb(212, 175, 55)"
                        />

                        <TextInput
                            label="Secondary contact number"
                            value={secondaryPhone}
                            onChangeText={setSecondaryPhone}
                            mode="flat"
                            keyboardType="phone-pad"
                            style={styles.input}
                            activeUnderlineColor="rgb(212, 175, 55)"
                        />

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>About your shop</Text>
                            <TextInput
                                placeholder="Describe your shop here"
                                value={description}
                                onChangeText={setDescription}
                                mode="outlined"
                                multiline
                                numberOfLines={5}
                                style={styles.textArea}
                                outlineColor="#eee"
                                activeOutlineColor="rgb(212, 175, 55)"
                            />
                        </View>

                        <TextInput
                            label="Brands specialized in (e.g. SG, SS, Adidas)"
                            value={brands.join(', ')}
                            onChangeText={(text) => setBrands(text.split(',').map(b => b.trim()))}
                            mode="flat"
                            style={[styles.input, { marginTop: 20 }]}
                            activeUnderlineColor="rgb(212, 175, 55)"
                        />
                    </>
                )}
            </ScrollView>

            {/* Bottom Actions */}
            <View style={styles.bottomBar}>
                <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.publishButton, isLoading && styles.disabledButton]}
                    onPress={handlePublish}
                    disabled={isLoading}
                >
                    <Text style={styles.publishButtonText}>{isLoading ? 'Publishing...' : 'Publish'}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FAFAFA' },
    scrollContent: { padding: 16 },
    photoSection: { alignItems: 'center', marginVertical: 20 },
    avatarContainer: { position: 'relative' },
    avatar: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#eee' },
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
        borderWidth: 2,
        borderColor: 'white',
    },
    changePhotoText: { color: 'rgb(212, 175, 55)', marginTop: 8, fontWeight: '500' },
    input: { backgroundColor: 'transparent', marginBottom: 12 },
    feesRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
    feeInputContainer: { width: '48%' },
    feeInput: { backgroundColor: 'transparent' },
    feeLabel: { fontSize: 12, color: '#666', marginTop: 4 },
    experienceContainer: { marginTop: 20 },
    experienceLabel: { fontSize: 14, color: '#666' },
    experienceInputRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
    experienceInput: { width: 80, height: 50, backgroundColor: 'white' },
    yrsText: { marginLeft: 10, color: '#666' },
    section: { marginTop: 20 },
    sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 12 },
    chipsRow: { flexDirection: 'row', flexWrap: 'wrap' },
    chip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    activeChip: {
        backgroundColor: '#E0F2F1',
        borderColor: 'rgb(212, 175, 55)',
    },
    chipText: { fontSize: 12, color: '#666' },
    activeChipText: { color: 'rgb(212, 175, 55)', fontWeight: 'bold' },
    bottomBar: {
        flexDirection: 'row',
        height: 60,
        borderTopWidth: 1,
        borderColor: '#eee',
    },
    cancelButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
    },
    cancelButtonText: { color: '#666', fontSize: 16, fontWeight: '500' },
    publishButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgb(212, 175, 55)', // Teal from screenshot
    },
    publishButtonText: { color: 'white', fontSize: 16, fontWeight: '500' },
    disabledButton: { opacity: 0.7 },
    landlineRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    stdCodeContainer: { width: '30%' },
    landlineNumContainer: { width: '65%' },
    landlineInput: { backgroundColor: 'transparent' },
    textArea: { backgroundColor: 'white', minHeight: 120 },
});

export default RegisterProfessionalScreen;
