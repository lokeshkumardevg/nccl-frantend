import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Chip, Avatar } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const TeamLeaderboardScreen = () => {
    const [region, setRegion] = useState('All');

    // Mock data
    const teams = [
        { id: 1, name: 'Mumbai Warriors', matches: 28, wins: 22, losses: 6, points: 44, rank: 1 },
        { id: 2, name: 'Delhi Strikers', matches: 28, wins: 20, losses: 8, points: 40, rank: 2 },
        { id: 3, name: 'Bangalore Royals', matches: 28, wins: 18, losses: 10, points: 36, rank: 3 },
        { id: 4, name: 'Chennai Kings', matches: 28, wins: 16, losses: 12, points: 32, rank: 4 },
        { id: 5, name: 'Kolkata Knights', matches: 28, wins: 14, losses: 14, points: 28, rank: 5 },
    ];

    const getRankIcon = (rank: number) => {
        if (rank === 1) return '🥇';
        if (rank === 2) return '🥈';
        if (rank === 3) return '🥉';
        return `${rank}`;
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text variant="headlineSmall" style={styles.title}>
                    Team Leaderboard
                </Text>
                <Text variant="bodyMedium" style={styles.subtitle}>
                    Top performing teams
                </Text>
            </View>

            {/* Region Filters */}
            <View style={styles.filters}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {['All', 'North', 'South', 'East', 'West'].map((reg) => (
                        <Chip
                            key={reg}
                            selected={region === reg}
                            onPress={() => setRegion(reg)}
                            style={[styles.chip, region === reg && styles.activeChip]}
                            textStyle={region === reg ? { color: '#fff' } : { color: '#333' }}
                        >
                            {reg}
                        </Chip>
                    ))}
                </ScrollView>
            </View>

            {/* Leaderboard List */}
            <ScrollView style={styles.list}>
                {teams.map((team) => (
                    <Card key={team.id} style={styles.card}>
                        <Card.Content>
                            <View style={styles.teamRow}>
                                <View style={styles.rankContainer}>
                                    <Text style={styles.rankText}>{getRankIcon(team.rank)}</Text>
                                </View>

                                <Avatar.Icon
                                    size={48}
                                    icon="shield"
                                    style={[
                                        styles.avatar,
                                        team.rank === 1 && styles.goldAvatar,
                                        team.rank === 2 && styles.silverAvatar,
                                        team.rank === 3 && styles.bronzeAvatar,
                                    ]}
                                />

                                <View style={styles.teamInfo}>
                                    <Text variant="titleMedium" style={styles.teamName}>
                                        {team.name}
                                    </Text>
                                    <Text variant="bodySmall" style={styles.teamStats}>
                                        {team.matches} matches • {team.wins}W - {team.losses}L
                                    </Text>
                                </View>

                                <View style={styles.pointsContainer}>
                                    <Text style={styles.pointsLabel}>Points</Text>
                                    <Text style={styles.pointsValue}>{team.points}</Text>
                                </View>
                            </View>
                        </Card.Content>
                    </Card>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        backgroundColor: '#fff',
        padding: 20,
        paddingBottom: 16,
    },
    title: {
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#666',
        marginTop: 4,
    },
    filters: {
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
    chip: {
        marginRight: 8,
        backgroundColor: '#f5f5f5',
    },
    activeChip: {
        backgroundColor: 'rgb(212, 175, 55)',
    },
    list: {
        flex: 1,
        paddingTop: 8,
    },
    card: {
        marginHorizontal: 16,
        marginBottom: 12,
    },
    teamRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rankContainer: {
        width: 40,
        alignItems: 'center',
    },
    rankText: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    avatar: {
        backgroundColor: '#666',
        marginRight: 12,
    },
    goldAvatar: {
        backgroundColor: '#FFD700',
    },
    silverAvatar: {
        backgroundColor: '#C0C0C0',
    },
    bronzeAvatar: {
        backgroundColor: '#CD7F32',
    },
    teamInfo: {
        flex: 1,
    },
    teamName: {
        fontWeight: 'bold',
    },
    teamStats: {
        color: '#666',
        marginTop: 2,
    },
    pointsContainer: {
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    pointsLabel: {
        fontSize: 12,
        color: '#666',
    },
    pointsValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'rgb(212, 175, 55)',
    },
});

export default TeamLeaderboardScreen;
