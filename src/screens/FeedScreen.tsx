import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Image, TouchableOpacity, Modal, TextInput } from 'react-native';
import { Card, Text, Avatar, IconButton, Divider, Button } from 'react-native-paper';
import { useGetFeedPostsQuery, useCreateFeedPostMutation, useUploadImageMutation } from '../redux/slices/apiSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchImageLibrary } from 'react-native-image-picker';
import { getBaseURL } from '../config/config';

const FeedScreen = () => {
    const { data: posts, isLoading, refetch } = useGetFeedPostsQuery();
    const [createFeedPost] = useCreateFeedPostMutation();
    const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation();
    const [modalVisible, setModalVisible] = useState(false);
    const [content, setContent] = useState('');
    const [uploadedMedia, setUploadedMedia] = useState<string[]>([]);

    const handleCreatePost = async () => {
        try {
            await createFeedPost({
                content,
                user_id: '64f1a2b3c4d5e6f7a8b9c0d1', // Mock ID
                user_name: 'You',
                user_avatar: 'https://via.placeholder.com/40',
                media_urls: uploadedMedia,
            }).unwrap();
            setModalVisible(false);
            setContent('');
            setUploadedMedia([]);
            refetch();
        } catch (error) {
            console.error('Error creating feed post:', error);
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
                name: asset.fileName || 'post.jpg',
            } as any);

            try {
                const uploadResult = await uploadImage(formData).unwrap();
                setUploadedMedia([uploadResult.url]);
            } catch (err) {
                console.error('Upload failed:', err);
            }
        }
    };

    const renderPost = ({ item }: { item: any }) => (
        // ... (rest remains same)
        <Card style={styles.card} elevation={0}>
            <View style={styles.postHeader}>
                <Avatar.Image size={40} source={{ uri: item.user_avatar || 'https://via.placeholder.com/40' }} />
                <View style={styles.headerText}>
                    <Text variant="titleMedium" style={styles.userName}>{item.user_name}</Text>
                    <Text variant="bodySmall" style={styles.timeAgo}>{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Just now'}</Text>
                </View>
                <IconButton icon="dots-vertical" size={20} onPress={() => { }} />
            </View>

            <Card.Content style={styles.content}>
                <Text variant="bodyMedium">{item.content}</Text>
            </Card.Content>

            {item.media_urls && item.media_urls.length > 0 && (
                <Image source={{ uri: `${getBaseURL()}${item.media_urls[0]}` }} style={styles.postImage} />
            )}

            <Divider style={styles.divider} />

            <View style={styles.actions}>
                <TouchableOpacity style={styles.actionButton}>
                    <MaterialCommunityIcons name="heart-outline" size={22} color="#666" />
                    <Text style={styles.actionText}>{item.likes?.length || 0}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                    <MaterialCommunityIcons name="comment-outline" size={22} color="#666" />
                    <Text style={styles.actionText}>{item.comments?.length || 0}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                    <MaterialCommunityIcons name="share-variant-outline" size={22} color="#666" />
                </TouchableOpacity>
            </View>
        </Card>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={posts}
                renderItem={renderPost}
                keyExtractor={item => item._id}
                contentContainerStyle={styles.list}
                refreshing={isLoading}
                onRefresh={() => { }}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <MaterialCommunityIcons name="post-outline" size={48} color="#ccc" />
                        <Text style={styles.emptyText}>No posts yet. Be the first to share!</Text>
                    </View>
                }
            />
            <IconButton
                icon="plus"
                mode="contained"
                containerColor="rgb(212, 175, 55)"
                iconColor="white"
                size={30}
                style={styles.fab}
                onPress={() => setModalVisible(true)}
            />

            <Modal visible={modalVisible} transparent={true} animationType="fade">
                <View style={styles.modalOverlay}>
                    <Card style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text variant="titleLarge">Share Update</Text>
                            <IconButton icon="close" onPress={() => setModalVisible(false)} />
                        </View>
                        <TextInput
                            placeholder="What's on your mind?"
                            value={content}
                            onChangeText={setContent}
                            multiline
                            style={styles.input}
                            autoFocus
                        />
                        <View style={styles.modalFooter}>
                            <View style={styles.imagePreviewContainer}>
                                {uploadedMedia.map((url, index) => (
                                    <View key={index} style={styles.previewItem}>
                                        <Image source={{ uri: `${getBaseURL()}${url}` }} style={styles.previewImage} />
                                        <IconButton
                                            icon="close-circle"
                                            size={20}
                                            style={styles.removeIcon}
                                            onPress={() => setUploadedMedia([])}
                                        />
                                    </View>
                                ))}
                            </View>
                            <View style={styles.actionBar}>
                                <IconButton icon="image-outline" onPress={handleImagePick} disabled={isUploading} />
                                <IconButton icon="video-outline" onPress={() => { }} />
                                <View style={{ flex: 1 }} />
                                <Button
                                    mode="contained"
                                    onPress={handleCreatePost}
                                    buttonColor="rgb(212, 175, 55)"
                                    disabled={!content.trim() || isUploading}
                                    loading={isUploading}
                                >
                                    Post
                                </Button>
                            </View>
                        </View>
                    </Card>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f2f5' },
    list: { paddingBottom: 80 },
    card: { marginBottom: 8, backgroundColor: 'white', borderRadius: 0 },
    postHeader: {
        flexDirection: 'row',
        padding: 12,
        alignItems: 'center',
    },
    headerText: {
        flex: 1,
        marginLeft: 12,
    },
    userName: { fontWeight: 'bold' },
    timeAgo: { color: '#65676b' },
    content: { paddingBottom: 12 },
    postImage: { width: '100%', height: 300, resizeMode: 'cover' },
    divider: { marginHorizontal: 12 },
    actions: {
        flexDirection: 'row',
        padding: 8,
        paddingHorizontal: 16,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 24,
    },
    actionText: {
        marginLeft: 6,
        color: '#65676b',
        fontWeight: '500',
    },
    fab: {
        position: 'absolute',
        right: 16,
        bottom: 16,
        elevation: 4,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyText: {
        color: '#888',
        marginTop: 12,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 10,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10,
    },
    input: {
        backgroundColor: 'white',
        minHeight: 100,
        textAlignVertical: 'top',
        padding: 15,
        fontSize: 16,
    },
    modalFooter: {
        padding: 10,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    imagePreviewContainer: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    previewItem: {
        position: 'relative',
        marginRight: 10,
    },
    previewImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
    },
    removeIcon: {
        position: 'absolute',
        top: -10,
        right: -10,
        backgroundColor: 'white',
    },
    actionBar: {
        flexDirection: 'row',
        alignItems: 'center',
    }
});

export default FeedScreen;
