import React, { useEffect, useState } from 'react';
import { StyleSheet, FlatList } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import NewsCard from '../components/NewsCard';
import { getNews } from '../api/client';

export default function NewsScreen() {
    const [news, setNews] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getNews().then(data => {
            setNews(data);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <SafeAreaView style={styles.center}><ActivityIndicator /></SafeAreaView>;
    }

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={news}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => <NewsCard news={item} />}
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
