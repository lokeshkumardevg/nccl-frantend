import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, Card, Chip, Divider } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppSelector } from '../redux/hooks';
import { selectUserProfile } from '../redux/slices/userSlice';

const MyPerformanceScreen = () => {
    const [activeTab, setActiveTab] = useState('Batting');
    const userProfile = useAppSelector(selectUserProfile);

    const battingStats = {
        matches: 45,
        innings: 42,
        runs: 1250,
        average: 32.5,
        strikeRate: 145.2,
        fifties: 8,
        hundreds: 2,
        highScore: 98,
    };

    const bowlingStats = {
        matches: 45,
        innings: 38,
        wickets: 52,
        average: 18.5,
        economy: 7.2,
        bestFigures: '5/24',
        fourWickets: 3,
        fiveWickets: 2,
    };

    return (
        <ScrollView style={styles.container}>
            {/* Profile Header */}
            <View style={styles.profileHeader}>
                <Text variant="headlineSmall" style={styles.userName}>
                    {userProfile?.name || 'User'}
                </Text>
                <Text variant="bodyMedium" style={styles.userLocation}>
                    {userProfile?.location || 'Location'}
                </Text>
            </View>

            {/* Tabs */}
            <View style={styles.tabs}>
                {['Batting', 'Bowling', 'Fielding'].map((tab) => (
                    <Chip
                        key={tab}
                        selected={activeTab === tab}
                        onPress={() => setActiveTab(tab)}
                        style={[styles.tabChip, activeTab === tab && styles.activeTabChip]}
                        textStyle={activeTab === tab ? { color: '#fff' } : { color: '#333' }}
                    >
                        {tab}
                    </Chip>
                ))}
            </View>

            {/* Batting Stats */}
            {activeTab === 'Batting' && (
                <Card style={styles.card}>
                    <Card.Content>
                        <Text variant="titleLarge" style={styles.cardTitle}>
                            Batting Performance
                        </Text>
                        <Divider style={styles.divider} />

                        <View style={styles.statsGrid}>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{battingStats.matches}</Text>
                                <Text style={styles.statLabel}>Matches</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{battingStats.innings}</Text>
                                <Text style={styles.statLabel}>Innings</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{battingStats.runs}</Text>
                                <Text style={styles.statLabel}>Runs</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{battingStats.average}</Text>
                                <Text style={styles.statLabel}>Average</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{battingStats.strikeRate}</Text>
                                <Text style={styles.statLabel}>Strike Rate</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{battingStats.highScore}</Text>
                                <Text style={styles.statLabel}>High Score</Text>
                            </View>
                        </View>

                        <Divider style={styles.divider} />

                        <View style={styles.milestones}>
                            <View style={styles.milestone}>
                                <MaterialCommunityIcons name="numeric-5-box" size={32} color="#4CAF50" />
                                <Text style={styles.milestoneText}>{battingStats.fifties} Fifties</Text>
                            </View>
                            <View style={styles.milestone}>
                                <MaterialCommunityIcons name="numeric-1-box" size={32} color="#FFD700" />
                                <Text style={styles.milestoneText}>{battingStats.hundreds} Hundreds</Text>
                            </View>
                        </View>
                    </Card.Content>
                </Card>
            )}

            {/* Bowling Stats */}
            {activeTab === 'Bowling' && (
                <Card style={styles.card}>
                    <Card.Content>
                        <Text variant="titleLarge" style={styles.cardTitle}>
                            Bowling Performance
                        </Text>
                        <Divider style={styles.divider} />

                        <View style={styles.statsGrid}>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{bowlingStats.matches}</Text>
                                <Text style={styles.statLabel}>Matches</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{bowlingStats.innings}</Text>
                                <Text style={styles.statLabel}>Innings</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{bowlingStats.wickets}</Text>
                                <Text style={styles.statLabel}>Wickets</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{bowlingStats.average}</Text>
                                <Text style={styles.statLabel}>Average</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{bowlingStats.economy}</Text>
                                <Text style={styles.statLabel}>Economy</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{bowlingStats.bestFigures}</Text>
                                <Text style={styles.statLabel}>Best Figures</Text>
                            </View>
                        </View>

                        <Divider style={styles.divider} />

                        <View style={styles.milestones}>
                            <View style={styles.milestone}>
                                <MaterialCommunityIcons name="numeric-4-box" size={32} color="#4CAF50" />
                                <Text style={styles.milestoneText}>{bowlingStats.fourWickets} 4-wicket hauls</Text>
                            </View>
                            <View style={styles.milestone}>
                                <MaterialCommunityIcons name="numeric-5-box" size={32} color="#FFD700" />
                                <Text style={styles.milestoneText}>{bowlingStats.fiveWickets} 5-wicket hauls</Text>
                            </View>
                        </View>
                    </Card.Content>
                </Card>
            )}

            {/* Fielding Stats */}
            {activeTab === 'Fielding' && (
                <Card style={styles.card}>
                    <Card.Content>
                        <Text variant="titleLarge" style={styles.cardTitle}>
                            Fielding Performance
                        </Text>
                        <Divider style={styles.divider} />

                        <View style={styles.statsGrid}>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>28</Text>
                                <Text style={styles.statLabel}>Catches</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>5</Text>
                                <Text style={styles.statLabel}>Stumpings</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>12</Text>
                                <Text style={styles.statLabel}>Run Outs</Text>
                            </View>
                        </View>
                    </Card.Content>
                </Card>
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
        backgroundColor: '#fff',
        padding: 20,
        marginBottom: 16,
    },
    userName: {
        fontWeight: 'bold',
    },
    userLocation: {
        color: '#666',
        marginTop: 4,
    },
    tabs: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    tabChip: {
        marginRight: 8,
        backgroundColor: '#fff',
    },
    activeTabChip: {
        backgroundColor: 'rgb(212, 175, 55)',
    },
    card: {
        margin: 16,
        marginTop: 0,
    },
    cardTitle: {
        fontWeight: 'bold',
        marginBottom: 8,
    },
    divider: {
        marginVertical: 16,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    statItem: {
        width: '33.33%',
        alignItems: 'center',
        marginBottom: 20,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'rgb(212, 175, 55)',
    },
    statLabel: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
    },
    milestones: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    milestone: {
        alignItems: 'center',
    },
    milestoneText: {
        marginTop: 8,
        fontSize: 14,
        fontWeight: '500',
    },
});

export default MyPerformanceScreen;
