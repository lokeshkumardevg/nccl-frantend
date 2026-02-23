import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text, Button, Card, Divider, IconButton, Chip, TextInput } from 'react-native-paper';
import { useGetMatchDetailQuery, useUpdateMatchMutation } from '../redux/slices/apiSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

const ScoringScreen = ({ route }: any) => {
    const navigation = useNavigation();
    const { matchId } = route.params;
    const { data: match, isLoading } = useGetMatchDetailQuery(matchId);
    const [updateMatch] = useUpdateMatchMutation();

    // Local state for current scoring
    const [runs, setRuns] = useState(0);
    const [wickets, setWickets] = useState(0);
    const [balls, setBalls] = useState(0);
    const [synced, setSynced] = useState(false);
    const [ballHistory, setBallHistory] = useState<string[]>([]);
    const [commentary, setCommentary] = useState('');

    // Initialize from backend data
    React.useEffect(() => {
        if (match && match.innings && match.innings.length > 0 && !synced) {
            const currentInning = match.innings[0];
            setRuns(currentInning.score.runs);
            setWickets(currentInning.score.wickets);

            const oversStr = (currentInning.score.overs || 0).toString();
            const [ov, b] = oversStr.split('.').map(Number);
            setBalls((ov || 0) * 6 + (b || 0));
            setSynced(true);
        } else if (match && (!match.innings || match.innings.length === 0)) {
            setSynced(true);
        }
    }, [match, synced]);

    const oversCount = Math.floor(balls / 6);
    const ballInOver = balls % 6;

    const handleScoreUpdate = async (type: 'run' | 'wicket', value: number = 0) => {
        if (!match || !synced) return;

        const newRuns = runs + value;
        const newWickets = wickets + (type === 'wicket' ? 1 : 0);
        const newBalls = balls + 1;

        const newOversCount = Math.floor(newBalls / 6);
        const newBallInOver = newBalls % 6;
        const oversValue = parseFloat(`${newOversCount}.${newBallInOver}`);
        const ballLabel = `${newOversCount}.${newBallInOver}`;

        setRuns(newRuns);
        setWickets(newWickets);
        setBalls(newBalls);
        setBallHistory([type === 'wicket' ? 'W' : value.toString(), ...ballHistory].slice(0, 10));

        // Prepare commentary
        const commentaryText = commentary.trim() || (type === 'wicket' ? 'Wicket!' : `${value} runs.`);
        const newCommentaryObj = {
            ball: ballLabel,
            text: commentaryText,
            event: type === 'wicket' ? 'W' : value.toString()
        };

        // Sync with backend
        try {
            await updateMatch({
                id: matchId,
                innings: [{
                    team_id: match.team1.id || (match.team1 as any)._id || 'team1',
                    score: { runs: newRuns, wickets: newWickets, overs: oversValue }
                }],
                commentary: [newCommentaryObj, ...(match.commentary || [])].slice(0, 50), // Keep last 50
                status: 'Live'
            }).unwrap();
            setCommentary('');
        } catch (error) {
            console.error('Failed to sync score:', error);
        }
    };

    if (isLoading || !match) return <View style={styles.container}><Text>Loading...</Text></View>;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text variant="titleMedium" style={styles.matchTeams}>
                    {match.team1.name} vs {match.team2.name}
                </Text>
                <Chip style={styles.liveChip}>LIVE</Chip>
            </View>

            <Card style={styles.card}>
                <Card.Content style={styles.scoreBoard}>
                    <Text variant="headlineLarge" style={styles.scoreText}>
                        {runs} - {wickets}
                    </Text>
                    <Text variant="titleMedium" style={styles.oversText}>
                        Overs: {oversCount}.{ballInOver} / {match.overs}
                    </Text>
                </Card.Content>
            </Card>

            <View style={styles.historyContainer}>
                <Text variant="labelSmall">RECENT BALLS</Text>
                <View style={styles.historyRow}>
                    {ballHistory.map((b, i) => (
                        <View key={i} style={[styles.ballCircle, b === 'W' && styles.wicketCircle]}>
                            <Text style={styles.ballText}>{b}</Text>
                        </View>
                    ))}
                </View>
            </View>

            <View style={{ padding: 16 }}>
                <TextInput
                    label="Ball commentary (optional)"
                    value={commentary}
                    onChangeText={setCommentary}
                    mode="outlined"
                    style={{ backgroundColor: 'white' }}
                />
            </View>

            <View style={styles.buttonGrid}>
                {[0, 1, 2, 3, 4, 6].map((num) => (
                    <TouchableOpacity
                        key={num}
                        onPress={() => handleScoreUpdate('run', num)}
                        style={styles.scoreAction}
                    >
                        <Text style={styles.actionText}>{num}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <View style={styles.extraButtons}>
                <Button
                    mode="contained"
                    onPress={() => handleScoreUpdate('wicket')}
                    buttonColor="#D32F2F"
                    style={styles.wicketButton}
                >
                    WICKET
                </Button>
                <View style={styles.row}>
                    <Button mode="outlined" style={styles.flex1} onPress={() => { }}>WIDE</Button>
                    <View style={{ width: 8 }} />
                    <Button mode="outlined" style={styles.flex1} onPress={() => { }}>NO BALL</Button>
                </View>

                <Divider style={{ marginVertical: 24 }} />

                <Button
                    mode="contained"
                    onPress={async () => {
                        Alert.alert('End Match', 'Are you sure you want to end this match?', [
                            { text: 'Cancel', style: 'cancel' },
                            {
                                text: 'Yes, End Match', onPress: async () => {
                                    try {
                                        await updateMatch({
                                            id: matchId,
                                            status: 'Completed',
                                            result: `${runs}/${wickets} in ${oversCount}.${ballInOver} overs`
                                        }).unwrap();
                                        Alert.alert('Success', 'Match marked as completed!');
                                        navigation.goBack();
                                    } catch (e) {
                                        console.error(e);
                                    }
                                }
                            }
                        ]);
                    }}
                    buttonColor="#000"
                    style={{ paddingVertical: 8 }}
                >
                    FINISH MATCH
                </Button>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa' },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 16,
        alignItems: 'center',
    },
    matchTeams: { fontWeight: 'bold' },
    liveChip: { backgroundColor: '#FFEBEE', height: 24 },
    card: { margin: 16, backgroundColor: 'rgb(212, 175, 55)', elevation: 4 },
    scoreBoard: { alignItems: 'center', padding: 24 },
    scoreText: { color: '#fff', fontWeight: 'bold', fontSize: 48 },
    oversText: { color: '#B2DFDB', marginTop: 8 },
    historyContainer: { padding: 16 },
    historyRow: { flexDirection: 'row', marginTop: 8 },
    ballCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#eee',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    wicketCircle: { backgroundColor: '#FFCDD2' },
    ballText: { fontWeight: 'bold' },
    buttonGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        padding: 16,
    },
    scoreAction: {
        width: '30%',
        aspectRatio: 1,
        backgroundColor: 'white',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#eee',
        elevation: 2,
    },
    actionText: { fontSize: 24, fontWeight: 'bold', color: 'rgb(212, 175, 55)' },
    extraButtons: { padding: 16 },
    wicketButton: { marginBottom: 12, paddingVertical: 8 },
    row: { flexDirection: 'row' },
    flex1: { flex: 1 },
});

export default ScoringScreen;
