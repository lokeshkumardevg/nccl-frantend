import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text, Button, Card, RadioButton, TextInput, Chip, Divider, Snackbar } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import DatePicker from 'react-native-date-picker';
import { useGetTournamentsQuery, useCreateMatchMutation, useGetTeamsQuery } from '../redux/slices/apiSlice';
import { useNavigation } from '@react-navigation/native';

const StartMatchScreen = () => {
    const navigation = useNavigation();
    const [createMatch, { isLoading }] = useCreateMatchMutation();
    const { data: tournaments = [] } = useGetTournamentsQuery();
    const { data: teams = [] } = useGetTeamsQuery();

    const [matchType, setMatchType] = useState('friendly');
    const [team1, setTeam1] = useState('');
    const [team2, setTeam2] = useState('');
    const [overs, setOvers] = useState('20');
    const [playersPerSide, setPlayersPerSide] = useState('11');
    const [ballType, setBallType] = useState('Leather');
    const [round, setRound] = useState('League Match');
    const [selectedTournament, setSelectedTournament] = useState<string | undefined>(undefined);
    const [matchDate, setMatchDate] = useState(new Date());
    const [openDate, setOpenDate] = useState(false);

    const [tossWinner, setTossWinner] = useState('');
    const [tossChoice, setTossChoice] = useState('Bat');

    const ballTypes = ['Leather', 'Tennis (Heavy)', 'Tennis (Light)'];
    const rounds = ['League Match', 'Round 1', 'Round 2', 'Quarter Final', 'Semi Final', 'Final'];

    const handleSubmit = async () => {
        if (!team1 || !team2 || !overs) {
            Alert.alert('Error', 'Please fill team names and overs');
            return;
        }

        try {
            const result = await createMatch({
                team1: { name: team1, id: 'team1-' + Date.now(), short_name: team1.substring(0, 3).toUpperCase(), logo: '' },
                team2: { name: team2, id: 'team2-' + Date.now(), short_name: team2.substring(0, 3).toUpperCase(), logo: '' },
                status: 'Upcoming',
                venue: 'Local Ground',
                date: matchDate.toISOString(),
                overs: parseInt(overs),
                players_per_side: parseInt(playersPerSide),
                ball_type: ballType,
                round,
                tournament_id: selectedTournament,
                toss_winner: tossWinner,
                toss_choice: tossChoice,
                innings: []
            }).unwrap();

            Alert.alert('Success', 'Match created! Ready to score?', [
                { text: 'Later', onPress: () => navigation.goBack() },
                { text: 'Start Scoring', onPress: () => (navigation as any).navigate('Scoring', { matchId: result._id }) }
            ]);
        } catch (error) {
            console.error('Failed to start match:', error);
            Alert.alert('Error', 'Failed to start match');
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <MaterialCommunityIcons name="play-circle" size={64} color="rgb(212, 175, 55)" />
                <Text variant="headlineMedium" style={styles.title}>
                    Start a Match
                </Text>
                <Text variant="bodyMedium" style={styles.subtitle}>
                    Handbook-compliant match setup
                </Text>
            </View>

            <Card style={styles.card}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.sectionTitle}>Match Type</Text>
                    <RadioButton.Group onValueChange={setMatchType} value={matchType}>
                        <View style={styles.row}>
                            <View style={styles.radioItem}>
                                <RadioButton value="friendly" color="rgb(212, 175, 55)" />
                                <Text>Friendly</Text>
                            </View>
                            <View style={styles.radioItem}>
                                <RadioButton value="tournament" color="rgb(212, 175, 55)" />
                                <Text>Tournament</Text>
                            </View>
                        </View>
                    </RadioButton.Group>

                    {matchType === 'tournament' && (
                        <View style={{ marginTop: 8 }}>
                            <Text variant="labelLarge" style={styles.label}>Select Tournament</Text>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
                                {tournaments.map((t: any) => (
                                    <Chip
                                        key={t._id}
                                        selected={selectedTournament === t._id}
                                        onPress={() => setSelectedTournament(t._id === selectedTournament ? undefined : t._id)}
                                        style={styles.chip}
                                    >
                                        {t.name}
                                    </Chip>
                                ))}
                            </ScrollView>
                        </View>
                    )}
                </Card.Content>
            </Card>

            <Card style={styles.card}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.sectionTitle}>Teams</Text>
                    <TextInput
                        mode="outlined"
                        label="Team 1 Name"
                        value={team1}
                        onChangeText={setTeam1}
                        style={styles.input}
                        outlineColor="rgb(212, 175, 55)"
                        activeOutlineColor="rgb(212, 175, 55)"
                    />
                    <TextInput
                        mode="outlined"
                        label="Team 2 Name"
                        value={team2}
                        onChangeText={setTeam2}
                        style={styles.input}
                        outlineColor="rgb(212, 175, 55)"
                        activeOutlineColor="rgb(212, 175, 55)"
                    />
                </Card.Content>
            </Card>

            <Card style={styles.card}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.sectionTitle}>Match Settings</Text>
                    <View style={styles.row}>
                        <TextInput
                            mode="outlined"
                            label="Overs"
                            value={overs}
                            onChangeText={setOvers}
                            keyboardType="numeric"
                            style={[styles.input, { flex: 1, marginRight: 8 }]}
                            outlineColor="rgb(212, 175, 55)"
                        />
                        <TextInput
                            mode="outlined"
                            label="Players/Side"
                            value={playersPerSide}
                            onChangeText={setPlayersPerSide}
                            keyboardType="numeric"
                            style={[styles.input, { flex: 1 }]}
                            outlineColor="rgb(212, 175, 55)"
                        />
                    </View>

                    <Text variant="labelLarge" style={styles.label}>Ball Type</Text>
                    <View style={styles.chipGroup}>
                        {ballTypes.map((type) => (
                            <Chip
                                key={type}
                                selected={ballType === type}
                                onPress={() => setBallType(type)}
                                style={styles.chip}
                            >
                                {type}
                            </Chip>
                        ))}
                    </View>

                    <Text variant="labelLarge" style={[styles.label, { marginTop: 12 }]}>Match Round</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
                        {rounds.map((r) => (
                            <Chip
                                key={r}
                                selected={round === r}
                                onPress={() => setRound(r)}
                                style={styles.chip}
                            >
                                {r}
                            </Chip>
                        ))}
                    </ScrollView>

                    <TouchableOpacity onPress={() => setOpenDate(true)}>
                        <View pointerEvents="none">
                            <TextInput
                                mode="outlined"
                                label="Match Date"
                                value={matchDate.toLocaleDateString()}
                                style={styles.input}
                                outlineColor="rgb(212, 175, 55)"
                                right={<TextInput.Icon icon="calendar" />}
                            />
                        </View>
                    </TouchableOpacity>

                    <DatePicker
                        modal
                        open={openDate}
                        date={matchDate}
                        mode="date"
                        onConfirm={(date) => {
                            setOpenDate(false);
                            setMatchDate(date);
                        }}
                        onCancel={() => setOpenDate(false)}
                    />
                </Card.Content>
            </Card>

            <Card style={styles.card}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.sectionTitle}>Choose Toss</Text>
                    <Text variant="labelLarge" style={styles.label}>Who won the toss?</Text>
                    <RadioButton.Group onValueChange={setTossWinner} value={tossWinner}>
                        <View style={styles.row}>
                            {team1 ? (
                                <View style={styles.radioItem}>
                                    <RadioButton value={team1} color="rgb(212, 175, 55)" />
                                    <Text>{team1}</Text>
                                </View>
                            ) : null}
                            {team2 ? (
                                <View style={styles.radioItem}>
                                    <RadioButton value={team2} color="rgb(212, 175, 55)" />
                                    <Text>{team2}</Text>
                                </View>
                            ) : null}
                        </View>
                    </RadioButton.Group>

                    {tossWinner !== '' && (
                        <View style={{ marginTop: 8 }}>
                            <Text variant="labelLarge" style={styles.label}>{tossWinner} elected to?</Text>
                            <RadioButton.Group onValueChange={setTossChoice} value={tossChoice}>
                                <View style={styles.row}>
                                    <View style={styles.radioItem}>
                                        <RadioButton value="Bat" color="rgb(212, 175, 55)" />
                                        <Text>Bat</Text>
                                    </View>
                                    <View style={styles.radioItem}>
                                        <RadioButton value="Bowl" color="rgb(212, 175, 55)" />
                                        <Text>Bowl</Text>
                                    </View>
                                </View>
                            </RadioButton.Group>
                        </View>
                    )}
                </Card.Content>
            </Card>

            <View style={styles.buttonContainer}>
                <Button
                    mode="contained"
                    buttonColor="rgb(212, 175, 55)"
                    style={styles.button}
                    labelStyle={styles.buttonLabel}
                    loading={isLoading}
                    onPress={handleSubmit}
                >
                    Start Match
                </Button>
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
    },
    card: {
        margin: 16,
        marginTop: 0,
        marginBottom: 16,
    },
    sectionTitle: {
        fontWeight: 'bold',
        marginBottom: 16,
    },
    radioItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    chipGroup: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 8,
    },
    chipScroll: {
        marginTop: 8,
    },
    chip: {
        marginRight: 8,
        marginBottom: 8,
    },
    label: {
        marginTop: 12,
        color: '#666',
    },
    input: {
        marginBottom: 12,
    },
    buttonContainer: {
        padding: 16,
        paddingBottom: 32,
    },
    button: {
        paddingVertical: 4,
    },
    buttonLabel: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default StartMatchScreen;
