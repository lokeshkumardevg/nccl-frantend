import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, Alert } from 'react-native';
import { Text, Avatar, Button, Card, ProgressBar, Divider, IconButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { selectUserProfile, logoutUserThunk } from '../redux/slices/userSlice';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

const DetailItem = ({ label, value }: { label: string, value: string }) => (
    <View style={styles.detailItem}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value || '-'}</Text>
    </View>
);

const { width } = Dimensions.get('window');

const ProfileScreen = ({ navigation }: any) => {
    const { t, i18n } = useTranslation();
    const userProfile = useAppSelector(selectUserProfile);
    const dispatch = useAppDispatch();
    const [activeTab, setActiveTab] = useState('Equipment');

    const changeLanguage = React.useCallback((lng: string) => {
        i18n.changeLanguage(lng);
    }, [i18n]);

    const handleLanguagePress = React.useCallback(() => {
        Alert.alert(
            t('common.change_language') || 'Change Language',
            'Select your preferred language',
            [
                { text: 'English', onPress: () => changeLanguage('en') },
                { text: 'हिंदी (Hindi)', onPress: () => changeLanguage('hi') },
                { text: 'Cancel', style: 'cancel' }
            ]
        );
    }, [t, changeLanguage]);

    const handleLogout = React.useCallback(() => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Logout', onPress: () => dispatch(logoutUserThunk()) }
            ]
        );
    }, [dispatch]);

    React.useEffect(() => {
        navigation.setOptions({
            headerShown: true,
            title: t('profile.title') || 'Cricket profile',
            headerRight: () => (
                <IconButton icon="dots-vertical" iconColor="white" onPress={() => { }} />
            ),
        });
    }, [navigation, t]);

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Profile Info Card */}
                <View style={styles.profileInfoContainer}>
                    <View style={styles.profileHeaderRow}>
                        <View style={styles.avatarContainer}>
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }}
                                style={styles.profileImage}
                            />
                            <TouchableOpacity style={styles.editBadge} onPress={() => navigation.navigate('EditProfile')}>
                                <Text style={styles.editText}>Edit</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.nameSection}>
                            <View style={styles.nameRow}>
                                <Text style={styles.userName}>{userProfile?.name || 'User'}</Text>
                                <TouchableOpacity style={styles.goProBtn}>
                                    <Text style={styles.goProText}>Go PRO </Text>
                                    <MaterialCommunityIcons name="chevron-right" size={14} color="black" />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.locationRow}>
                                <MaterialCommunityIcons name="map-marker-outline" size={14} color="#666" />
                                <Text style={styles.locationText}>{userProfile?.location || 'Unknown Location'}</Text>
                            </View>
                            <View style={styles.sinceRow}>
                                <MaterialCommunityIcons name="calendar-range" size={14} color="#666" />
                                <Text style={styles.sinceText}>Since 14-Feb-2024</Text>
                            </View>
                        </View>
                    </View>

                    {/* Stats Row */}
                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <MaterialCommunityIcons name="qrcode-scan" size={24} color="rgb(212, 175, 55)" />
                            <Text style={styles.statLabel}>QR code</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>12.5K</Text>
                            <Text style={styles.statLabel}>Followers</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>48.2K</Text>
                            <Text style={styles.statLabel}>Profile views</Text>
                        </View>
                    </View>
                </View>

                {/* Tabs Section */}
                <View style={styles.tabsSection}>
                    <View style={styles.tabsContainer}>
                        {['Equipment', 'T-Shirt', 'Lowers'].map((tab) => (
                            <TouchableOpacity
                                key={tab}
                                onPress={() => setActiveTab(tab)}
                                style={[styles.tab, activeTab === tab && styles.activeTab]}
                            >
                                <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.equipmentScroll}>
                        <Card style={styles.productCard}>
                            <Card.Cover source={{ uri: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' }} style={styles.productImage} />
                            <View style={styles.productBadge}>
                                <Text style={styles.productBadgeText}>NEW</Text>
                            </View>
                        </Card>
                        <Card style={styles.productCard}>
                            <Card.Cover source={{ uri: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' }} style={styles.productImage} />
                        </Card>
                    </ScrollView>

                    <View style={styles.playingStyleSection}>
                        <Text style={styles.sectionLabel}>Select Playing Style</Text>
                        <View style={styles.styleButtonsRow}>
                            <TouchableOpacity style={styles.styleBtnActive}>
                                <Text style={styles.styleBtnTextActive}>Right Hand</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.styleBtn}>
                                <Text style={styles.styleBtnText}>Left Hand</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.infoCardsRow}>
                        <View style={styles.infoCard}>
                            <MaterialCommunityIcons name="truck-delivery-outline" size={20} color="rgb(212, 175, 55)" />
                            <Text style={styles.infoCardText}>Gets Shipped within 3 days.</Text>
                        </View>
                        <View style={styles.infoCard}>
                            <MaterialCommunityIcons name="package-variant-closed" size={20} color="#8D6E63" />
                            <Text style={styles.infoCardText}>7 days easy returns</Text>
                        </View>
                    </View>

                    <Button mode="contained" buttonColor="rgb(212, 175, 55)" style={styles.buyBtn}>
                        Buy now at ₹2999 (33% off)
                    </Button>
                </View>

                {/* PRO Membership Section */}
                <View style={styles.proSection}>
                    <Text style={styles.proTitle}>PRO Membership</Text>
                    <View style={styles.proPricingRow}>
                        <Text style={styles.proPrice}>₹399<Text style={styles.proDuration}>/year</Text></Text>
                        <Text style={styles.proOr}>OR</Text>
                        <Text style={styles.proPrice}>₹3,999<Text style={styles.proDuration}>/lifetime</Text></Text>
                    </View>
                    <Text style={styles.proDesc}>
                        Access unlimited CricInsights and additional benefits with PRO membership.
                    </Text>
                    <Button mode="contained" buttonColor="white" textColor="black" style={styles.becomeProBtn}>
                        Become A PRO
                    </Button>
                </View>

                {/* Profile Details Section */}
                <View style={styles.detailsSection}>
                    <View style={styles.sectionHeaderLine}>
                        <Text style={styles.detailsTitle}>Profile</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
                            <Text style={styles.editTextSmall}>Edit</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.detailsGrid}>
                        <View style={styles.gridRow}>
                            <DetailItem label="Mobile number" value={userProfile?.phone || ''} />
                            <DetailItem label="Gender" value={userProfile?.gender || '-'} />
                        </View>
                        <View style={styles.gridRow}>
                            <DetailItem label="Playing role" value={userProfile?.playing_role || '-'} />
                            <DetailItem label="Batting style" value={userProfile?.batting_style || '-'} />
                        </View>
                        <View style={styles.gridRow}>
                            <DetailItem label="Bowling style" value={userProfile?.bowling_style || '-'} />
                            <DetailItem label="Date of birth" value={userProfile?.dob || '-'} />
                        </View>
                        <DetailItem label="Email" value={userProfile?.email || '-'} />
                    </View>

                    <View style={styles.profileProgressContainer}>
                        <ProgressBar progress={(userProfile?.progress || 0) / 100} color="rgb(212, 175, 55)" style={styles.profileProgressBar} />
                        <Text style={styles.progressPercent}>{userProfile?.progress || 0}%</Text>
                    </View>
                    <TouchableOpacity style={styles.completeProfileBtn}>
                        <Text style={styles.completeProfileText}>Complete profile</Text>
                    </TouchableOpacity>
                </View>

                {/* Connections Section */}
                <View style={styles.connectionsSection}>
                    <Text style={styles.detailsTitle}>Connections</Text>
                    <View style={styles.avatarsRow}>
                        {[1, 2, 3, 4, 5].map(i => (
                            <Avatar.Image
                                key={i}
                                size={45}
                                source={{ uri: `https://randomuser.me/api/portraits/men/${i + 10}.jpg` }}
                                style={styles.connectionAvatar}
                            />
                        ))}
                    </View>
                    <Text style={styles.connectDesc}>
                        Connect with cricketers to challenge, motivate & inspire each other.
                    </Text>
                    <TouchableOpacity>
                        <Text style={styles.findCricketersText}>Find Cricketers</Text>
                    </TouchableOpacity>
                </View>

                {/* Additional Settings */}
                <View style={styles.settingsSection}>
                    <TouchableOpacity style={styles.settingItem}>
                        <Text style={styles.settingText}>Edit notification preferences</Text>
                        <MaterialCommunityIcons name="chevron-right" size={24} color="#ccc" />
                    </TouchableOpacity>
                    <Divider />
                    <TouchableOpacity style={styles.settingItem} onPress={handleLanguagePress}>
                        <Text style={styles.settingText}>{t('drawer.change_language') || 'Change language'}</Text>
                        <MaterialCommunityIcons name="chevron-right" size={24} color="#ccc" />
                    </TouchableOpacity>
                    <Divider />
                    <TouchableOpacity style={styles.settingItem}>
                        <Text style={styles.settingText}>Purchase history</Text>
                        <MaterialCommunityIcons name="chevron-right" size={24} color="#ccc" />
                    </TouchableOpacity>
                </View>

                {/* Bottom Buttons */}
                <View style={styles.bottomButtonsSection}>
                    <View style={styles.btnRow}>
                        <Button mode="outlined" style={styles.bottomBtn} textColor="#666" labelStyle={styles.bottomBtnLabel} onPress={handleLogout}>Logout</Button>
                        <Button mode="outlined" style={styles.bottomBtn} textColor="#666" labelStyle={styles.bottomBtnLabel}>Clear data</Button>
                    </View>
                    <TouchableOpacity>
                        <Text style={styles.deleteAccountText}>Delete Account</Text>
                    </TouchableOpacity>
                    <Text style={styles.versionText}>Version 13.3 (468)</Text>

                    <View style={styles.footerNote}>
                        <Text style={styles.footerNoteText}>
                            To keep your stats safe, add your <Text style={{ fontWeight: 'bold' }}>Email</Text> now.
                        </Text>
                    </View>
                </View>
            </ScrollView >
        </View >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    headerBg: {
        backgroundColor: 'rgb(212, 175, 55)', // Consistent teal
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
        paddingBottom: 8,
    },
    headerTitle: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        flex: 1,
        marginLeft: 8,
    },
    profileInfoContainer: {
        backgroundColor: 'white',
        padding: 16,
        marginBottom: 8,
    },
    profileHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarContainer: {
        position: 'relative',
    },
    profileImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        width: '100%',
        alignItems: 'center',
        paddingVertical: 2,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
    },
    editText: {
        color: 'white',
        fontSize: 10,
    },
    nameSection: {
        marginLeft: 16,
        flex: 1,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    userName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    goProBtn: {
        backgroundColor: 'rgb(212, 175, 55)', // Gold
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 4,
        borderWidth: 1.5,
        borderColor: 'rgb(192, 192, 192)', // Sterling Silver Border
    },
    goProText: {
        color: 'black',
        fontSize: 12,
        fontWeight: 'bold',
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    locationText: {
        color: '#666',
        fontSize: 12,
        marginLeft: 4,
    },
    sinceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    sinceText: {
        color: '#666',
        fontSize: 12,
        marginLeft: 4,
    },
    statsRow: {
        flexDirection: 'row',
        marginTop: 24,
        alignItems: 'center',
        justifyContent: 'space-around',
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statDivider: {
        width: 1,
        height: 30,
        backgroundColor: '#eee',
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'rgb(192, 192, 192)', // Sterling Silver for stats
    },
    statLabel: {
        fontSize: 12,
        color: '#999',
        marginTop: 4,
    },
    appCodeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FAFAFA', // Platinum Background
        padding: 12,
        borderRadius: 8,
        marginTop: 20,
        borderWidth: 1,
        borderColor: 'rgb(192, 192, 192)', // Sterling Silver
    },
    appCodeInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    appCodeTextCol: {
        marginLeft: 12,
    },
    appCodeLabel: {
        fontSize: 10,
        color: '#666',
        textTransform: 'uppercase',
    },
    appCodeValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        letterSpacing: 1,
    },
    copyBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 4,
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: 'rgb(212, 175, 55)',
    },
    copyBtnText: {
        color: 'rgb(212, 175, 55)',
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 4,
    },
    tabsSection: {
        backgroundColor: 'white',
        paddingVertical: 16,
        marginBottom: 8,
    },
    tabsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    tab: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 10,
        backgroundColor: '#F5F5F5',
    },
    activeTab: {
        backgroundColor: 'rgb(212, 175, 55)',
    },
    tabText: {
        fontSize: 14,
        color: '#666',
    },
    activeTabText: {
        color: 'white',
        fontWeight: 'bold',
    },
    equipmentScroll: {
        paddingLeft: 16,
        marginVertical: 12,
    },
    productCard: {
        width: width * 0.45,
        marginRight: 12,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#f9f9f9',
    },
    productBadge: {
        position: 'absolute',
        top: 8,
        left: 8,
        backgroundColor: 'rgb(212, 175, 55)',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    productBadgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
    productImage: {
        height: 250,
    },
    playingStyleSection: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    sectionLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    styleButtonsRow: {
        flexDirection: 'row',
    },
    styleBtn: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#eee',
        marginRight: 10,
        backgroundColor: '#F9F9F9',
    },
    styleBtnActive: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 8,
        backgroundColor: 'white',
        elevation: 2,
        marginRight: 10,
    },
    styleBtnText: {
        color: '#666',
    },
    styleBtnTextActive: {
        color: '#333',
        fontWeight: 'bold',
    },
    infoCardsRow: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    infoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#eee',
        width: '48%',
    },
    infoCardText: {
        fontSize: 10,
        color: '#666',
        marginLeft: 8,
        flex: 1,
    },
    buyBtn: {
        marginHorizontal: 16,
        borderRadius: 8,
        height: 48,
        justifyContent: 'center',
    },
    proSection: {
        backgroundColor: 'rgb(212, 175, 55)',
        padding: 24,
        alignItems: 'center',
        marginBottom: 8,
    },
    proTitle: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    proPricingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    proPrice: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
    },
    proDuration: {
        fontSize: 12,
        fontWeight: 'normal',
    },
    proOr: {
        color: 'white',
        marginHorizontal: 16,
        fontSize: 12,
    },
    proDesc: {
        color: 'white',
        textAlign: 'center',
        fontSize: 12,
        lineHeight: 18,
        marginBottom: 20,
        paddingHorizontal: 20,
    },
    becomeProBtn: {
        width: '100%',
        borderRadius: 4,
    },
    detailsSection: {
        backgroundColor: 'white',
        padding: 16,
        marginBottom: 8,
    },
    sectionHeaderLine: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    detailsTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    editTextSmall: {
        color: 'rgb(255, 215, 0)', // Vibrant Gold
        fontWeight: 'bold',
    },
    detailsGrid: {
        marginBottom: 16,
    },
    gridRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    detailItem: {
        width: '48%',
    },
    detailLabel: {
        fontSize: 12,
        color: '#999',
        marginBottom: 4,
    },
    detailValue: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
    },
    profileProgressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    profileProgressBar: {
        flex: 1,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#eee',
    },
    progressPercent: {
        marginLeft: 8,
        fontSize: 10,
        color: '#999',
    },
    completeProfileBtn: {
        alignItems: 'center',
        marginTop: 12,
    },
    completeProfileText: {
        color: 'rgb(212, 175, 55)',
        fontWeight: 'bold',
    },
    connectionsSection: {
        backgroundColor: 'white',
        padding: 16,
        marginBottom: 8,
        alignItems: 'center',
    },
    avatarsRow: {
        flexDirection: 'row',
        marginVertical: 20,
    },
    connectionAvatar: {
        marginHorizontal: -5,
        borderWidth: 2,
        borderColor: 'white',
    },
    connectDesc: {
        textAlign: 'center',
        fontSize: 12,
        color: '#666',
        lineHeight: 18,
        paddingHorizontal: 40,
        marginBottom: 12,
    },
    findCricketersText: {
        color: 'rgb(212, 175, 55)',
        fontWeight: 'bold',
        fontSize: 14,
    },
    settingsSection: {
        backgroundColor: 'white',
        marginBottom: 8,
    },
    settingItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
    },
    settingText: {
        fontSize: 14,
        color: '#333',
    },
    bottomButtonsSection: {
        backgroundColor: 'white',
        padding: 16,
        alignItems: 'center',
    },
    btnRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 16,
    },
    bottomBtn: {
        width: '48%',
        borderRadius: 4,
        borderColor: '#999',
    },
    bottomBtnLabel: {
        fontSize: 12,
    },
    deleteAccountText: {
        color: '#999',
        fontSize: 12,
        marginBottom: 12,
    },
    versionText: {
        color: '#eee',
        fontSize: 12,
        marginBottom: 20,
    },
    footerNote: {
        backgroundColor: '#F0FAFA',
        padding: 16,
        width: width,
        alignItems: 'center',
    },
    footerNoteText: {
        fontSize: 12,
        color: '#006060',
    },
});

export default ProfileScreen;
