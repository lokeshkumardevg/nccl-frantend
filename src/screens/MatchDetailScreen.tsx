import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Text, ActivityIndicator, Divider, Button } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { getMatchDetail } from '../api/client';
import { useGetMatchDetailQuery, useGetLiveStreamsQuery } from '../redux/slices/apiSlice'; // Import streaming query
import VideoPlayer from '../components/VideoPlayer';
import { useDispatch, useSelector } from 'react-redux';
import { selectIsPremium, setPremiumModalVisible } from '../redux/slices/userSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const MatchDetailScreen = ({ route }: any) => {
    const navigation = useNavigation<any>();
    const { matchId } = route.params;
    const { data: match, isLoading, refetch } = useGetMatchDetailQuery(matchId);

    // Check for live stream
    const { data: streams = [] } = useGetLiveStreamsQuery();
    const activeStream = streams.find((s: any) => s.match_id === matchId && s.is_live);

    const [refreshing, setRefreshing] = useState(false);
    const dispatch = useDispatch();
    const isPremium = useSelector(selectIsPremium);

    const onRefresh = async () => {
        setRefreshing(true);
        await refetch();
        setRefreshing(false);
    };

    if (isLoading) {
        return (
            <SafeAreaView style={styles.center}>
                <ActivityIndicator size="large" color="rgb(212, 175, 55)" />
            </SafeAreaView>
        );
    }

    if (!match) {
        return (
            <SafeAreaView style={styles.center}>
                <Text>Match not found</Text>
            </SafeAreaView>
        );
    }

    // Check for premium access (Bypass for test match)
    const isTestMatch = matchId === '6997e4a9d9860b67078445b2';
    if (match.is_premium && !isPremium && !isTestMatch) {
        return (
            <SafeAreaView style={styles.lockedContainer}>
                <MaterialCommunityIcons name="lock" size={80} color="rgb(212, 175, 55)" />
                <Text variant="headlineSmall" style={styles.lockedTitle}>
                    Premium Match
                </Text>
                <Text variant="bodyMedium" style={styles.lockedSubtitle}>
                    This match is available only for PRO members. Upgrade now to view live scores, ball-by-ball commentary, and more!
                </Text>
                <Button
                    mode="contained"
                    buttonColor="rgb(212, 175, 55)"
                    style={styles.upgradeButton}
                    onPress={() => dispatch(setPremiumModalVisible(true))}
                >
                    Upgrade to PRO
                </Button>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
            {activeStream && (
                <View style={styles.videoContainer}>
                    <VideoPlayer uri={activeStream.url} />
                </View>
            )}
            <ScrollView contentContainerStyle={styles.content}>
                <Text variant="headlineMedium" style={styles.title}>{match.team1.name} vs {match.team2.name}</Text>
                <Text variant="bodyMedium" style={styles.subtitle}>{match.venue} • {new Date(match.date).toDateString()}</Text>
                <Text variant="titleMedium" style={styles.status}>{match.status}</Text>

                <Divider style={styles.divider} />

                {match.innings && match.innings.length > 0 && (
                    <View style={styles.scoreSection}>
                        {match.innings.map((inning: any, index: number) => {
                            const isTeam1 = inning.team_id === match.team1.id || inning.team_id === (match.team1 as any)._id;
                            const teamName = isTeam1 ? match.team1.name : match.team2.name;
                            return (
                                <View key={index} style={styles.inningRow}>
                                    <Text variant="titleLarge">{teamName}</Text>
                                    <Text variant="headlineSmall">{inning.score.runs}/{inning.score.wickets} <Text variant="bodyMedium">({inning.score.overs} ov)</Text></Text>
                                </View>
                            );
                        })}
                    </View>
                )}

                <Divider style={styles.divider} />



                <Divider style={styles.divider} />

                <Text variant="bodyLarge" style={styles.result}>{match.result}</Text>

                {match.commentary && match.commentary.length > 0 && (
                    <View style={styles.commentarySection}>
                        <Text variant="titleMedium" style={styles.sectionTitle}>Commentary</Text>
                        <Divider style={{ marginVertical: 8 }} />
                        {match.commentary.map((comm: any, idx: number) => (
                            <View key={idx} style={styles.commentaryRow}>
                                <View style={styles.ballBox}>
                                    <Text style={styles.ballText}>{comm.ball}</Text>
                                </View>
                                <View style={styles.commTextContainer}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        {comm.event && (
                                            <Text style={[styles.eventBadge, comm.event === 'W' && styles.wicketBadge]}>
                                                {comm.event}
                                            </Text>
                                        )}
                                        <Text variant="bodyMedium" style={styles.commText}>{comm.text}</Text>
                                    </View>
                                </View>
                            </View>
                        ))}
                    </View>
                )}

                {match.status === 'Live' && (
                    <Button
                        mode="contained"
                        onPress={() => navigation.navigate('Scoring', { matchId })}
                        style={styles.scoringButton}
                        buttonColor="rgb(212, 175, 55)"
                        icon="cricket"
                    >
                        Continue Scoring
                    </Button>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    content: { padding: 16 },
    title: { textAlign: 'center', marginBottom: 4, fontWeight: 'bold' },
    subtitle: { textAlign: 'center', color: 'gray', marginBottom: 8 },
    status: { textAlign: 'center', color: 'rgb(212, 175, 55)', fontWeight: 'bold' },
    divider: { marginVertical: 16 },
    scoreSection: { marginVertical: 8 },
    inningRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    result: { textAlign: 'center', color: 'blue', marginTop: 16 },
    lockedContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
        backgroundColor: '#fff',
    },
    lockedTitle: {
        fontWeight: 'bold',
        marginTop: 16,
        color: '#333',
    },
    lockedSubtitle: {
        textAlign: 'center',
        color: '#666',
        marginTop: 8,
        marginBottom: 24,
        lineHeight: 22,
    },
    upgradeButton: {
        width: '100%',
        paddingVertical: 4,
    },
    videoContainer: {
        width: '100%',
        backgroundColor: 'black',
    },
    scoringButton: {
        marginTop: 24,
        paddingVertical: 8,
    },
    commentarySection: {
        marginTop: 20,
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        elevation: 2,
    },
    sectionTitle: {
        fontWeight: 'bold',
        color: '#333',
    },
    commentaryRow: {
        flexDirection: 'row',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    ballBox: {
        width: 40,
        height: 24,
        backgroundColor: '#f5f5f5',
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    ballText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#666',
    },
    commTextContainer: {
        flex: 1,
    },
    eventBadge: {
        backgroundColor: 'rgb(212, 175, 55)',
        color: 'white',
        fontWeight: 'bold',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
        marginRight: 8,
        fontSize: 12,
    },
    wicketBadge: {
        backgroundColor: '#D32F2F',
    },
    commText: {
        color: '#333',
        flexShrink: 1,
    },
});

export default MatchDetailScreen;
