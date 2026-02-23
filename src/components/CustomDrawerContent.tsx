import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { Avatar, Text, ProgressBar, List, Divider } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppSelector } from '../redux/hooks';
import { selectUserProfile } from '../redux/slices/userSlice';
import { useTranslation } from 'react-i18next';

const CustomDrawerContent = (props: any) => {
    const { t } = useTranslation();
    const userProfile = useAppSelector(selectUserProfile);
    const [isMoreExpanded, setIsMoreExpanded] = useState(false);

    const MenuItem = ({ label, icon, onPress, tag, tagColor }: any) => (
        <DrawerItem
            label={() => (
                <View style={styles.menuLabelContainer}>
                    <Text style={styles.menuLabel}>{label}</Text>
                    {tag && (
                        <View style={[styles.tag, { backgroundColor: tagColor || 'rgb(212, 175, 55)' }]}>
                            <Text style={styles.tagText}>{tag}</Text>
                        </View>
                    )}
                </View>
            )}
            icon={({ color, size }) => (
                <MaterialCommunityIcons name={icon} size={22} color="#666" />
            )}
            onPress={onPress}
            style={styles.menuItem}
        />
    );

    return (
        <DrawerContentScrollView {...props} style={styles.container} showsVerticalScrollIndicator={false}>
            {/* User Profile Header */}
            <TouchableOpacity
                style={styles.profileSection}
                onPress={() => props.navigation.navigate('Profile')}
            >
                <View style={styles.profileTopRow}>
                    <Avatar.Image
                        size={60}
                        source={{ uri: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }}
                        style={styles.avatar}
                    />
                    <View style={styles.profileTextContainer}>
                        <View style={styles.nameRow}>
                            <Text variant="titleMedium" style={styles.userName}>
                                {userProfile?.name || 'User'}
                            </Text>
                            <MaterialCommunityIcons name="chevron-right-circle-outline" size={20} color="white" />
                        </View>
                        <Text variant="bodySmall" style={styles.userPhone}>
                            {userProfile?.phone || 'No phone'}
                        </Text>
                        <View style={styles.freeUserBadge}>
                            <Text style={styles.freeUserText}>Free User</Text>
                        </View>
                    </View>
                </View>

                {/* Progress Bar */}
                <View style={styles.progressContainer}>
                    <ProgressBar
                        progress={0.5}
                        color="rgb(212, 175, 55)"
                        style={styles.progressBar}
                    />
                    <Text variant="bodySmall" style={styles.progressText}>
                        50%
                    </Text>
                </View>
            </TouchableOpacity>

            {/* Drawer Menu Items */}
            <View style={styles.menuSection}>
                <MenuItem
                    label={t('drawer.pro') || "PRO at ₹199 (No ...)"}
                    icon="chart-bar"
                    tag="PRO"
                    tagColor="rgb(212, 175, 55)"
                    onPress={() => props.navigation.navigate('ProScreen')}
                />
                <MenuItem
                    label="Test Twenty® (Code: C...)"
                    icon="trophy-variant-outline"
                    onPress={() => props.navigation.navigate('TestTwentyScreen')}
                />
                <MenuItem
                    label="My Tournaments"
                    icon="trophy-outline"
                    onPress={() => props.navigation.navigate('Tournaments')}
                />
                <MenuItem
                    label="Add a Tournament"
                    icon="plus-circle-outline"
                    tag="Free"
                    tagColor="#666"
                    onPress={() => props.navigation.navigate('AddTournamentScreen')}
                />
                <MenuItem
                    label="Start A Match"
                    icon="play-circle-outline"
                    tag="Free"
                    tagColor="#666"
                    onPress={() => props.navigation.navigate('StartMatchScreen')}
                />
                <MenuItem
                    label="Go Live"
                    icon="video-outline"
                    onPress={() => props.navigation.navigate('GoLiveScreen')}
                />

                <Divider style={styles.menuDivider} />

                <MenuItem
                    label={t('drawer.my_cricket') || "My Cricket"}
                    icon="cricket"
                    onPress={() => props.navigation.navigate('MainTabs', { screen: 'MyCricket' })}
                />
                <MenuItem
                    label="My Performance"
                    icon="chart-line"
                    onPress={() => props.navigation.navigate('MyPerformanceScreen')}
                />
                <MenuItem
                    label={t('drawer.store') || "CricHeroes Store"}
                    icon="shopping-outline"
                    onPress={() => props.navigation.navigate('MainTabs', { screen: 'Store' })}
                />
                <MenuItem
                    label="Player Leaderboard"
                    icon="podium"
                    onPress={() => props.navigation.navigate('PlayerLeaderboardScreen')}
                />
                <MenuItem
                    label="Team Leaderboard"
                    icon="podium-gold"
                    onPress={() => props.navigation.navigate('TeamLeaderboardScreen')}
                />
                <MenuItem
                    label="CricHeroes Awards"
                    icon="medal-outline"
                    onPress={() => props.navigation.navigate('AwardsScreen')}
                />

                <MenuItem label="Associations" icon="google-circles-extended" onPress={() => { }} />
                <MenuItem label="Clubs" icon="shield-outline" onPress={() => { }} />
                <MenuItem label="Contact" icon="phone-outline" onPress={() => { }} />
                <MenuItem label="Share the app" icon="share-variant-outline" onPress={() => { }} />
                <MenuItem label="Rate us" icon="star-outline" onPress={() => { }} />
                <MenuItem
                    label="App code"
                    icon="shield-key-outline"
                    onPress={() => {
                        import('react-native').then(({ Alert }) => {
                            Alert.alert(
                                'Web Login Code',
                                `Your unique app code is: ${userProfile?.app_code || 'NC-XXXXX'}\n\nUse this to login on our website.`,
                                [{ text: 'OK' }]
                            );
                        });
                    }}
                />

                {/* More Section */}
                <List.Accordion
                    title={t('drawer.more') || "More"}
                    left={props => <MaterialCommunityIcons {...props} name="file-document-outline" size={22} color="#666" style={{ marginLeft: 18 }} />}
                    expanded={isMoreExpanded}
                    onPress={() => setIsMoreExpanded(!isMoreExpanded)}
                    titleStyle={styles.moreTitle}
                    style={styles.moreAccordion}
                >
                    <MenuItem label="What's New" icon="information-outline" onPress={() => { }} />
                    <MenuItem label="Change Language" icon="translate" onPress={() => { }} />
                    <MenuItem label="Instagram" icon="instagram" onPress={() => { }} />
                    <MenuItem label="YouTube" icon="youtube" onPress={() => { }} />
                    <MenuItem label="Facebook" icon="facebook" onPress={() => { }} />
                    <MenuItem label="X" icon="twitter" onPress={() => { }} />
                    <MenuItem label="About Us" icon="account-circle-outline" onPress={() => { }} />
                    <MenuItem label="Blog" icon="fountain-pen-tip" onPress={() => { }} />
                    <MenuItem label="Help / FAQs" icon="help-circle-outline" onPress={() => { }} />
                    <MenuItem label="Privacy Policy" icon="file-lock-outline" onPress={() => { }} />
                    <MenuItem label="Terms of Service" icon="file-certificate-outline" onPress={() => { }} />
                    <MenuItem label="Paid Service Terms" icon="card-account-details-outline" onPress={() => { }} />
                </List.Accordion>
            </View>
        </DrawerContentScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    profileSection: {
        padding: 20,
        backgroundColor: '#333',
        paddingTop: 40,
    },
    profileTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        backgroundColor: 'white',
    },
    profileTextContainer: {
        marginLeft: 15,
        flex: 1,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    userName: {
        fontWeight: 'bold',
        color: 'white',
        fontSize: 18,
    },
    userPhone: {
        color: '#ccc',
        marginTop: 2,
    },
    freeUserBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 2,
        borderRadius: 10,
        marginTop: 5,
    },
    freeUserText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 15,
    },
    progressBar: {
        flex: 1,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#555',
    },
    progressText: {
        marginLeft: 10,
        fontWeight: 'bold',
        color: '#ccc',
        fontSize: 10,
    },
    menuSection: {
        paddingTop: 10,
    },
    menuItem: {
        marginVertical: -4,
    },
    menuLabelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
    },
    menuLabel: {
        fontSize: 14,
        color: '#333',
    },
    tag: {
        paddingHorizontal: 8,
        paddingVertical: 1,
        borderRadius: 10,
        marginLeft: 8,
    },
    tagText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    menuDivider: {
        marginVertical: 10,
        backgroundColor: '#f0f0f0',
    },
    moreAccordion: {
        backgroundColor: 'transparent',
        paddingLeft: 0,
    },
    moreTitle: {
        fontSize: 14,
        color: '#333',
        marginLeft: -10,
    },
});

export default CustomDrawerContent;
