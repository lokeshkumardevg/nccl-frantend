import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { View, StyleSheet } from 'react-native';
import FeedScreen from './FeedScreen';
import LookingScreen from './LookingScreen';
import CommunityScreen from './CommunityScreen';

const Tab = createMaterialTopTabNavigator();

const CommunityHubScreen = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: 'rgb(212, 175, 55)',
                tabBarInactiveTintColor: '#666',
                tabBarLabelStyle: { fontSize: 13, fontWeight: 'bold', textTransform: 'none' },
                tabBarIndicatorStyle: { backgroundColor: 'rgb(212, 175, 55)', height: 3 },
                tabBarStyle: { backgroundColor: 'white', elevation: 2, shadowOpacity: 0.1 },
            }}
        >
            <Tab.Screen name="Feed" component={FeedScreen} options={{ tabBarLabel: 'Feed' }} />
            <Tab.Screen name="LookingFor" component={LookingScreen} options={{ tabBarLabel: 'Looking For' }} />
            <Tab.Screen name="Network" component={CommunityScreen} options={{ tabBarLabel: 'Network' }} />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
});

export default CommunityHubScreen;
