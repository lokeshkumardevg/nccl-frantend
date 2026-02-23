import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Card, ActivityIndicator as PaperActivityIndicator } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useGetStoreItemsQuery, useGetStoreBannersQuery } from '../redux/slices/apiSlice';

const StoreScreen = () => {
    const { data: items = [], isLoading: itemsLoading } = useGetStoreItemsQuery();
    const { data: banners = [], isLoading: bannersLoading } = useGetStoreBannersQuery();

    const mainBanner = banners.find((b: any) => b.type === 'main') || {
        image_url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
        title: 'NCCL Grand Sale'
    };

    if (itemsLoading || bannersLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="rgb(212, 175, 55)" />
            </View>
        );
    }

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            <View style={styles.bannerWrapper}>
                <Image
                    source={{ uri: mainBanner.image_url }}
                    style={styles.bannerImage}
                />
                <View style={styles.bannerOverlay}>
                    <Text style={styles.bannerBadge}>LIMITED TIME</Text>
                    <Text style={styles.bannerTitle}>{mainBanner.title}</Text>
                    <Text style={styles.bannerSubtitle}>Up to 50% Off on Equipment</Text>
                    <TouchableOpacity style={styles.bannerButton}>
                        <Text style={styles.bannerButtonText}>Shop Now</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Categories</Text>
                <TouchableOpacity><Text style={styles.viewAllText}>View All</Text></TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContent}>
                {['All', 'Bats', 'Balls', 'Protective', 'Clothing'].map((cat, idx) => (
                    <TouchableOpacity key={cat} style={[styles.catChip, idx === 0 && styles.catChipActive]}>
                        <Text style={[styles.catChipText, idx === 0 && styles.catChipTextActive]}>{cat}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Featured Products</Text>
                <View style={styles.filterBtn}>
                    <MaterialCommunityIcons name="tune-variant" size={16} color="#666" />
                    <Text style={styles.filterText}>Filter</Text>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                ListHeaderComponent={renderHeader}
                data={items as any[]}
                keyExtractor={(item: any) => item._id || item.id}
                numColumns={2}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }: { item: any }) => (
                    <TouchableOpacity style={styles.productCard}>
                        <View style={styles.imageWrapper}>
                            <Image source={{ uri: item.image_url }} style={styles.productImage} />
                            <TouchableOpacity style={styles.wishlistBtn}>
                                <MaterialCommunityIcons name="heart-outline" size={18} color="#FF4757" />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.cardInfo}>
                            <Text numberOfLines={1} style={styles.productName}>{item.title}</Text>
                            <View style={styles.priceRow}>
                                <Text style={styles.priceText}>₹{item.price}</Text>
                                <Text style={styles.oldPriceText}>₹{Math.round(item.price * 1.4)}</Text>
                            </View>
                            <TouchableOpacity style={styles.addBtn}>
                                <Text style={styles.addBtnText}>Add to Cart</Text>
                            </TouchableOpacity>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8F9FA' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    headerContainer: { paddingBottom: 10 },
    bannerWrapper: {
        margin: 16,
        height: 180,
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    bannerImage: { width: '100%', height: '100%' },
    bannerOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.35)',
        padding: 20,
        justifyContent: 'center',
    },
    bannerBadge: {
        backgroundColor: '#FFD700',
        color: '#000',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        fontSize: 10,
        fontWeight: 'bold',
        alignSelf: 'flex-start',
        marginBottom: 8,
    },
    bannerTitle: { fontSize: 28, fontWeight: '900', color: '#fff', textTransform: 'uppercase' },
    bannerSubtitle: { fontSize: 14, color: '#eee', marginBottom: 15 },
    bannerButton: {
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    bannerButtonText: { color: 'rgb(212, 175, 55)', fontWeight: 'bold', fontSize: 14 },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginTop: 15,
        marginBottom: 10,
    },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    viewAllText: { color: 'rgb(212, 175, 55)', fontWeight: 'bold', fontSize: 14 },
    categoriesContent: { paddingHorizontal: 12 },
    catChip: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: '#fff',
        borderRadius: 25,
        marginHorizontal: 4,
        borderWidth: 1,
        borderColor: '#E9ECEF',
    },
    catChipActive: { backgroundColor: 'rgb(212, 175, 55)', borderColor: 'rgb(212, 175, 55)' },
    catChipText: { color: '#666', fontWeight: '600' },
    catChipTextActive: { color: '#fff' },
    filterBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 15, borderWidth: 1, borderColor: '#E9ECEF' },
    filterText: { fontSize: 12, marginLeft: 4, color: '#666' },
    listContent: { padding: 8 },
    productCard: {
        flex: 1,
        margin: 8,
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    imageWrapper: { height: 160, backgroundColor: '#F8F9FA' },
    productImage: { width: '100%', height: '100%', resizeMode: 'contain' },
    wishlistBtn: { position: 'absolute', top: 10, right: 10, backgroundColor: '#fff', padding: 6, borderRadius: 20, elevation: 2 },
    cardInfo: { padding: 12 },
    productName: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6 },
    priceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    priceText: { fontSize: 16, fontWeight: 'bold', color: 'rgb(212, 175, 55)' },
    oldPriceText: { fontSize: 12, color: '#999', textDecorationLine: 'line-through', marginLeft: 8 },
    addBtn: { backgroundColor: 'rgb(212, 175, 55)20', paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
    addBtnText: { color: 'rgb(212, 175, 55)', fontSize: 12, fontWeight: 'bold' },
});

export default StoreScreen;
