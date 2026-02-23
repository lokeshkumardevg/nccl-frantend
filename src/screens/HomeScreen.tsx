import React, { useState } from 'react';
import { StyleSheet, ScrollView, RefreshControl, TouchableOpacity, View } from 'react-native';
import { Text, ActivityIndicator, Button, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MatchCard from '../components/MatchCard';
import NewsCard from '../components/NewsCard';
import { useGetMatchesQuery, useGetNewsQuery, useGetHomeBannersQuery } from '../redux/slices/apiSlice';
import { useDispatch, useSelector } from 'react-redux';
import { selectIsPremium, setPremiumModalVisible, selectUserProfile } from '../redux/slices/userSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
    const navigation = useNavigation<any>();
    const dispatch = useDispatch();
    const isPremium = useSelector(selectIsPremium);
    const userProfile = useSelector(selectUserProfile);
    const { data: matches = [], isLoading: matchesLoading, refetch: refetchMatches } = useGetMatchesQuery();
    const { data: news = [], isLoading: newsLoading, refetch: refetchNews } = useGetNewsQuery();
    const [refreshing, setRefreshing] = useState(false);
    const [activeTab, setActiveTab] = useState('For you');

    const { data: homeBanners = [] } = useGetHomeBannersQuery();
    const activeBanner = homeBanners.find((b: any) => b.is_active) || null;

    const loading = matchesLoading || newsLoading;

    const onRefresh = async () => {
        setRefreshing(true);
        await Promise.all([refetchMatches(), refetchNews()]);
        setRefreshing(false);
    };

    if (loading && !refreshing) {
        return (
            <SafeAreaView style={styles.center}>
                <ActivityIndicator size="large" color="rgb(212, 175, 55)" />
            </SafeAreaView>
        );
    }

    return (
        <View style={styles.container}>
            {/* Custom Top Tabs */}
            <View style={styles.tabContainer}>
                <TouchableOpacity onPress={() => setActiveTab('For you')} style={[styles.tab, activeTab === 'For you' && styles.activeTab]}>
                    <Text style={[styles.tabText, activeTab === 'For you' && styles.activeTabText]}>For you</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                        if (!isPremium) {
                            dispatch(setPremiumModalVisible(true));
                        } else {
                            setActiveTab('PRO Club');
                        }
                    }}
                    style={[styles.tab, activeTab === 'PRO Club' && styles.activeTab]}
                >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={[styles.tabText, activeTab === 'PRO Club' && styles.activeTabText]}>PRO <Text style={{ fontWeight: 'normal' }}>Club</Text></Text>
                        {!isPremium && <MaterialCommunityIcons name="lock" size={14} color="#666" style={{ marginLeft: 4 }} />}
                    </View>
                </TouchableOpacity>
            </View>

            <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />} contentContainerStyle={styles.scrollContent}>

                {/* Role Based Welcome */}
                <View style={{ marginBottom: 16, paddingHorizontal: 16 }}>
                    <Text variant="headlineSmall" style={{ fontWeight: 'bold', color: 'rgb(212, 175, 55)' }}>
                        Hello, {userProfile?.roles?.includes('team') ? 'Coach' : 'Player'}!
                    </Text>
                    <Text variant="bodyMedium" style={{ color: '#666' }}>
                        {userProfile?.roles?.includes('team') ? 'Manage your team and upcoming matches.' : 'Track your stats and join tournaments.'}
                    </Text>
                </View>

                {/* Local Upcoming Matches Section */}
                <View style={styles.sectionHeader}>
                    <Text variant="titleMedium" style={styles.headerTitle}>Local Upcoming Matches</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('MyCricket')}>
                        <Text variant="labelLarge" style={styles.viewAll}>View All</Text>
                    </TouchableOpacity>
                </View>

                {/* Horizontal Match List */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll} contentContainerStyle={styles.horizontalScrollContent}>
                    {matches.map(match => (
                        <View key={match._id} style={{ width: 320 }}>
                            <MatchCard match={match} />
                        </View>
                    ))}
                </ScrollView>

                {/* Banner */}
                {activeBanner && (
                    <View style={styles.bannerContainer}>
                        <Text style={styles.bannerText}>{activeBanner.title}</Text>
                        <Text style={styles.bannerSubText}>{activeBanner.subtitle}</Text>
                        <Button mode="contained" buttonColor="rgb(212, 175, 55)" style={{ alignSelf: 'flex-start', marginTop: 10 }} labelStyle={{ fontSize: 12 }}>{activeBanner.button_text}</Button>
                    </View>
                )}

                {activeTab === 'PRO Club' && (
                    <View style={styles.proClubSection}>
                        <Card style={styles.proCard}>
                            <Card.Title
                                title="PRO Analytics"
                                subtitle="Exclusive insights for members"
                                left={(props) => <MaterialCommunityIcons {...props} name="chart-areaspline" color="#FFD700" size={32} />}
                            />
                            <Card.Content>
                                <Text variant="bodyMedium">
                                    You have access to advanced player positioning and pitch maps.
                                </Text>
                                <View style={styles.proStatsRow}>
                                    <View style={styles.proStatItem}>
                                        <Text style={styles.proStatValue}>98%</Text>
                                        <Text style={styles.proStatLabel}>Accuracy</Text>
                                    </View>
                                    <View style={styles.proStatItem}>
                                        <Text style={styles.proStatValue}>24/7</Text>
                                        <Text style={styles.proStatLabel}>Monitoring</Text>
                                    </View>
                                </View>
                            </Card.Content>
                        </Card>
                    </View>
                )}

                <View style={styles.sectionHeader}>
                    <Text variant="titleMedium" style={styles.headerTitle}>Popular cricketers</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('PlayerSearch')}>
                        <Text variant="labelLarge" style={styles.viewAll}>Find Cricketers</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: 'white',
        elevation: 2,
        borderBottomWidth: 1,
        borderBottomColor: 'rgb(192, 192, 192)', // Subtle Silver border
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    activeTab: {
        borderBottomColor: 'rgb(212, 175, 55)', // Gold active
        borderBottomWidth: 3,
    },
    tabText: {
        fontSize: 14,
        color: '#666',
        fontWeight: '500',
    },
    activeTabText: {
        color: 'black',
        fontWeight: 'bold',
    },
    scrollContent: {
        paddingBottom: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 8,
    },
    headerTitle: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    viewAll: {
        color: 'rgb(212, 175, 55)',
        fontWeight: 'bold',
    },
    horizontalScroll: {
        paddingLeft: 0,
    },
    horizontalScrollContent: {
        paddingRight: 16,
    },
    bannerContainer: {
        marginTop: 16,
        marginHorizontal: 16,
        backgroundColor: 'white', // Should be banner image really
        padding: 16,
        borderRadius: 8,
    },
    bannerText: {
        color: 'rgb(212, 175, 55)',
        fontWeight: 'bold',
        fontSize: 16,
    },
    bannerSubText: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
    },
    proClubSection: {
        padding: 16,
    },
    proCard: {
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
    },
    proStatsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#333',
    },
    proStatItem: {
        alignItems: 'center',
    },
    proStatValue: {
        color: '#FFD700',
        fontSize: 20,
        fontWeight: 'bold',
    },
    proStatLabel: {
        color: '#888',
        fontSize: 12,
    },
});
