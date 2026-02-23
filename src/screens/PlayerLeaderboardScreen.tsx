import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Text, Card, Chip, Avatar, Divider } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { useGetPlayerLeaderboardQuery } from '../redux/slices/apiSlice';
import { ActivityIndicator } from 'react-native-paper';

const PlayerLeaderboardScreen = () => {
    const [category, setCategory] = useState('All');
    const { data: players = [], isLoading } = useGetPlayerLeaderboardQuery();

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
                    Player Leaderboard
                </Text>
                <Text variant="bodyMedium" style={styles.subtitle}>
                    Top performing players
                </Text>
            </View>

            {/* Category Filters */}
            <View style={styles.filters}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {['All', 'Batting', 'Bowling', 'All-Rounder'].map((cat) => (
                        <Chip
                            key={cat}
                            selected={category === cat}
                            onPress={() => setCategory(cat)}
                            style={[styles.chip, category === cat && styles.activeChip]}
                            textStyle={category === cat ? { color: '#fff' } : { color: '#333' }}
                        >
                            {cat}
                        </Chip>
                    ))}
                </ScrollView>
            </View>

            {/* Leaderboard List */}
            {isLoading ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color="rgb(212, 175, 55)" />
                </View>
            ) : (
                <ScrollView style={styles.list}>
                    {players.map((player, index) => (
                        <Card key={player._id} style={styles.card}>
                            <Card.Content>
                                <View style={styles.playerRow}>
                                    <View style={styles.rankContainer}>
                                        <Text style={styles.rankText}>{getRankIcon(index + 1)}</Text>
                                    </View>

                                    <Avatar.Text
                                        size={48}
                                        label={player.name.split(' ').map(n => n[0]).join('')}
                                        style={[
                                            styles.avatar,
                                            index === 0 && styles.goldAvatar,
                                            index === 1 && styles.silverAvatar,
                                            index === 2 && styles.bronzeAvatar,
                                        ]}
                                    />

                                    <View style={styles.playerInfo}>
                                        <Text variant="titleMedium" style={styles.playerName}>
                                            {player.name}
                                        </Text>
                                        <Text variant="bodySmall" style={styles.playerStats}>
                                            {player.matches} matches • Avg: {player.average}
                                        </Text>
                                    </View>

                                    <View style={styles.statsContainer}>
                                        <View style={styles.stat}>
                                            <MaterialCommunityIcons name="cricket" size={16} color="#666" />
                                            <Text style={styles.statText}>{player.runs}</Text>
                                        </View>
                                        <View style={styles.stat}>
                                            <MaterialCommunityIcons name="bullseye" size={16} color="#666" />
                                            <Text style={styles.statText}>{player.wickets}</Text>
                                        </View>
                                    </View>
                                </View>
                            </Card.Content>
                        </Card>
                    ))}
                </ScrollView>
            )}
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
    playerRow: {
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
    playerInfo: {
        flex: 1,
    },
    playerName: {
        fontWeight: 'bold',
    },
    playerStats: {
        color: '#666',
        marginTop: 2,
    },
    statsContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    stat: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    statText: {
        fontSize: 14,
        fontWeight: '500',
    },
});

export default PlayerLeaderboardScreen;
