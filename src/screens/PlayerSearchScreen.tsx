import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { Searchbar, Text, ActivityIndicator, List, Divider, Avatar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSearchPlayersQuery } from '../redux/slices/apiSlice';
import { useNavigation } from '@react-navigation/native';

export default function PlayerSearchScreen() {
    const [searchQuery, setSearchQuery] = useState('');
    const navigation = useNavigation<any>();

    const { data: results, isFetching, error } = useSearchPlayersQuery(searchQuery, {
        skip: searchQuery.length < 3
    });

    const renderItem = ({ item }: any) => (
        <TouchableOpacity
            onPress={() => navigation.navigate('PlayerDetail', { playerId: item.id })}
        >
            <List.Item
                title={item.name}
                description={item.country}
                left={props => <Avatar.Text {...props} size={48} label={item.name.substring(0, 2).toUpperCase()} />}
                right={props => <List.Icon {...props} icon="chevron-right" />}
            />
            <Divider />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text variant="headlineSmall" style={styles.title}>Find Players</Text>
                <Searchbar
                    placeholder="Search characters (e.g. Dhoni)"
                    onChangeText={setSearchQuery}
                    value={searchQuery}
                    style={styles.searchBar}
                />
            </View>

            {isFetching ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color="rgb(212, 175, 55)" />
                </View>
            ) : results?.data ? (
                <FlatList
                    data={results.data}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={
                        <View style={styles.center}>
                            <Text>No players found</Text>
                        </View>
                    }
                />
            ) : (
                <View style={styles.center}>
                    <Text style={styles.hint}>Type at least 3 characters to search</Text>
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        padding: 16,
        backgroundColor: '#fff',
        elevation: 2,
    },
    title: {
        fontWeight: 'bold',
        marginBottom: 12,
        color: 'rgb(212, 175, 55)',
    },
    searchBar: {
        borderRadius: 8,
    },
    list: {
        paddingBottom: 20,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    hint: {
        color: '#666',
        fontStyle: 'italic',
    },
});
