import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Text, Button, Card, Avatar, Chip } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSelector } from 'react-redux';
import { selectUserProfile } from '../redux/slices/userSlice';
import { useGetMatchesQuery } from '../redux/slices/apiSlice';
import { useNavigation } from '@react-navigation/native';

const MyCricketScreen = () => {
    const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState('Matches');
    const user = useSelector(selectUserProfile);
    const { data: matches } = useGetMatchesQuery();

    // Calculate real stats if possible
    const userMatchesCount = matches?.length || 0;

    return (
        <ScrollView style={styles.container}>
            {/* User Profile Header */}
            <View style={styles.profileHeader}>
                <View style={styles.profileRow}>
                    {user?.avatar ? (
                        <Avatar.Image size={60} source={{ uri: user.avatar }} />
                    ) : (
                        <Avatar.Text size={60} label={user?.name?.substring(0, 2).toUpperCase() || 'ME'} style={{ backgroundColor: 'rgb(212, 175, 55)' }} />
                    )}
                    <View style={styles.profileInfo}>
                        <Text variant="titleMedium" style={styles.userName}>{user?.name || 'Guest User'}</Text>
                        <Text variant="bodySmall" style={styles.userLocation}>{user?.location || 'Location not set'}</Text>
                        <Text style={{ color: 'rgb(212, 175, 55)', fontWeight: 'bold' }}>Edit Profile</Text>
                    </View>
                </View>

                {/* Real Stats Grid */}
                <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{userMatchesCount}</Text>
                        <Text style={styles.statLabel}>Matches</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>0</Text>
                        <Text style={styles.statLabel}>Runs</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>0</Text>
                        <Text style={styles.statLabel}>Wickets</Text>
                    </View>
                </View>
            </View>

            {/* Start a Match Banner */}
            <View style={styles.banner}>
                <View style={{ flex: 1 }}>
                    <Text variant="titleMedium" style={styles.bannerTitle}>Start a Match</Text>
                    <Text variant="bodySmall" style={styles.bannerSubtitle}>Score your local cricket match</Text>
                </View>
                <Button
                    mode="contained"
                    buttonColor="white"
                    textColor="rgb(212, 175, 55)"
                    style={styles.startButton}
                    onPress={() => (navigation as any).navigate('StartMatchScreen')}
                >
                    Start
                </Button>
            </View>

            {/* Content Tabs */}
            <View style={styles.tabs}>
                {['Matches', 'Stats', 'Teams', 'Photos'].map(tab => (
                    <Chip
                        key={tab}
                        selected={activeTab === tab}
                        onPress={() => setActiveTab(tab)}
                        style={[styles.tabChip, activeTab === tab && styles.activeTabChip]}
                        textStyle={activeTab === tab ? { color: 'white' } : { color: 'black' }}
                        showSelectedOverlay
                    >
                        {tab}
                    </Chip>
                ))}
            </View>

            {/* Matches List */}
            {activeTab === 'Matches' && userMatchesCount > 0 ? (
                <View style={{ padding: 16 }}>
                    {matches?.map((match: any) => (
                        <Card
                            key={match._id || match.id}
                            style={{ marginBottom: 12 }}
                            onPress={() => (navigation as any).navigate('MatchDetail', { matchId: match._id || match.id })}
                        >
                            <Card.Content>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Text variant="titleSmall">{match.team1.name} vs {match.team2.name}</Text>
                                    <Chip style={{ backgroundColor: '#E0F2F1' }}>{match.status}</Chip>
                                </View>
                                <Text variant="bodySmall" style={{ marginTop: 4 }}>{match.venue}</Text>
                            </Card.Content>
                        </Card>
                    ))}
                </View>
            ) : (
                <View style={styles.emptyState}>
                    <MaterialCommunityIcons name="cricket" size={64} color="#ccc" />
                    <Text style={styles.emptyText}>No matches played yet</Text>
                    <Button mode="outlined" style={{ marginTop: 16 }} textColor="rgb(212, 175, 55)">Find a Match</Button>
                </View>
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    profileHeader: {
        backgroundColor: 'white',
        padding: 16,
        paddingBottom: 0,
        marginBottom: 10,
    },
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    profileInfo: {
        marginLeft: 16,
    },
    userName: {
        fontWeight: 'bold',
    },
    userLocation: {
        color: 'gray',
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statValue: {
        fontWeight: 'bold',
        fontSize: 18,
    },
    statLabel: {
        color: 'gray',
        fontSize: 12,
    },
    statDivider: {
        width: 1,
        backgroundColor: '#eee',
    },
    banner: {
        backgroundColor: 'rgb(212, 175, 55)',
        margin: 16,
        marginTop: 6,
        borderRadius: 8,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 4,
    },
    bannerTitle: {
        color: 'white',
        fontWeight: 'bold',
    },
    bannerSubtitle: {
        color: 'rgba(255,255,255,0.8)',
    },
    startButton: {
        marginLeft: 16,
    },
    tabs: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    tabChip: {
        marginRight: 8,
        backgroundColor: 'white',
    },
    activeTabChip: {
        backgroundColor: 'rgb(212, 175, 55)',
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 40,
    },
    emptyText: {
        marginTop: 16,
        color: 'gray',
        fontSize: 16,
    },
});

export default MyCricketScreen;
