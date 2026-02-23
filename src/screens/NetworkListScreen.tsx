import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { Card, Text, Avatar, Button, Searchbar } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useGetNetworkItemsQuery } from '../redux/slices/apiSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const NetworkListScreen = () => {
    const route = useRoute<any>();
    const navigation = useNavigation<any>();
    const category = route.params?.category || 'Professional';
    const { data: items = [], isLoading, refetch } = useGetNetworkItemsQuery(category);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');

    useEffect(() => {
        navigation.setOptions({ title: category });
    }, [category]);

    // Category-specific filters
    const getFilters = () => {
        if (['Academies', 'Grounds', 'Box Cricket & Nets'].includes(category)) {
            return ['All', 'Grass Pitch', 'Matting', 'Indoor', 'Day/Night'];
        }
        if (category === 'Shops') {
            return ['All', 'Bats', 'Balls', 'Clothing', 'Footwear', 'Accessories'];
        }
        return ['All', 'Limited Overs', 'Box/Turf Cricket', 'Test Match'];
    };

    const filters = getFilters();

    const renderItem = ({ item, index }: { item: any; index: number }) => (
        <Card style={styles.card} onPress={() => { }}>
            <View style={styles.cardContent}>
                <View style={styles.avatarWrapper}>
                    <Avatar.Image
                        size={60}
                        source={{ uri: item.image_url || 'https://via.placeholder.com/60' }}
                        style={styles.avatar}
                    />
                </View>
                <View style={styles.info}>
                    <View style={styles.nameRow}>
                        <Text style={styles.name}>{item.name}</Text>
                        {index < 3 && (
                            <Text style={styles.rankText}>{index + 1}</Text>
                        )}
                    </View>

                    {['Academies', 'Grounds', 'Box Cricket & Nets'].includes(category) ? (
                        <>
                            <Text variant="bodySmall" style={styles.statText}>
                                {item.location}
                            </Text>
                            <Text style={styles.pointsText}>
                                Facilities: <Text style={styles.pointsValue}>{item.facilities?.slice(0, 2).join(', ') || 'Standard'}</Text>
                            </Text>
                        </>
                    ) : category === 'Shops' ? (
                        <>
                            <Text variant="bodySmall" style={styles.statText}>
                                {item.location}
                            </Text>
                            <Text style={styles.pointsText}>
                                Brands: <Text style={styles.pointsValue}>{item.brands?.slice(0, 2).join(', ') || 'All major brands'}</Text>
                            </Text>
                        </>
                    ) : (
                        <>
                            <Text variant="bodySmall" style={styles.statText}>
                                Matches {category.endsWith('s') ? category.slice(0, -1) : category}: {item.stats_count || 0}
                            </Text>
                            <Text style={styles.pointsText}>
                                Total points: <Text style={styles.pointsValue}>{item.total_points || 0}</Text>
                            </Text>
                        </>
                    )}

                    <View style={styles.cardFooter}>
                        <Text style={styles.feesText}>
                            {item.fees_per_day ? `₹${item.fees_per_day}/day` : ''}
                            {item.fees_per_day && item.fees_per_match ? ', ' : ''}
                            {item.fees_per_match ? `₹${item.fees_per_match}/match` : ''}
                            {!item.fees_per_day && !item.fees_per_match && item.contact_number}
                        </Text>
                        <TouchableOpacity style={styles.messageIcon}>
                            <MaterialCommunityIcons name="message-text-outline" size={20} color="rgb(212, 175, 55)" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Card>
    );

    if (isLoading) {
        return <ActivityIndicator style={styles.loader} color="rgb(212, 175, 55)" />;
    }

    return (
        <View style={styles.container}>
            <Searchbar
                placeholder={`Search ${category}...`}
                onChangeText={setSearchQuery}
                value={searchQuery}
                style={styles.searchBar}
                inputStyle={styles.searchInput}
            />

            <View style={styles.headerInfo}>
                <Text style={styles.subHeaderText}>
                    Top {category.toLowerCase()} of {items[0]?.location || 'Noida'} - February
                </Text>
                <MaterialCommunityIcons name="information-outline" size={16} color="#999" />
            </View>

            <View style={styles.filterContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {filters.map(filter => (
                        <TouchableOpacity
                            key={filter}
                            style={[styles.filterChip, activeFilter === filter && styles.activeFilterChip]}
                            onPress={() => setActiveFilter(filter)}
                        >
                            <Text style={[styles.filterText, activeFilter === filter && styles.activeFilterText]}>
                                {filter}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {items.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <MaterialCommunityIcons name="account-search-outline" size={64} color="#ccc" />
                    <Text style={styles.emptyText}>No {category.toLowerCase()} found</Text>
                    <Button
                        mode="contained"
                        onPress={() => navigation.navigate('RegisterProfessional', { category })}
                        style={{ marginTop: 20, backgroundColor: 'rgb(212, 175, 55)' }}
                    >
                        Become a {category.endsWith('s') ? category.slice(0, -1) : category}
                    </Button>
                </View>
            ) : (
                <FlatList
                    data={items.filter(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()))}
                    renderItem={renderItem}
                    keyExtractor={(item: any, index: number) => item._id || index.toString()}
                    contentContainerStyle={styles.list}
                    refreshing={isLoading}
                    onRefresh={refetch}
                />
            )}

            {/* Bottom Navigation Bar */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navText}>View all</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.navItem, styles.registerNav]}
                    onPress={() => navigation.navigate('RegisterProfessional', { category })}
                >
                    <Text style={[styles.navText, { color: 'white' }]}>Register</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f0f0' },
    searchBar: {
        margin: 12,
        backgroundColor: 'white',
        borderRadius: 8,
        elevation: 2
    },
    searchInput: { fontSize: 14 },
    headerInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: 'white'
    },
    subHeaderText: { fontSize: 13, color: '#666', fontWeight: '500' },
    filterContainer: {
        backgroundColor: 'white',
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderColor: '#eee'
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: '#f5f5f5',
        marginHorizontal: 8,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    activeFilterChip: {
        backgroundColor: '#E0F2F1',
        borderColor: 'rgb(212, 175, 55)',
    },
    filterText: { fontSize: 12, color: '#666' },
    activeFilterText: { color: 'rgb(212, 175, 55)', fontWeight: '600' },
    list: { padding: 12, paddingBottom: 80 },
    card: { marginBottom: 16, borderRadius: 12, elevation: 2 },
    cardContent: { flexDirection: 'row', padding: 16 },
    avatarWrapper: { marginRight: 16 },
    avatar: { backgroundColor: '#f5f5f5' },
    info: { flex: 1 },
    nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    name: { fontWeight: 'bold', fontSize: 16, color: '#333' },
    rankText: { fontSize: 24, fontWeight: '900', color: '#eee', fontStyle: 'italic' },
    statText: { fontSize: 13, color: '#666', marginTop: 4 },
    pointsText: { fontSize: 13, color: '#666', marginTop: 2 },
    pointsValue: { fontWeight: 'bold', color: '#333' },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0'
    },
    feesText: { fontSize: 13, color: 'rgb(212, 175, 55)', fontWeight: '600' },
    messageIcon: { padding: 4 },
    loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 },
    emptyText: { color: '#888', marginTop: 10, fontSize: 16 },
    bottomNav: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 60,
        flexDirection: 'row',
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    navItem: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    registerNav: {
        backgroundColor: 'rgb(212, 175, 55)',
    },
    navText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#666',
    }
});

export default NetworkListScreen;
