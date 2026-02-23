import React, { useEffect, useState } from 'react';
import { StyleSheet, FlatList } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MatchCard from '../components/MatchCard';
import { getMatches } from '../api/client';
import { Match } from '../types';

export default function MatchesScreen() {
    const [matches, setMatches] = useState<Match[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getMatches().then(data => {
            setMatches(data);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <SafeAreaView style={styles.center}><ActivityIndicator /></SafeAreaView>;
    }

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={matches}
                keyExtractor={item => (item._id || item.id || '').toString()}
                renderItem={({ item }) => <MatchCard match={item} />}
                contentContainerStyle={styles.listContent}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    listContent: { paddingVertical: 16 },
});
