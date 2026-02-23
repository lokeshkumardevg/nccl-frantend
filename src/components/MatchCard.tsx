import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text, Button, Chip, IconButton } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { Match, Innings } from '../types';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSelector } from 'react-redux';
import { selectIsPremium } from '../redux/slices/userSlice';

export default function MatchCard({ match }: { match: Match }) {
    const navigation = useNavigation<any>();
    const isPremiumUser = useSelector(selectIsPremium);
    const isMatchPremium = match.is_premium;

    // Mock data for UI alignment if missing in backend response
    const leagueName = match.series_name || "League Matches, Cricket Point ...";
    const matchType = "T20"; // Placeholder
    const statusText = match.status === 'Live' ? "Live" : match.result ? "Result" : "Upcoming";

    // Team Summaries
    const t1 = match.team1;
    const t2 = match.team2;
    const i1 = match.innings.find((i: Innings) =>
        (i.team_id && i.team_id === t1.id) ||
        (i.team_id && i.team_id === (t1 as any)._id) ||
        (!i.team_id && !t1.id) // Match if both are empty/null
    );
    const i2 = match.innings.find((i: Innings) =>
        (i.team_id && i.team_id === t2.id) ||
        (i.team_id && i.team_id === (t2 as any)._id) ||
        (!i.team_id && !t2.id) // Match if both are empty/null
    );

    return (
        <Card style={styles.card} onPress={() => navigation.navigate('MatchDetail', { matchId: match._id || match.id })}>
            {/* Header: Match Context */}
            <View style={styles.headerContainer}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                    <Text variant="bodySmall" style={styles.leagueText} numberOfLines={1}>{leagueName}</Text>
                    {isMatchPremium && (
                        <MaterialCommunityIcons
                            name="crown"
                            size={16}
                            color="#FFD700"
                            style={{ marginLeft: 4 }}
                        />
                    )}
                </View>
                <Chip icon={match.status === 'Live' ? 'radiobox-marked' : 'play'}
                    style={[styles.statusChip, match.status === 'Live' ? styles.liveChip : styles.resultChip]}
                    textStyle={{ color: 'white', fontSize: 10, marginVertical: 0, marginHorizontal: 8 }}
                    compact
                >
                    {statusText}
                </Chip>
            </View>
            <Text variant="bodySmall" style={styles.subHeader}>
                Today | {matchType} | {match.venue}
            </Text>

            <View style={styles.divider} />

            {/* Teams Scores */}
            <Card.Content style={styles.content}>
                <TeamRow
                    team={t1}
                    innings={i1}
                    isWinner={match.result ? (i1?.score?.runs || 0) > (i2?.score?.runs || 0) : false}
                />
                <TeamRow
                    team={t2}
                    innings={i2}
                    isWinner={match.result ? (i2?.score?.runs || 0) > (i1?.score?.runs || 0) : false}
                />
            </Card.Content>

            <View style={styles.divider} />

            {/* Footer */}
            <View style={styles.footer}>
                <Text variant="bodyMedium" style={styles.resultText}>
                    {match.result || 'Match in progress'}
                </Text>
                <View style={styles.actions}>
                    <Text variant="labelSmall" style={styles.actionLink}>Insights</Text>
                    <Text variant="labelSmall" style={styles.actionLink}>Table</Text>
                    <Text variant="labelSmall" style={styles.actionLink}>Leaderboard</Text>
                </View>
            </View>
        </Card>
    );
}

const TeamRow = ({ team, innings, isWinner }: { team: any, innings: any, isWinner: boolean }) => (
    <View style={styles.teamRow}>
        <Text variant="titleMedium" style={[styles.teamName, isWinner && styles.boldText]}>
            {team.name}
        </Text>
        <View style={styles.scoreContainer}>
            <Text variant="titleMedium" style={[styles.runs, isWinner && styles.boldText]}>
                {innings ? `${innings.score.runs}/${innings.score.wickets}` : ''}
            </Text>
            <Text variant="bodySmall" style={styles.overs}>
                {innings ? `(${innings.score.overs} Ov)` : ''}
            </Text>
        </View>
    </View>
);

const styles = StyleSheet.create({
    card: {
        marginBottom: 16,
        marginHorizontal: 16,
        backgroundColor: 'white',
        borderRadius: 8,
        elevation: 2,
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingTop: 12,
    },
    leagueText: {
        color: '#666',
        flex: 1,
    },
    statusChip: {
        height: 24,
    },
    liveChip: {
        backgroundColor: 'red',
    },
    resultChip: {
        backgroundColor: 'black',
    },
    subHeader: {
        paddingHorizontal: 12,
        paddingBottom: 8,
        color: '#888',
        fontSize: 11,
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        marginVertical: 4,
    },
    content: {
        paddingTop: 8,
        paddingBottom: 8,
    },
    teamRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    teamName: {
        fontSize: 14,
        color: '#333',
    },
    scoreContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    runs: {
        fontSize: 14,
        color: '#333',
    },
    overs: {
        marginLeft: 4,
        color: '#666',
        fontSize: 12,
    },
    boldText: {
        fontWeight: 'bold',
    },
    footer: {
        padding: 12,
        paddingTop: 4,
    },
    resultText: {
        fontSize: 13,
        color: '#444',
        marginBottom: 8,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 16,
    },
    actionLink: {
        color: 'rgb(212, 175, 55)', // Teal color for links
        fontWeight: 'bold',
    },
});
