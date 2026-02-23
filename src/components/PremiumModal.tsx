import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Modal, Portal, Text, Button, Card, IconButton } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useDispatch, useSelector } from 'react-redux';
import apiClient from '../api/client';
import { selectUserProfile, setPremiumStatus } from '../redux/slices/userSlice';

interface PremiumPlan {
    _id?: string;
    id?: string;
    name: string;
    price: number;
    duration_days: number;
    features: string[];
}

interface PremiumModalProps {
    visible: boolean;
    onDismiss: () => void;
}

const PremiumModal: React.FC<PremiumModalProps> = ({ visible, onDismiss }) => {
    const dispatch = useDispatch();
    const userProfile = useSelector(selectUserProfile);
    const [plans, setPlans] = useState<PremiumPlan[]>([]);
    const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [fetchingPlans, setFetchingPlans] = useState(false);

    // Fetch plans from API when modal opens
    useEffect(() => {
        if (visible) {
            fetchPlans();
        }
    }, [visible]);

    const fetchPlans = async () => {
        setFetchingPlans(true);
        try {
            console.log('Fetching plans...');
            const response = await apiClient.get('/premium/plans');
            console.log('Plans response:', response.data);
            if (response.data && response.data.length > 0) {
                setPlans(response.data);
                // Auto-select first plan if none selected
                if (!selectedPlan) {
                    setSelectedPlan((response.data[0]._id || response.data[0].id) as string);
                }
            } else {
                console.log('No plans in DB, setting defaults');
                setDefaultPlans();
            }
        } catch (error) {
            console.error('Error fetching plans:', error);
            setDefaultPlans();
        } finally {
            setFetchingPlans(false);
        }
    };

    const setDefaultPlans = () => {
        const defaults = [
            {
                _id: 'monthly',
                name: 'Monthly',
                price: 99,
                duration_days: 30,
                features: [
                    '✓ Live Score Access',
                    '✓ Detailed Scorecard',
                    '✓ Ball-by-Ball Commentary',
                    '✓ Premium Tournaments',
                    '✓ Ad-Free Experience',
                    '✓ Priority Support'
                ]
            },
            {
                _id: 'yearly',
                name: 'Yearly',
                price: 999,
                duration_days: 365,
                features: [
                    '✓ All Monthly Features',
                    '✓ Advanced Analytics',
                    '✓ Player Insights',
                    '✓ Exclusive Content',
                    '✓ Early Access to Features',
                    '✓ Save 17%'
                ]
            },
            {
                _id: 'lifetime',
                name: 'Lifetime',
                price: 2999,
                duration_days: 36500,
                features: [
                    '✓ All Yearly Features',
                    '✓ Lifetime Updates',
                    '✓ VIP Badge',
                    '✓ Exclusive Community',
                    '✓ Best Value',
                    '✓ One-Time Payment'
                ]
            }
        ];
        setPlans(defaults);
        if (!selectedPlan) {
            setSelectedPlan(defaults[1]._id); // Default to Yearly for better value focus
        }
    };

    const handleSubscribe = async () => {
        const userId = userProfile?._id || userProfile?.id;
        if (!selectedPlan || !userId) {
            Alert.alert('Login Required', 'Please login to subscribe to premium plans.');
            return;
        }

        setLoading(true);
        try {
            const response = await apiClient.post('/premium/subscribe', {
                user_id: userId,
                plan_id: selectedPlan,
                payment_id: `MOCK_PAY_${Date.now()}`
            });

            console.log('Subscription Success:', response.data);

            dispatch(setPremiumStatus({
                is_premium: true,
                premium_expiry: response.data.end_date
            }));

            Alert.alert(
                'Welcome to PRO! 🚀',
                'Your premium subscription is now active.',
                [{ text: 'Start Exploring', onPress: onDismiss }]
            );
        } catch (error: any) {
            console.error('Subscription error context:', {
                userId,
                planId: selectedPlan,
                error: error.response?.data || error.message
            });
            const errorMsg = error.response?.data?.detail || 'Something went wrong. Please check your connection.';
            Alert.alert('Subscription Failed', errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const activePlanData = plans.find(p => (p._id || p.id) === selectedPlan);

    return (
        <Portal>
            <Modal
                visible={visible}
                onDismiss={onDismiss}
                contentContainerStyle={styles.modalContainer}
            >
                <View style={styles.header}>
                    <Text style={styles.title}>CricHeroes PRO</Text>
                    <IconButton icon="close" onPress={onDismiss} />
                </View>

                {fetchingPlans ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="rgb(212, 175, 55)" />
                        <Text style={{ marginTop: 12, color: '#666' }}>Fetching best plans...</Text>
                    </View>
                ) : (
                    <>
                        {/* Tab-style Plan Selector */}
                        <View style={styles.tabBar}>
                            {plans.map((plan) => {
                                const planId = (plan._id || plan.id) as string;
                                const isActive = selectedPlan === planId;
                                return (
                                    <TouchableOpacity
                                        key={planId}
                                        onPress={() => setSelectedPlan(planId)}
                                        style={[styles.tabItem, isActive && styles.activeTabItem]}
                                    >
                                        <Text style={[styles.tabLabel, isActive && styles.activeTabLabel]}>
                                            {plan.name}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        <ScrollView
                            style={styles.scrollContent}
                            contentContainerStyle={styles.scrollContentContainer}
                        >
                            {activePlanData && (
                                <View style={styles.detailsContainer}>
                                    <View style={styles.priceRow}>
                                        <Text style={styles.bigPrice}>₹{activePlanData.price}</Text>
                                        <Text style={styles.periodLabel}>
                                            {activePlanData.duration_days === 30 ? '/ month' :
                                                activePlanData.duration_days === 365 ? '/ year' :
                                                    '/ lifetime'}
                                        </Text>
                                    </View>

                                    <View style={styles.featuresList}>
                                        {activePlanData.features.map((feature, index) => (
                                            <View key={index} style={styles.featureRow}>
                                                <MaterialCommunityIcons name="check-circle" size={18} color="rgb(212, 175, 55)" />
                                                <Text style={styles.featureText}>{feature}</Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                            )}
                        </ScrollView>
                    </>
                )}

                <View style={styles.footer}>
                    <Button
                        mode="contained"
                        onPress={handleSubscribe}
                        disabled={!selectedPlan || loading || fetchingPlans}
                        loading={loading}
                        style={styles.subscribeButton}
                        buttonColor="rgb(212, 175, 55)"
                        contentStyle={{ height: 48 }}
                    >
                        {loading ? 'Activating...' : 'Upgrade Now'}
                    </Button>
                </View>
            </Modal>
        </Portal>
    );
};

const styles = StyleSheet.create({
    modalContainer: {
        backgroundColor: 'white',
        margin: 20,
        borderRadius: 16,
        maxHeight: '80%',
        overflow: 'hidden',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: 'rgb(212, 175, 55)',
    },
    tabBar: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    tabItem: {
        paddingVertical: 12,
        marginRight: 24,
        borderBottomWidth: 3,
        borderBottomColor: 'transparent',
    },
    activeTabItem: {
        borderBottomColor: 'rgb(212, 175, 55)',
    },
    tabLabel: {
        fontSize: 16,
        color: '#666',
        fontWeight: '500',
    },
    activeTabLabel: {
        color: 'rgb(212, 175, 55)',
        fontWeight: 'bold',
    },
    scrollContent: {
        padding: 20,
    },
    scrollContentContainer: {
        paddingBottom: 20,
    },
    detailsContainer: {
        marginTop: 10,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: 20,
    },
    bigPrice: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#333',
    },
    periodLabel: {
        fontSize: 16,
        color: '#888',
        marginLeft: 4,
    },
    featuresList: {
        marginTop: 10,
    },
    featureRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    featureText: {
        fontSize: 15,
        color: '#444',
        marginLeft: 10,
        flex: 1,
    },
    loadingContainer: {
        padding: 50,
        alignItems: 'center',
    },
    footer: {
        padding: 20,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    subscribeButton: {
        borderRadius: 8,
    },
});

export default PremiumModal;
