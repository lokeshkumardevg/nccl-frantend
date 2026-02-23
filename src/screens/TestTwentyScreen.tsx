import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button, Card } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const TestTwentyScreen = () => {
    const [tournamentCode, setTournamentCode] = useState('');

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <MaterialCommunityIcons name="trophy-variant" size={64} color="rgb(212, 175, 55)" />
                <Text variant="headlineMedium" style={styles.title}>
                    Test Twenty®
                </Text>
                <Text variant="bodyMedium" style={styles.subtitle}>
                    Join the premier cricket tournament
                </Text>
            </View>

            <Card style={styles.card}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.cardTitle}>
                        Enter Tournament Code
                    </Text>
                    <TextInput
                        mode="outlined"
                        label="Tournament Code"
                        value={tournamentCode}
                        onChangeText={setTournamentCode}
                        placeholder="Enter code (e.g., C12345)"
                        style={styles.input}
                        outlineColor="rgb(212, 175, 55)"
                        activeOutlineColor="rgb(212, 175, 55)"
                    />
                    <Button
                        mode="contained"
                        buttonColor="rgb(212, 175, 55)"
                        style={styles.button}
                        onPress={() => {
                            // Handle join tournament
                        }}
                    >
                        Join Tournament
                    </Button>
                </Card.Content>
            </Card>

            <Card style={styles.card}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.cardTitle}>
                        About Test Twenty®
                    </Text>
                    <Text variant="bodyMedium" style={styles.description}>
                        Test Twenty® is a premium cricket tournament format designed for competitive players.
                        Join thousands of cricketers across the country in this exciting tournament.
                    </Text>

                    <View style={styles.features}>
                        <View style={styles.feature}>
                            <MaterialCommunityIcons name="trophy" size={24} color="rgb(212, 175, 55)" />
                            <Text style={styles.featureText}>Competitive Format</Text>
                        </View>
                        <View style={styles.feature}>
                            <MaterialCommunityIcons name="account-group" size={24} color="rgb(212, 175, 55)" />
                            <Text style={styles.featureText}>Team Registration</Text>
                        </View>
                        <View style={styles.feature}>
                            <MaterialCommunityIcons name="medal" size={24} color="rgb(212, 175, 55)" />
                            <Text style={styles.featureText}>Prizes & Awards</Text>
                        </View>
                    </View>
                </Card.Content>
            </Card>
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
    cardTitle: {
        fontWeight: 'bold',
        marginBottom: 16,
    },
    input: {
        marginBottom: 16,
    },
    button: {
        paddingVertical: 8,
    },
    description: {
        color: '#666',
        lineHeight: 22,
        marginBottom: 16,
    },
    features: {
        marginTop: 8,
    },
    feature: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    featureText: {
        marginLeft: 12,
        fontSize: 16,
    },
});

export default TestTwentyScreen;
