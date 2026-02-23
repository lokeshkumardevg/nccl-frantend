import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Card, List } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

const GoLiveScreen = () => {
    const navigation = useNavigation<any>();
    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <MaterialCommunityIcons name="video" size={64} color="rgb(212, 175, 55)" />
                <Text variant="headlineMedium" style={styles.title}>
                    Go Live
                </Text>
                <Text variant="bodyMedium" style={styles.subtitle}>
                    Stream your match live to the world
                </Text>
            </View>

            <Card style={styles.card}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.sectionTitle}>
                        Live Streaming Features
                    </Text>
                    <List.Item
                        title="Real-time Score Updates"
                        description="Automatic score updates for viewers"
                        left={() => <MaterialCommunityIcons name="scoreboard" size={24} color="rgb(212, 175, 55)" />}
                    />
                    <List.Item
                        title="Live Commentary"
                        description="Add ball-by-ball commentary"
                        left={() => <MaterialCommunityIcons name="microphone" size={24} color="rgb(212, 175, 55)" />}
                    />
                    <List.Item
                        title="Match Highlights"
                        description="Auto-generated highlights"
                        left={() => <MaterialCommunityIcons name="star" size={24} color="rgb(212, 175, 55)" />}
                    />
                    <List.Item
                        title="Viewer Engagement"
                        description="Chat with viewers in real-time"
                        left={() => <MaterialCommunityIcons name="chat" size={24} color="rgb(212, 175, 55)" />}
                    />
                </Card.Content>
            </Card>

            <Card style={styles.card}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.sectionTitle}>
                        How to Go Live
                    </Text>
                    <View style={styles.step}>
                        <View style={styles.stepNumber}>
                            <Text style={styles.stepNumberText}>1</Text>
                        </View>
                        <Text style={styles.stepText}>Select an ongoing match</Text>
                    </View>
                    <View style={styles.step}>
                        <View style={styles.stepNumber}>
                            <Text style={styles.stepNumberText}>2</Text>
                        </View>
                        <Text style={styles.stepText}>Enable live streaming</Text>
                    </View>
                    <View style={styles.step}>
                        <View style={styles.stepNumber}>
                            <Text style={styles.stepNumberText}>3</Text>
                        </View>
                        <Text style={styles.stepText}>Share the live link with viewers</Text>
                    </View>
                    <View style={styles.step}>
                        <View style={styles.stepNumber}>
                            <Text style={styles.stepNumberText}>4</Text>
                        </View>
                        <Text style={styles.stepText}>Start scoring and streaming!</Text>
                    </View>
                </Card.Content>
            </Card>

            <Card style={[styles.card, styles.testCard]}>
                <Card.Content>
                    <Text variant="titleMedium" style={styles.sectionTitle}>
                        Ready for Testing?
                    </Text>
                    <Text variant="bodyMedium" style={{ marginBottom: 16 }}>
                        Watch a sample live stream to see how it works for your viewers.
                    </Text>
                    <Button
                        mode="outlined"
                        textColor="rgb(212, 175, 55)"
                        style={{ borderColor: 'rgb(212, 175, 55)' }}
                        icon="play-circle"
                        onPress={() => {
                            navigation.navigate('MatchDetail', { matchId: '6997e4a9d9860b67078445b2' });
                        }}
                    >
                        View Test Stream
                    </Button>
                </Card.Content>
            </Card>

            <View style={styles.buttonContainer}>
                <Button
                    mode="contained"
                    buttonColor="rgb(212, 175, 55)"
                    style={styles.button}
                    labelStyle={styles.buttonLabel}
                    icon="video"
                    onPress={() => {
                        // Handle go live
                    }}
                >
                    Select Match to Go Live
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
        textAlign: 'center',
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
    step: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    stepNumber: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgb(212, 175, 55)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    stepNumberText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    stepText: {
        flex: 1,
        fontSize: 16,
    },
    buttonContainer: {
        padding: 16,
    },
    button: {
        paddingVertical: 8,
    },
    buttonLabel: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    testCard: {
        backgroundColor: '#E0F2F1',
        borderWidth: 1,
        borderColor: 'rgb(212, 175, 55)',
    },
});

export default GoLiveScreen;
