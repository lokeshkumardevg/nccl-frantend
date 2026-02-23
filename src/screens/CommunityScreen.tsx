import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { Text } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { CommunityItem } from '../types';
import { useNavigation } from '@react-navigation/native';

const screenWidth = Dimensions.get('window').width;
const itemWidth = (screenWidth - 48) / 3; // 16px padding on sides, 8px gap

const CommunityScreen = () => {
    const navigation = useNavigation<any>();
    const items: (CommunityItem & { route?: string })[] = [
        { id: '0', title: 'Players', icon: 'account-search', route: 'PlayerSearch' },
        { id: '1', title: 'Teams', icon: 'account-group' },
        { id: '2', title: 'Academies', icon: 'school-outline' },
        { id: '3', title: 'Organisers', icon: 'account-tie-outline' },
        { id: '4', title: 'Grounds', icon: 'soccer-field' },
        { id: '5', title: 'Umpires', icon: 'gavel' },
        { id: '6', title: 'Commentators', icon: 'microphone-outline' },
        { id: '7', title: 'Scorers', icon: 'notebook-outline' },
        { id: '8', title: 'Streamers', icon: 'video-outline' },
        { id: '9', title: 'Shops', icon: 'cart-outline' },
        { id: '10', title: 'Physio & Fitness', icon: 'medical-bag' },
        { id: '11', title: 'Personal Coaching', icon: 'account-voice' },
        { id: '12', title: 'Box Cricket & Nets', icon: 'grid' },
        { id: '13', title: 'Associations', icon: 'bank-outline' },
    ];

    const renderItem = ({ item }: { item: any }) => (
        <TouchableOpacity
            style={styles.gridItem}
            onPress={() => {
                if (item.route) {
                    navigation.navigate(item.route);
                } else {
                    navigation.navigate('NetworkList', { category: item.title });
                }
            }}
        >
            <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={item.icon} size={32} color="rgb(212, 175, 55)" />
            </View>
            <Text variant="bodySmall" style={styles.itemText}>{item.title}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <Text variant="titleMedium" style={styles.headerTitle}>Explore Community</Text>
            </View>
            <FlatList
                data={items}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                numColumns={3}
                contentContainerStyle={styles.listContent}
                columnWrapperStyle={styles.columnWrapper}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'white' },
    headerContainer: {
        padding: 16,
        paddingBottom: 8,
    },
    headerTitle: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    listContent: {
        padding: 16,
    },
    columnWrapper: {
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    gridItem: {
        width: itemWidth,
        alignItems: 'center',
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30, // Circle
        backgroundColor: '#E0F2F1', // Light teal bg
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    itemText: {
        textAlign: 'center',
        color: '#333',
        fontSize: 12,
    },
});

export default CommunityScreen;
