import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, Card, Chip, FAB, ActivityIndicator, Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGetTournamentsQuery } from '../redux/slices/apiSlice';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function TournamentsScreen() {
    const navigation = useNavigation<any>();
    const { data: tournaments, isLoading, error, refetch } = useGetTournamentsQuery();

    const renderItem = ({ item }: any) => (
        <Card style={styles.card} onPress={() => { }}>
            <Card.Content>
                <View style={styles.cardHeader}>
                    <View style={{ flex: 1 }}>
                        <Text variant="titleMedium" style={styles.tournamentName}>{item.name}</Text>
                        <Text variant="bodySmall" style={styles.tournamentCode}>Code: {item.code}</Text>
                    </View>
                    <Chip
                        style={[
                            styles.statusChip,
                            { backgroundColor: item.status === 'upcoming' ? '#E0F2F1' : '#FFF3E0' }
                        ]}
                        textStyle={{ color: item.status === 'upcoming' ? 'rgb(212, 175, 55)' : '#E65100', fontSize: 10 }}
                    >
                        {item.status?.toUpperCase()}
                    </Chip>
                </View>

                <Divider style={styles.divider} />

                <View style={styles.cardFooter}>
                    <View style={styles.infoRow}>
                        <MaterialCommunityIcons name="calendar-range" size={16} color="#666" />
                        <Text style={styles.infoText}>
                            {new Date(item.start_date).toLocaleDateString()} - {new Date(item.end_date).toLocaleDateString()}
                        </Text>
                    </View>
                    <View style={styles.infoRow}>
                        <MaterialCommunityIcons name="cricket" size={16} color="#666" />
                        <Text style={styles.infoText}>{item.format} • {item.ball_type || 'Leather'}</Text>
                    </View>
                </View>
                {item.city && (
                    <View style={[styles.infoRow, { marginTop: 8 }]}>
                        <MaterialCommunityIcons name="map-marker" size={16} color="#666" />
                        <Text style={styles.infoText}>{item.ground ? `${item.ground}, ` : ''}{item.city}</Text>
                    </View>
                )}
            </Card.Content>
        </Card>
    );

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="rgb(212, 175, 55)" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
            <FlatList
                data={tournaments}
                renderItem={renderItem}
                keyExtractor={(item: any) => (item._id || item.id || Math.random().toString()).toString()}
                contentContainerStyle={styles.list}
                onRefresh={refetch}
                refreshing={isLoading}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <MaterialCommunityIcons name="trophy-outline" size={80} color="#ccc" />
                        <Text style={styles.emptyTitle}>No Tournaments Found</Text>
                        <Text style={styles.emptySubtitle}>Create your first tournament to get started!</Text>
                    </View>
                }
            />
            <FAB
                icon="plus"
                style={styles.fab}
                color="white"
                onPress={() => navigation.navigate('AddTournamentScreen')}
                label="New Tournament"
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    list: {
        padding: 16,
        paddingBottom: 80,
    },
    card: {
        marginBottom: 16,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    tournamentName: {
        fontWeight: 'bold',
        color: '#333',
    },
    tournamentCode: {
        color: '#888',
        marginTop: 2,
    },
    statusChip: {
        height: 24,
    },
    divider: {
        marginVertical: 12,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    infoText: {
        fontSize: 12,
        color: '#666',
        marginLeft: 4,
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgb(212, 175, 55)',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#666',
        marginTop: 16,
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#999',
        marginTop: 8,
        textAlign: 'center',
        paddingHorizontal: 40,
    },
});
