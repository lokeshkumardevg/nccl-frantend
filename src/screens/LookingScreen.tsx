import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { Button, Card, Text, Chip, Avatar, TextInput, Portal, FAB, IconButton } from 'react-native-paper';
import { getLookingPosts, createLookingPost } from '../api/client';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const LookingScreen = () => {
    const [posts, setPosts] = useState<any[]>([]);
    const [activeFilter, setActiveFilter] = useState('Noida');
    const [modalVisible, setModalVisible] = useState(false);
    const [newPost, setNewPost] = useState({
        role: 'Player',
        description: '',
        location: 'Noida',
        date: new Date().toLocaleDateString(),
    });

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        try {
            const data = await getLookingPosts();
            setPosts(data);
        } catch (error) {
            console.error('Error loading posts:', error);
        }
    };

    const handleCreatePost = async () => {
        try {
            await createLookingPost({
                ...newPost,
                user_name: 'You', // In real app, get from user profile
                user_avatar: 'https://via.placeholder.com/40',
                time_ago: 'Just now',
            });
            setModalVisible(false);
            setNewPost({ role: 'Player', description: '', location: 'Noida', date: new Date().toLocaleDateString() });
            loadPosts();
        } catch (error) {
            console.error('Error creating post:', error);
        }
    };

    const filters = ['Noida', 'Opponent', 'Team to Join', 'Player'];

    return (
        <View style={styles.container}>
            {/* Header Actions */}
            <View style={styles.headerActions}>
                <Text variant="titleMedium" style={{ flex: 1 }}>Looking for <Text style={{ color: 'rgb(212, 175, 55)', fontWeight: 'bold' }}>Cricket</Text></Text>
                <Button
                    mode="contained"
                    icon="plus"
                    buttonColor="rgb(212, 175, 55)"
                    compact
                    style={styles.headerBtn}
                    onPress={() => setModalVisible(true)}
                >
                    Post
                </Button>
            </View>

            {/* Filters */}
            <View style={styles.filterContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
                    {filters.map(filter => (
                        <Chip
                            key={filter}
                            selected={activeFilter === filter}
                            showSelectedOverlay
                            style={[styles.chip, activeFilter === filter && styles.activeChip]}
                            textStyle={[styles.chipText, activeFilter === filter && styles.activeChipText]}
                            onPress={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </Chip>
                    ))}
                </ScrollView>
            </View>

            <FlatList
                data={posts}
                keyExtractor={(item) => item._id || item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <Card style={styles.card}>
                        <View style={styles.cardHeader}>
                            <View>
                                <Avatar.Image size={40} source={{ uri: item.user_avatar || 'https://via.placeholder.com/40' }} />
                                {item.is_pro && <View style={styles.proBadge}><Text style={styles.proText}>PRO</Text></View>}
                            </View>
                            <View style={styles.cardHeaderText}>
                                <Text variant="bodyMedium" style={styles.postDescription}>
                                    <Text style={{ fontWeight: 'bold' }}>{item.user_name}</Text> is looking for {item.role === 'Opponent' ? 'an' : 'a'} <Text style={{ fontWeight: 'bold' }}>{item.role}</Text> {item.description}
                                </Text>
                                <Text variant="bodySmall" style={styles.dateText}>• {item.date}</Text>
                                <Text variant="bodySmall" style={styles.locationText}>• {item.location}</Text>
                            </View>
                            <MaterialCommunityIcons name="trophy-outline" size={24} color="#ccc" />
                        </View>

                        <View style={styles.cardFooter}>
                            <View style={styles.footerInfo}>
                                <Text style={styles.timeAgo}>{item.time_ago || 'Just now'}</Text>
                                <MaterialCommunityIcons name="tennis-ball" size={16} color="#8BC34A" style={{ marginLeft: 8 }} />
                                <MaterialCommunityIcons name="map-marker-outline" size={16} color="rgb(212, 175, 55)" style={{ marginLeft: 8 }} />
                                <Text style={styles.distanceText}>-- KM</Text>
                            </View>
                            <TouchableOpacity style={styles.contactBtn}>
                                <MaterialCommunityIcons name="message-text-outline" size={16} color="rgb(212, 175, 55)" />
                                <Text style={styles.contactText}>Contact</Text>
                            </TouchableOpacity>
                        </View>
                    </Card>
                )}
            />

            {/* Create Post Modal */}
            <Modal visible={modalVisible} transparent={true} animationType="slide">
                <View style={styles.modalOverlay}>
                    <Card style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text variant="titleLarge" style={styles.modalTitle}>Create Post</Text>
                            <IconButton icon="close" onPress={() => setModalVisible(false)} />
                        </View>

                        <ScrollView style={styles.modalForm}>
                            <Text variant="bodyMedium" style={styles.label}>I am looking for:</Text>
                            <View style={styles.roleContainer}>
                                {['Player', 'Opponent', 'Team'].map(role => (
                                    <Chip
                                        key={role}
                                        selected={newPost.role === role}
                                        onPress={() => setNewPost({ ...newPost, role })}
                                        style={styles.roleChip}
                                        selectedColor="rgb(212, 175, 55)"
                                    >
                                        {role}
                                    </Chip>
                                ))}
                            </View>

                            <TextInput
                                label="Requirement Details (e.g., Opening Batsman for a match)"
                                value={newPost.description}
                                onChangeText={text => setNewPost({ ...newPost, description: text })}
                                multiline
                                numberOfLines={4}
                                mode="outlined"
                                style={styles.input}
                                outlineColor="rgb(212, 175, 55)"
                                activeOutlineColor="rgb(212, 175, 55)"
                            />

                            <TextInput
                                label="Location"
                                value={newPost.location}
                                onChangeText={text => setNewPost({ ...newPost, location: text })}
                                mode="outlined"
                                style={styles.input}
                                outlineColor="rgb(212, 175, 55)"
                            />
                        </ScrollView>

                        <Button
                            mode="contained"
                            onPress={handleCreatePost}
                            buttonColor="rgb(212, 175, 55)"
                            style={styles.submitBtn}
                        >
                            Post Requirement
                        </Button>
                    </Card>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    headerBtn: {
        marginLeft: 8,
        borderRadius: 5,
    },
    filterContainer: {
        backgroundColor: 'white',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    filterScroll: {
        paddingHorizontal: 10,
    },
    chip: {
        marginRight: 8,
        backgroundColor: '#f0f0f0',
        borderColor: '#e0e0e0',
    },
    activeChip: {
        backgroundColor: '#e0f2f2',
        borderColor: 'rgb(212, 175, 55)',
    },
    chipText: {
        color: '#333',
    },
    activeChipText: {
        color: 'rgb(212, 175, 55)',
        fontWeight: 'bold',
    },
    listContent: { padding: 10 },
    card: { marginBottom: 10, backgroundColor: 'white', borderRadius: 8 },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        padding: 15,
        paddingBottom: 10,
    },
    proBadge: {
        position: 'absolute',
        bottom: -2,
        right: -2,
        backgroundColor: 'rgb(212, 175, 55)',
        borderRadius: 3,
        paddingHorizontal: 4,
        paddingVertical: 1,
    },
    proText: {
        fontSize: 8,
        color: 'white',
        fontWeight: 'bold',
    },
    cardHeaderText: {
        flex: 1,
        marginLeft: 10,
        marginRight: 10,
    },
    postDescription: {
        fontSize: 14,
        lineHeight: 20,
    },
    dateText: {
        color: 'gray',
        fontSize: 12,
        marginTop: 2,
    },
    locationText: {
        color: 'gray',
        fontSize: 12,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    footerInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    timeAgo: {
        color: 'gray',
        fontSize: 12,
    },
    distanceText: {
        color: 'green',
        marginLeft: 4,
        fontSize: 12,
    },
    contactBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 5,
        backgroundColor: '#e0f2f2',
    },
    contactText: {
        color: 'rgb(212, 175, 55)',
        marginLeft: 5,
        fontWeight: 'bold',
        fontSize: 12,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        maxHeight: '80%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontWeight: 'bold',
        color: 'rgb(212, 175, 55)',
    },
    modalForm: {
        marginBottom: 20,
    },
    label: {
        marginBottom: 10,
        fontWeight: '500',
    },
    roleContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    roleChip: {
        marginRight: 10,
    },
    input: {
        marginBottom: 15,
        backgroundColor: 'white',
    },
    submitBtn: {
        borderRadius: 8,
        paddingVertical: 5,
    }
});

export default LookingScreen;
