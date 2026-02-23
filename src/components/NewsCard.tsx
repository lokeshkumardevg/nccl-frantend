import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { NewsItem } from '../types';

export default function NewsCard({ news }: { news: NewsItem }) {
    return (
        <Card style={styles.card}>
            <Card.Cover source={{ uri: news.image_url }} />
            <Card.Content style={styles.content}>
                <Text variant="titleMedium" numberOfLines={2}>{news.title}</Text>
                <Text variant="bodySmall" style={styles.time}>{new Date(news.published_at).toDateString()}</Text>
            </Card.Content>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {
        marginBottom: 16,
        marginHorizontal: 16,
    },
    content: {
        marginTop: 8,
    },
    time: {
        color: 'gray',
        marginTop: 4,
    },
});
