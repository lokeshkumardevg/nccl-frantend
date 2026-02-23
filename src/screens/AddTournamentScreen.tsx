import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { Text, TextInput, Button, Card, Chip, Snackbar } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import DatePicker from 'react-native-date-picker';
import { useCreateTournamentMutation, useUploadImageMutation } from '../redux/slices/apiSlice';
import { useNavigation } from '@react-navigation/native';
import { launchImageLibrary } from 'react-native-image-picker';
import { getBaseURL } from '../config/config';

const AddTournamentScreen = () => {
    const navigation = useNavigation();
    const [createTournament, { isLoading }] = useCreateTournamentMutation();

    const [tournamentName, setTournamentName] = useState('');
    const [startDateObj, setStartDateObj] = useState<Date | null>(null);
    const [endDateObj, setEndDateObj] = useState<Date | null>(null);
    const [openStart, setOpenStart] = useState(false);
    const [openEnd, setOpenEnd] = useState(false);
    const [selectedFormat, setSelectedFormat] = useState('T20');
    const [city, setCity] = useState('');
    const [ground, setGround] = useState('');
    const [ballType, setBallType] = useState('Leather');
    const [organizerName, setOrganizerName] = useState('');
    const [organizerPhone, setOrganizerPhone] = useState('');
    const [description, setDescription] = useState('');
    const [bannerUrl, setBannerUrl] = useState('');
    const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation();

    // Snackbar state
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState('');

    const formats = ['T20', 'ODI', 'Test', 'T10'];
    const ballTypes = ['Leather', 'Tennis (Heavy)', 'Tennis (Light)'];

    const handleSubmit = async () => {
        if (!tournamentName || !startDateObj || !endDateObj) {
            setMessage('Please fill all required fields');
            setVisible(true);
            return;
        }

        try {
            await createTournament({
                name: tournamentName,
                format: selectedFormat,
                start_date: startDateObj.toISOString(),
                end_date: endDateObj.toISOString(),
                status: 'upcoming',
                city,
                ground,
                ball_type: ballType,
                organizer_name: organizerName,
                organizer_phone: organizerPhone,
                description,
                banner_url: bannerUrl,
            }).unwrap();

            Alert.alert('Success', 'Tournament created successfully!', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        } catch (error: any) {
            console.error('Failed to create tournament:', error);
            setMessage(error.data?.message || 'Failed to create tournament');
            setVisible(true);
        }
    };

    const handleImagePick = async () => {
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
                name: asset.fileName || 'banner.jpg',
            } as any);

            try {
                const uploadResult = await uploadImage(formData).unwrap();
                setBannerUrl(uploadResult.url);
                setMessage('Banner uploaded successfully!');
                setVisible(true);
            } catch (err) {
                console.error('Upload failed:', err);
                setMessage('Failed to upload banner');
                setVisible(true);
            }
        }
    };

    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={handleImagePick} style={styles.bannerContainer}>
                        {bannerUrl ? (
                            <Card.Cover source={{ uri: `${getBaseURL()}${bannerUrl}` }} style={styles.banner} />
                        ) : (
                            <View style={styles.placeholderBanner}>
                                <MaterialCommunityIcons name="image-plus" size={48} color="rgb(212, 175, 55)" />
                                <Text style={styles.bannerText}>Add Tournament Banner</Text>
                            </View>
                        )}
                        {isUploading && (
                            <View style={styles.loadingOverlay}>
                                <Text style={{ color: 'white' }}>Uploading...</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                    <Text variant="headlineMedium" style={styles.title}>
                        Create Tournament
                    </Text>
                    <Text variant="bodyMedium" style={styles.subtitle}>
                        Organize your own cricket tournament
                    </Text>
                </View>

                <Card style={styles.card}>
                    <Card.Content>
                        <Text variant="titleMedium" style={styles.sectionTitle}>
                            Tournament Details
                        </Text>

                        <TextInput
                            mode="outlined"
                            label="Tournament Name"
                            value={tournamentName}
                            onChangeText={setTournamentName}
                            placeholder="Enter tournament name"
                            style={styles.input}
                            outlineColor="rgb(212, 175, 55)"
                            activeOutlineColor="rgb(212, 175, 55)"
                        />

                        <TextInput
                            mode="outlined"
                            label="City"
                            value={city}
                            onChangeText={setCity}
                            placeholder="Enter city"
                            style={styles.input}
                            outlineColor="rgb(212, 175, 55)"
                            activeOutlineColor="rgb(212, 175, 55)"
                        />

                        <TextInput
                            mode="outlined"
                            label="Ground"
                            value={ground}
                            onChangeText={setGround}
                            placeholder="Enter ground name"
                            style={styles.input}
                            outlineColor="rgb(212, 175, 55)"
                            activeOutlineColor="rgb(212, 175, 55)"
                        />

                        <Text variant="labelLarge" style={styles.label}>
                            Tournament Format
                        </Text>
                        <View style={styles.chipContainer}>
                            {formats.map((format) => (
                                <Chip
                                    key={format}
                                    selected={selectedFormat === format}
                                    onPress={() => setSelectedFormat(format)}
                                    style={[
                                        styles.chip,
                                        selectedFormat === format && styles.selectedChip,
                                    ]}
                                    textStyle={selectedFormat === format ? { color: '#fff' } : {}}
                                >
                                    {format}
                                </Chip>
                            ))}
                        </View>

                        <Text variant="labelLarge" style={styles.label}>
                            Ball Type
                        </Text>
                        <View style={styles.chipContainer}>
                            {ballTypes.map((type) => (
                                <Chip
                                    key={type}
                                    selected={ballType === type}
                                    onPress={() => setBallType(type)}
                                    style={[
                                        styles.chip,
                                        ballType === type && styles.selectedChip,
                                    ]}
                                    textStyle={ballType === type ? { color: '#fff' } : {}}
                                >
                                    {type}
                                </Chip>
                            ))}
                        </View>

                        <DatePicker
                            modal
                            open={openStart}
                            date={startDateObj || new Date()}
                            mode="date"
                            onConfirm={(date: Date) => {
                                setOpenStart(false);
                                setStartDateObj(date);
                            }}
                            onCancel={() => {
                                setOpenStart(false);
                            }}
                        />

                        <DatePicker
                            modal
                            open={openEnd}
                            date={endDateObj || new Date()}
                            mode="date"
                            onConfirm={(date: Date) => {
                                setOpenEnd(false);
                                setEndDateObj(date);
                            }}
                            onCancel={() => {
                                setOpenEnd(false);
                            }}
                        />

                        <TouchableOpacity onPress={() => setOpenStart(true)}>
                            <View pointerEvents="none">
                                <TextInput
                                    mode="outlined"
                                    label="Start Date"
                                    value={startDateObj ? startDateObj.toLocaleDateString('en-GB') : ''}
                                    placeholder="Select start date"
                                    style={styles.input}
                                    outlineColor="rgb(212, 175, 55)"
                                    activeOutlineColor="rgb(212, 175, 55)"
                                    right={<TextInput.Icon icon="calendar" />}
                                />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => setOpenEnd(true)}>
                            <View pointerEvents="none">
                                <TextInput
                                    mode="outlined"
                                    label="End Date"
                                    value={endDateObj ? endDateObj.toLocaleDateString('en-GB') : ''}
                                    placeholder="Select end date"
                                    style={styles.input}
                                    outlineColor="rgb(212, 175, 55)"
                                    activeOutlineColor="rgb(212, 175, 55)"
                                    right={<TextInput.Icon icon="calendar" />}
                                />
                            </View>
                        </TouchableOpacity>

                        <Text variant="titleMedium" style={[styles.sectionTitle, { marginTop: 16 }]}>
                            Organizer Info
                        </Text>

                        <TextInput
                            mode="outlined"
                            label="Organizer Name"
                            value={organizerName}
                            onChangeText={setOrganizerName}
                            style={styles.input}
                            outlineColor="rgb(212, 175, 55)"
                            activeOutlineColor="rgb(212, 175, 55)"
                        />

                        <TextInput
                            mode="outlined"
                            label="Organizer Phone"
                            value={organizerPhone}
                            onChangeText={setOrganizerPhone}
                            keyboardType="phone-pad"
                            style={styles.input}
                            outlineColor="rgb(212, 175, 55)"
                            activeOutlineColor="rgb(212, 175, 55)"
                        />

                        <TextInput
                            mode="outlined"
                            label="Description / Rules"
                            value={description}
                            onChangeText={setDescription}
                            multiline
                            numberOfLines={4}
                            style={styles.input}
                            outlineColor="rgb(212, 175, 55)"
                            activeOutlineColor="rgb(212, 175, 55)"
                        />
                    </Card.Content>
                </Card>

                <Card style={styles.card}>
                    <Card.Content>
                        <Text variant="titleMedium" style={styles.sectionTitle}>
                            Tournament Settings
                        </Text>
                        <Text variant="bodyMedium" style={styles.description}>
                            • Minimum 4 teams required
                            • Maximum 16 teams allowed
                            • Knockout or League format
                            • Custom scoring rules
                        </Text>
                    </Card.Content>
                </Card>

                <View style={styles.buttonContainer}>
                    <Button
                        mode="contained"
                        buttonColor="rgb(212, 175, 55)"
                        style={styles.button}
                        labelStyle={styles.buttonLabel}
                        loading={isLoading}
                        disabled={isLoading}
                        onPress={handleSubmit}
                    >
                        Create Tournament
                    </Button>
                </View>
            </ScrollView>

            <Snackbar
                visible={visible}
                onDismiss={() => setVisible(false)}
                duration={3000}
                action={{
                    label: 'OK',
                    onPress: () => setVisible(false),
                }}>
                {message}
            </Snackbar>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        alignItems: 'center',
        padding: 0,
        backgroundColor: '#fff',
        marginBottom: 16,
    },
    bannerContainer: {
        width: '100%',
        height: 180,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    banner: {
        width: '100%',
        height: 180,
    },
    placeholderBanner: {
        alignItems: 'center',
    },
    bannerText: {
        marginTop: 8,
        color: 'rgb(212, 175, 55)',
        fontWeight: 'bold',
    },
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontWeight: 'bold',
        marginTop: 16,
    },
    subtitle: {
        color: '#666',
        marginTop: 8,
    },
    card: {
        margin: 16,
        marginTop: 0,
        marginBottom: 16,
    },
    sectionTitle: {
        fontWeight: 'bold',
        marginBottom: 16,
    },
    input: {
        marginBottom: 16,
    },
    label: {
        marginBottom: 8,
        marginTop: 8,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 16,
    },
    chip: {
        marginRight: 8,
        marginBottom: 8,
    },
    selectedChip: {
        backgroundColor: 'rgb(212, 175, 55)',
    },
    description: {
        color: '#666',
        lineHeight: 24,
    },
    buttonContainer: {
        padding: 16,
    },
    button: {
        paddingVertical: 8,
    },
    buttonLabel: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default AddTournamentScreen;
