import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, Alert, ActivityIndicator } from 'react-native';
import { Text, Button, Card, Divider, IconButton } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useDispatch, useSelector } from 'react-redux';
import { selectIsPremium, selectUserProfile, setPremiumStatus } from '../redux/slices/userSlice';
import apiClient from '../api/client';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const ProScreen = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const isPremium = useSelector(selectIsPremium);
    const userProfile = useSelector(selectUserProfile);

    const [plans, setPlans] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
    const [subscribing, setSubscribing] = useState(false);

    useEffect(() => {
        fetchPlans();
    }, []);

    const fetchPlans = async () => {
        try {
            const response = await apiClient.get('/premium/plans');
            if (response.data && response.data.length > 0) {
                setPlans(response.data);
                // Default to yearly or last plan (usually lifetime in my seed)
                const yearly = response.data.find((p: any) => p.name.toLowerCase().includes('year'));
                setSelectedPlan(yearly ? (yearly._id || yearly.id) : (response.data[0]._id || response.data[0].id));
            }
        } catch (error) {
            console.error('Error fetching plans:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubscribe = async () => {
        const userId = userProfile?._id || userProfile?.id;
        if (!selectedPlan || !userId) {
            Alert.alert('Login Required', 'Please login to upgrade to PRO.');
            return;
        }

        setSubscribing(true);
        try {
            const response = await apiClient.post('/premium/subscribe', {
                user_id: userId,
                plan_id: selectedPlan,
                payment_id: `MOCK_PAY_${Date.now()}`
            });

            dispatch(setPremiumStatus({
                is_premium: true,
                premium_expiry: response.data.end_date
            }));

            Alert.alert('Congratulations! 🎉', 'You are now a PRO member.');
        } catch (error: any) {
            console.error('Subscription error:', error);
            Alert.alert('Error', 'Failed to process subscription. Please try again.');
        } finally {
            setSubscribing(false);
        }
    };

    const features = [
        { icon: 'google-analytics', name: 'CricInsights', color: '#FF9800' },
        { icon: 'chart-areaspline', name: 'Your Stats', color: '#4CAF50' },
        { icon: 'format-list-numbered', name: 'Points Table', color: '#2196F3' },
        { icon: 'trophy-outline', name: 'Leaderboard', color: '#FFD700' },
        { icon: 'block-helper', name: 'No Full Screen Ads', color: '#F44336' },
        { icon: 'shopping-outline', name: 'Store Discount', color: '#9C27B0' },
    ];

    const reviews = [
        {
            name: 'Shobhit Sinha',
            location: 'Greater Noida',
            since: 'PRO since 2018',
            quote: 'Loving this app, way to go! My game plan has certainly improved after using the insights from CricHeroes.',
            avatar: 'https://i.pravatar.cc/150?u=shobhit'
        },
        {
            name: 'Rahul Kumar',
            location: 'Noida',
            since: 'PRO since 2020',
            quote: 'Best app for local cricketers. The stats are professional level.',
            avatar: 'https://i.pravatar.cc/150?u=rahul'
        }
    ];

    if (loading) {
        return (
            <View style={[styles.container, styles.center]}>
                <ActivityIndicator size="large" color="rgb(212, 175, 55)" />
            </View>
        );
    }

    const activePlan = plans.find(p => (p._id || p.id) === selectedPlan);

    return (
        <View style={styles.mainWrapper}>
            <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
                {/* Header (Removed redundant inline header per user request) */}

                {/* Privileges Badge */}
                <View style={styles.badgeContainer}>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>PRO Privileges</Text>
                    </View>
                </View>

                {/* Features & Visuals */}
                <View style={styles.featuresSection}>
                    <View style={styles.phoneMockupContainer}>
                        {/* Simulated Phone UI */}
                        <View style={styles.phoneFrame}>
                            <View style={styles.phoneInner}>
                                <View style={styles.phoneHeader}>
                                    <Text style={styles.phoneHeaderText}>LEADERBOARD</Text>
                                </View>
                                {[1, 2, 3, 4, 5].map(i => (
                                    <View key={i} style={styles.mockPlayerRow}>
                                        <View style={styles.mockAvatar} />
                                        <View style={styles.mockNameBar} />
                                        <Text style={styles.mockRank}>{i}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    </View>

                    <View style={styles.featuresList}>
                        {features.map((f, i) => (
                            <View key={i} style={styles.featureItem}>
                                <View style={[styles.featureIconContainer, { backgroundColor: '#1E1E1E' }]}>
                                    <MaterialCommunityIcons name={f.icon} size={20} color={f.color} />
                                </View>
                                <Text style={styles.featureName}>{f.name}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Plans Row */}
                {!isPremium && (
                    <View style={styles.plansSection}>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.plansContainer}>
                            {plans.map((plan) => {
                                const planId = plan._id || plan.id;
                                const isSelected = selectedPlan === planId;
                                const planNameLower = plan.name.toLowerCase();

                                let subtitle = 'Infinity';
                                if (planNameLower.includes('month')) subtitle = 'Ninety';
                                if (planNameLower.includes('year')) subtitle = 'Annum';

                                const monthlyPrice = Math.round(plan.price / (plan.duration_days / 30));

                                return (
                                    <TouchableOpacity
                                        key={planId}
                                        activeOpacity={0.9}
                                        onPress={() => setSelectedPlan(planId)}
                                        style={[styles.planCard, isSelected && styles.selectedPlanCard]}
                                    >
                                        {planNameLower.includes('year') && (
                                            <View style={styles.popularTag}>
                                                <Text style={styles.popularTagText}>Popular</Text>
                                            </View>
                                        )}
                                        {isSelected && (
                                            <View style={styles.checkBadge}>
                                                <MaterialCommunityIcons name="check" size={12} color="white" />
                                            </View>
                                        )}
                                        <Text style={[styles.planNameLabel, isSelected && styles.selectedTextColor]}>{plan.name}</Text>
                                        <Text style={styles.planSubLabel}>{subtitle}</Text>
                                        <Text style={[styles.planPriceLabel, isSelected && styles.selectedTextColor]}>₹{plan.price}</Text>
                                        {plan.duration_days < 36500 ? (
                                            <Text style={styles.planMonthlyLabel}>₹{monthlyPrice} per mo...</Text>
                                        ) : (
                                            <Text style={styles.planMonthlyLabel}>Free PRO T-shirt</Text>
                                        )}
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                        <Text style={styles.termsText}>
                            By continuing, you accept all <Text style={styles.linkText}>terms & conditions</Text> and <Text style={styles.linkText}>privacy policy</Text>.
                        </Text>
                    </View>
                )}

                {/* Social Proof restored */}
                <View style={styles.socialProofBar}>
                    <Text style={styles.socialProofText}>
                        <Text style={styles.boldWhite}>3.50 lakhs+</Text> cricketers have become PRO so far
                    </Text>
                </View>

                {/* Reviews restored */}
                <View style={styles.reviewsSection}>
                    <Text style={styles.sectionTitle}>PRO Reviews</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} pagingEnabled snapToAlignment="center">
                        {reviews.map((rev, i) => (
                            <View key={i} style={styles.reviewCard}>
                                <View style={styles.reviewLayout}>
                                    <MaterialCommunityIcons name="format-quote-open" size={32} color="#444" style={styles.quoteIconTop} />
                                    <View style={styles.reviewInfo}>
                                        <Image source={{ uri: rev.avatar }} style={styles.revAvatar} />
                                        <Text style={styles.revName}>{rev.name}</Text>
                                        <Text style={styles.revLoc}>{rev.location}</Text>
                                        <Text style={styles.revSince}>{rev.since}</Text>
                                        <Text style={styles.revQuote}>{rev.quote}</Text>
                                    </View>
                                    <MaterialCommunityIcons name="format-quote-close" size={32} color="#444" style={styles.quoteIconBottom} />
                                </View>
                            </View>
                        ))}
                    </ScrollView>
                </View>

                {/* Stories restored */}
                <View style={styles.storiesSection}>
                    <Text style={styles.sectionTitle}>PRO Stories</Text>
                    <Card style={styles.storyCard}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=500' }}
                            style={styles.storyImage}
                        />
                        <View style={styles.playOverlay}>
                            <MaterialCommunityIcons name="play-circle-outline" size={48} color="white" />
                        </View>
                        <View style={styles.storyContent}>
                            <Text style={styles.storyHeading}>Ek catch ki wajah se puri match gayi?</Text>
                            <Text style={styles.storySub}>Has this happened to you? One dropped catch and entire match is lost!...</Text>
                        </View>
                    </Card>
                </View>


                {/* Extra spacer for bottom button */}
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Sticky Bottom Button */}
            {!isPremium && activePlan && (
                <View style={styles.bottomBar}>
                    <Button
                        mode="contained"
                        buttonColor="rgb(212, 175, 55)"
                        onPress={handleSubscribe}
                        loading={subscribing}
                        disabled={subscribing}
                        style={styles.buyButton}
                        contentStyle={{ height: 50 }}
                    >
                        <Text style={styles.buyButtonText}>
                            Be PRO For {activePlan.name}
                        </Text>
                    </Button>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    mainWrapper: {
        flex: 1,
        backgroundColor: '#0A0A0A',
    },
    container: {
        flex: 1,
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
    },
    headerTitle: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    badgeContainer: {
        alignItems: 'center',
        marginVertical: 10,
    },
    badge: {
        backgroundColor: '#1E3A3A',
        paddingHorizontal: 16,
        paddingVertical: 4,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgb(212, 175, 55)',
    },
    badgeText: {
        color: '#00D1D1',
        fontWeight: 'bold',
        fontSize: 12,
    },
    featuresSection: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        marginTop: 20,
        alignItems: 'center',
    },
    phoneMockupContainer: {
        width: '50%',
        alignItems: 'center',
    },
    phoneFrame: {
        width: 140,
        height: 280,
        backgroundColor: '#222',
        borderRadius: 20,
        borderWidth: 4,
        borderColor: '#333',
        padding: 6,
    },
    phoneInner: {
        flex: 1,
        backgroundColor: '#111',
        borderRadius: 12,
        overflow: 'hidden',
    },
    phoneHeader: {
        backgroundColor: '#D32F2F',
        padding: 6,
        alignItems: 'center',
    },
    phoneHeaderText: {
        color: 'white',
        fontSize: 8,
        fontWeight: 'bold',
    },
    mockPlayerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    mockAvatar: {
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: '#444',
    },
    mockNameBar: {
        height: 6,
        backgroundColor: '#333',
        flex: 1,
        marginLeft: 8,
        borderRadius: 3,
    },
    mockRank: {
        color: '#666',
        fontSize: 8,
        marginLeft: 4,
    },
    featuresList: {
        width: '50%',
        paddingLeft: 10,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    featureIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    featureName: {
        color: '#EEE',
        fontSize: 13,
        fontWeight: '500',
    },
    plansSection: {
        marginTop: 30,
    },
    plansContainer: {
        paddingHorizontal: 15,
        paddingBottom: 15,
    },
    planCard: {
        width: (width - 60) / 3,
        backgroundColor: '#222',
        borderRadius: 10,
        padding: 12,
        marginHorizontal: 5,
        position: 'relative',
        height: 120,
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#333',
    },
    selectedPlanCard: {
        backgroundColor: 'rgb(212, 175, 55)',
        borderColor: '#00D1D1',
    },
    popularTag: {
        position: 'absolute',
        top: -10,
        alignSelf: 'center',
        backgroundColor: '#F44336',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        zIndex: 10,
    },
    popularTagText: {
        color: 'white',
        fontSize: 9,
        fontWeight: 'bold',
    },
    checkBadge: {
        position: 'absolute',
        top: 6,
        right: 6,
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: '#00D1D1',
        justifyContent: 'center',
        alignItems: 'center',
    },
    planNameLabel: {
        color: '#BBB',
        fontSize: 12,
        fontWeight: 'bold',
    },
    planSubLabel: {
        color: '#666',
        fontSize: 10,
        marginBottom: 8,
    },
    planPriceLabel: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    planMonthlyLabel: {
        color: '#888',
        fontSize: 9,
        marginTop: 4,
    },
    selectedTextColor: {
        color: 'white',
    },
    termsText: {
        color: '#666',
        fontSize: 10,
        textAlign: 'center',
        marginTop: 15,
        paddingHorizontal: 40,
    },
    linkText: {
        color: 'rgb(212, 175, 55)',
        textDecorationLine: 'underline',
    },
    socialProofBar: {
        backgroundColor: '#111',
        paddingVertical: 12,
        marginTop: 20,
        alignItems: 'center',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#222',
    },
    socialProofText: {
        color: '#999',
        fontSize: 12,
    },
    boldWhite: {
        color: 'white',
        fontWeight: 'bold',
    },
    reviewsSection: {
        marginTop: 25,
    },
    sectionTitle: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 15,
    },
    reviewCard: {
        width: width * 0.85,
        backgroundColor: '#161616',
        marginHorizontal: width * 0.075,
        borderRadius: 15,
        padding: 20,
        borderWidth: 1,
        borderColor: '#222',
    },
    reviewLayout: {
        alignItems: 'center',
        position: 'relative',
    },
    reviewInfo: {
        alignItems: 'center',
        paddingHorizontal: 10,
    },
    revAvatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 3,
        borderColor: 'rgb(212, 175, 55)',
        marginBottom: 10,
    },
    revName: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    revLoc: {
        color: '#888',
        fontSize: 12,
    },
    revSince: {
        color: '#00D1D1',
        fontSize: 11,
        marginTop: 4,
        marginBottom: 10,
    },
    revQuote: {
        color: '#CCC',
        fontSize: 13,
        fontStyle: 'italic',
        textAlign: 'center',
        lineHeight: 20,
    },
    quoteIconTop: {
        alignSelf: 'flex-start',
        opacity: 0.5,
    },
    quoteIconBottom: {
        alignSelf: 'flex-end',
        opacity: 0.5,
    },
    storiesSection: {
        marginTop: 30,
        paddingHorizontal: 20,
    },
    storyCard: {
        backgroundColor: '#1a1a1a',
        borderRadius: 15,
        overflow: 'hidden',
    },
    storyImage: {
        width: '100%',
        height: 200,
    },
    playOverlay: {
        position: 'absolute',
        top: 76,
        left: '50%',
        marginLeft: -24,
    },
    storyContent: {
        padding: 15,
        backgroundColor: 'white',
    },
    storyHeading: {
        color: '#333',
        fontSize: 15,
        fontWeight: 'bold',
    },
    storySub: {
        color: '#666',
        fontSize: 13,
        marginTop: 4,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: '#0A0A0A',
        padding: 15,
        borderTopWidth: 1,
        borderTopColor: '#222',
    },
    buyButton: {
        borderRadius: 8,
    },
    buyButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
    },
});

export default ProScreen;
