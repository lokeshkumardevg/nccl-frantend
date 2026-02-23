import React, { useEffect, useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
    selectPremiumModalVisible,
    setPremiumModalVisible,
    fetchUserProfile,
    selectIsAuthenticated,
    initializeAuth
} from '../redux/slices/userSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomAppBar from '../components/CustomAppBar';
import CustomDrawerContent from '../components/CustomDrawerContent';
import HomeScreen from '../screens/HomeScreen';
import CommunityHubScreen from '../screens/CommunityHubScreen';
import MyCricketScreen from '../screens/MyCricketScreen';
import StoreScreen from '../screens/StoreScreen';
import MatchDetailScreen from '../screens/MatchDetailScreen';
import ProScreen from '../screens/ProScreen';
import TestTwentyScreen from '../screens/TestTwentyScreen';
import AddTournamentScreen from '../screens/AddTournamentScreen';
import StartMatchScreen from '../screens/StartMatchScreen';
import GoLiveScreen from '../screens/GoLiveScreen';
import MyPerformanceScreen from '../screens/MyPerformanceScreen';
import PlayerLeaderboardScreen from '../screens/PlayerLeaderboardScreen';
import TeamLeaderboardScreen from '../screens/TeamLeaderboardScreen';
import AwardsScreen from '../screens/AwardsScreen';
import PremiumModal from '../components/PremiumModal';
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import PlayerSearchScreen from '../screens/PlayerSearchScreen';
import PlayerDetailScreen from '../screens/PlayerDetailScreen';
import TournamentsScreen from '../screens/TournamentsScreen';
import ScoringScreen from '../screens/ScoringScreen';
import NetworkListScreen from '../screens/NetworkListScreen';
import RegisterProfessionalScreen from '../screens/RegisterProfessionalScreen';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
    const { t } = useTranslation();
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                header: (props) => <CustomAppBar {...props} />,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName = 'circle';

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'MyCricket') {
                        iconName = 'cricket';
                    } else if (route.name === 'Community') {
                        iconName = focused ? 'account-group' : 'account-group-outline';
                    } else if (route.name === 'Store') {
                        iconName = focused ? 'cart' : 'cart-outline';
                    }

                    return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: 'rgb(212, 175, 55)', // Premium Teal
                tabBarInactiveTintColor: 'black',
                tabBarLabelStyle: { fontSize: 12, fontWeight: '500' },
                tabBarStyle: { height: 60, paddingBottom: 8, paddingTop: 8 },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} options={{ title: t('tabs.home') || 'Home' }} />
            <Tab.Screen name="MyCricket" component={MyCricketScreen} options={{ title: t('tabs.my_cricket') || 'My Cricket' }} />
            <Tab.Screen name="Community" component={CommunityHubScreen} options={{ title: t('tabs.community') || 'Community' }} />
            <Tab.Screen name="Store" component={StoreScreen} options={{ title: t('tabs.store') || 'Store' }} />
        </Tab.Navigator>
    );
}

function DrawerNavigator() {
    return (
        <Drawer.Navigator
            screenOptions={{ headerShown: false }}
            drawerContent={(props) => <CustomDrawerContent {...props} />}
        >
            <Drawer.Screen name="MainTabs" component={TabNavigator} />
        </Drawer.Navigator>
    );
}

export default function AppNavigator() {
    const dispatch = useDispatch();
    const premiumModalVisible = useSelector(selectPremiumModalVisible);
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const [showSplash, setShowSplash] = useState(true);

    useEffect(() => {
        dispatch(initializeAuth() as any);
    }, [dispatch, isAuthenticated]);

    return (
        <NavigationContainer>
            {showSplash ? (
                <SplashScreen onFinish={() => setShowSplash(false)} />
            ) : (
                <>
                    <Stack.Navigator screenOptions={{
                        header: (props) => <CustomAppBar {...props} />
                    }}>
                        {!isAuthenticated ? (
                            // Auth Stack
                            <Stack.Screen
                                name="Login"
                                component={LoginScreen}
                                options={{ headerShown: false }}
                            />
                        ) : (
                            // Main App Stack
                            <>
                                <Stack.Screen name="Root" component={DrawerNavigator} options={{ headerShown: false }} />
                                <Stack.Screen name="MatchDetail" component={MatchDetailScreen} />
                                <Stack.Screen name="ProScreen" component={ProScreen} options={{ title: 'PRO Subscription' }} />
                                <Stack.Screen name="TestTwentyScreen" component={TestTwentyScreen} options={{ title: 'Test Twenty®' }} />
                                <Stack.Screen name="AddTournamentScreen" component={AddTournamentScreen} options={{ title: 'Add Tournament' }} />
                                <Stack.Screen name="StartMatchScreen" component={StartMatchScreen} options={{ title: 'Start Match' }} />
                                <Stack.Screen name="GoLiveScreen" component={GoLiveScreen} options={{ title: 'Go Live' }} />
                                <Stack.Screen name="MyPerformanceScreen" component={MyPerformanceScreen} options={{ title: 'My Performance' }} />
                                <Stack.Screen name="PlayerLeaderboardScreen" component={PlayerLeaderboardScreen} options={{ title: 'Player Leaderboard' }} />
                                <Stack.Screen name="TeamLeaderboardScreen" component={TeamLeaderboardScreen} options={{ title: 'Team Leaderboard' }} />
                                <Stack.Screen name="AwardsScreen" component={AwardsScreen} options={{ title: 'CricHeroes Awards' }} />
                                <Stack.Screen name="Profile" component={ProfileScreen} />
                                <Stack.Screen name="EditProfile" component={EditProfileScreen} />
                                <Stack.Screen name="PlayerSearch" component={PlayerSearchScreen} options={{ title: 'Search Players' }} />
                                <Stack.Screen name="PlayerDetail" component={PlayerDetailScreen} options={{ title: 'Player Profile' }} />
                                <Stack.Screen name="Tournaments" component={TournamentsScreen} options={{ title: 'My Tournaments' }} />
                                <Stack.Screen name="Scoring" component={ScoringScreen} options={{ title: 'Scoring' }} />
                                <Stack.Screen name="NetworkList" component={NetworkListScreen} />
                                <Stack.Screen name="RegisterProfessional" component={RegisterProfessionalScreen} />
                            </>
                        )}
                    </Stack.Navigator>

                    {/* Global Premium Modal */}
                    <PremiumModal
                        visible={premiumModalVisible}
                        onDismiss={() => dispatch(setPremiumModalVisible(false))}
                    />
                </>
            )}
        </NavigationContainer>
    );
}
