import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const AwardsScreen = () => {
    const awards = [
        {
            id: 1,
            name: 'Century Maker',
            description: 'Score 100 runs in a single innings',
            icon: 'numeric-1-box',
            color: '#FFD700',
            earned: true,
        },
        {
            id: 2,
            name: 'Hat-trick Hero',
            description: 'Take 3 wickets in 3 consecutive balls',
            icon: 'hat-fedora',
            color: 'rgb(212, 175, 55)',
            earned: true,
        },
        {
            id: 3,
            name: 'Match Winner',
            description: 'Win 50 matches',
            icon: 'trophy',
            color: '#FFD700',
            earned: false,
            progress: '35/50',
        },
        {
            id: 4,
            name: 'Consistent Performer',
            description: 'Maintain average above 40 for 20 matches',
            icon: 'chart-line',
            color: '#4CAF50',
            earned: false,
            progress: '12/20',
        },
        {
            id: 5,
            name: 'Team Player',
            description: 'Play 100 matches',
            icon: 'account-group',
            color: '#2196F3',
            earned: false,
            progress: '45/100',
        },
        {
            id: 6,
            name: 'Five-Wicket Haul',
            description: 'Take 5 wickets in a single innings',
            icon: 'numeric-5-box',
            color: '#9C27B0',
            earned: true,
        },
        {
            id: 7,
            name: 'Boundary King',
            description: 'Hit 500 boundaries',
            icon: 'border-outside',
            color: '#FF9800',
            earned: false,
            progress: '325/500',
        },
        {
            id: 8,
            name: 'Wicket Keeper',
            description: 'Complete 50 dismissals as wicket keeper',
            icon: 'shield-account',
            color: '#00BCD4',
            earned: false,
            progress: '28/50',
        },
    ];

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <MaterialCommunityIcons name="medal" size={64} color="#FFD700" />
                <Text variant="headlineMedium" style={styles.title}>
                    CricHeroes Awards
                </Text>
                <Text variant="bodyMedium" style={styles.subtitle}>
                    Your achievements and milestones
                </Text>
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>3</Text>
                    <Text style={styles.statLabel}>Earned</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>5</Text>
                    <Text style={styles.statLabel}>In Progress</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>8</Text>
                    <Text style={styles.statLabel}>Total</Text>
                </View>
            </View>

            <View style={styles.awardsContainer}>
                {awards.map((award) => (
                    <Card
                        key={award.id}
                        style={[
                            styles.card,
                            award.earned && styles.earnedCard,
                        ]}
                    >
                        <Card.Content>
                            <View style={styles.awardRow}>
                                <View
                                    style={[
                                        styles.iconContainer,
                                        { backgroundColor: award.earned ? award.color : '#e0e0e0' },
                                    ]}
                                >
                                    <MaterialCommunityIcons
                                        name={award.icon as any}
                                        size={32}
                                        color={award.earned ? '#fff' : '#999'}
                                    />
                                </View>

                                <View style={styles.awardInfo}>
                                    <Text
                                        variant="titleMedium"
                                        style={[
                                            styles.awardName,
                                            !award.earned && styles.lockedAwardName,
                                        ]}
                                    >
                                        {award.name}
                                    </Text>
                                    <Text
                                        variant="bodySmall"
                                        style={[
                                            styles.awardDescription,
                                            !award.earned && styles.lockedAwardDescription,
                                        ]}
                                    >
                                        {award.description}
                                    </Text>
                                    {!award.earned && award.progress && (
                                        <Text variant="bodySmall" style={styles.progress}>
                                            Progress: {award.progress}
                                        </Text>
                                    )}
                                </View>

                                {award.earned && (
                                    <MaterialCommunityIcons
                                        name="check-circle"
                                        size={24}
                                        color="#4CAF50"
                                    />
                                )}
                            </View>
                        </Card.Content>
                    </Card>
                ))}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#fff',
        marginBottom: 16,
    },
    title: {
        fontWeight: 'bold',
        marginTop: 16,
    },
    subtitle: {
        color: '#666',
        marginTop: 8,
        textAlign: 'center',
    },
    statsContainer: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        marginBottom: 16,
        paddingVertical: 16,
    },
    statBox: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'rgb(212, 175, 55)',
    },
    statLabel: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    awardsContainer: {
        padding: 16,
        paddingTop: 0,
    },
    card: {
        marginBottom: 12,
        opacity: 0.7,
    },
    earnedCard: {
        opacity: 1,
        borderLeftWidth: 4,
        borderLeftColor: '#4CAF50',
    },
    awardRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    awardInfo: {
        flex: 1,
    },
    awardName: {
        fontWeight: 'bold',
    },
    lockedAwardName: {
        color: '#999',
    },
    awardDescription: {
        color: '#666',
        marginTop: 4,
    },
    lockedAwardDescription: {
        color: '#999',
    },
    progress: {
        color: 'rgb(212, 175, 55)',
        marginTop: 4,
        fontWeight: '500',
    },
});

export default AwardsScreen;
