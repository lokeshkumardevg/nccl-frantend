import React from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Text, ActivityIndicator, Card, Divider, Avatar, DataTable } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGetPlayerInfoQuery } from '../redux/slices/apiSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function PlayerDetailScreen({ route }: any) {
    const { playerId } = route.params;
    const { data: result, isLoading } = useGetPlayerInfoQuery(playerId);

    if (isLoading) {
        return (
            <SafeAreaView style={styles.center}>
                <ActivityIndicator size="large" color="rgb(212, 175, 55)" />
            </SafeAreaView>
        );
    }

    const player = result?.data;

    if (!player) {
        return (
            <SafeAreaView style={styles.center}>
                <Text>Player details not found</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Avatar.Image
                        size={120}
                        source={{ uri: player.playerImg }}
                        style={styles.avatar}
                    />
                    <Text variant="headlineMedium" style={styles.name}>{player.name}</Text>
                    <Text variant="titleMedium" style={styles.country}>{player.country}</Text>
                </View>

                <View style={styles.infoGrid}>
                    <View style={styles.infoItem}>
                        <MaterialCommunityIcons name="cricket" size={24} color="rgb(212, 175, 55)" />
                        <Text style={styles.infoLabel}>Role</Text>
                        <Text style={styles.infoValue}>{player.role}</Text>
                    </View>
                    <View style={styles.infoItem}>
                        <MaterialCommunityIcons name="hand-pointing-right" size={24} color="rgb(212, 175, 55)" />
                        <Text style={styles.infoLabel}>Batting</Text>
                        <Text style={styles.infoValue}>{player.battingStyle}</Text>
                    </View>
                    <View style={styles.infoItem}>
                        <MaterialCommunityIcons name="bowling" size={24} color="rgb(212, 175, 55)" />
                        <Text style={styles.infoLabel}>Bowling</Text>
                        <Text style={styles.infoValue}>{player.bowlingStyle || 'N/A'}</Text>
                    </View>
                </View>

                <Card style={styles.statsCard}>
                    <Card.Content>
                        <Text variant="titleLarge" style={styles.sectionTitle}>Career Statistics</Text>
                        <DataTable>
                            <DataTable.Header>
                                <DataTable.Title>Format</DataTable.Title>
                                <DataTable.Title numeric>Mat</DataTable.Title>
                                <DataTable.Title numeric>Runs</DataTable.Title>
                                <DataTable.Title numeric>Avg</DataTable.Title>
                            </DataTable.Header>

                            {player.stats?.map((stat: any, index: number) => (
                                <DataTable.Row key={index}>
                                    <DataTable.Cell>{stat.fn}</DataTable.Cell>
                                    <DataTable.Cell numeric>{stat.match}</DataTable.Cell>
                                    <DataTable.Cell numeric>{stat.runs}</DataTable.Cell>
                                    <DataTable.Cell numeric>{stat.avg}</DataTable.Cell>
                                </DataTable.Row>
                            ))}
                        </DataTable>
                    </Card.Content>
                </Card>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        paddingBottom: 32,
    },
    header: {
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#f8f8f8',
    },
    avatar: {
        marginBottom: 16,
        backgroundColor: '#e0e0e0',
    },
    name: {
        fontWeight: 'bold',
        textAlign: 'center',
    },
    country: {
        color: '#666',
        marginTop: 4,
    },
    infoGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 16,
        justifyContent: 'space-between',
    },
    infoItem: {
        width: '30%',
        alignItems: 'center',
        marginBottom: 16,
        padding: 8,
    },
    infoLabel: {
        fontSize: 12,
        color: '#888',
        marginTop: 4,
    },
    infoValue: {
        fontSize: 13,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 2,
    },
    statsCard: {
        margin: 16,
        elevation: 2,
    },
    sectionTitle: {
        fontWeight: 'bold',
        marginBottom: 8,
        color: 'rgb(212, 175, 55)',
    },
});
