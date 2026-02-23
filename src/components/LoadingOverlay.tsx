import React from 'react';
import { View, StyleSheet, Modal, Dimensions } from 'react-native';
import { Text, ActivityIndicator } from 'react-native-paper';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

interface LoadingOverlayProps {
    visible: boolean;
    message?: string;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ visible, message = 'Processing...' }) => {
    if (!visible) return null;

    return (
        <Modal
            transparent
            visible={visible}
            animationType="fade"
        >
            <View style={styles.overlay}>
                <Animated.View
                    entering={FadeIn.duration(300)}
                    exiting={FadeOut.duration(300)}
                    style={styles.container}
                >
                    <View style={styles.loaderBox}>
                        <ActivityIndicator size="large" color="#008080" />
                        <View style={styles.iconContainer}>
                            <MaterialCommunityIcons name="cricket" size={24} color="#008080" />
                        </View>
                        <Text style={styles.message}>{message}</Text>
                    </View>
                </Animated.View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        width: width * 0.7,
        padding: 30,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        alignItems: 'center',
        elevation: 10,
    },
    loaderBox: {
        alignItems: 'center',
    },
    iconContainer: {
        position: 'absolute',
        top: 6,
        left: 0,
        right: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
    message: {
        marginTop: 20,
        fontSize: 16,
        color: '#1F2937',
        fontWeight: '600',
        textAlign: 'center',
    },
});

export default LoadingOverlay;
