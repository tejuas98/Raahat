import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Linking } from 'react-native';
import { observer } from '@legendapp/state/react';
import { appState } from '@/core/state';
import { COLORS, SPACING, RADIUS } from '@/core/theme';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence } from 'react-native-reanimated';

export const SOSButton = observer(() => {
    const riskLevel = appState.risk.level.get();
    const isCrisis = riskLevel === 'HIGH';

    // Animation for pulse
    const scale = useSharedValue(1);

    useEffect(() => {
        if (isCrisis) {
            scale.value = withRepeat(
                withSequence(
                    withTiming(1.1, { duration: 500 }),
                    withTiming(1, { duration: 500 })
                ),
                -1, // Infinite
                true
            );
        } else {
            scale.value = 1;
        }
    }, [isCrisis]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handlePress = () => {
        if (isCrisis) {
            // Direct Dial
            Linking.openURL('tel:14416');
        } else {
            Alert.alert(
                "Call Help?",
                "Do you want to call the Tele-Manas Helpline (14416)?",
                [
                    { text: "Cancel", style: "cancel" },
                    { text: "Call", onPress: () => Linking.openURL('tel:14416') }
                ]
            );
        }
    };

    if (!isCrisis) {
        // Small Floating Button
        return (
            <TouchableOpacity style={styles.floatingButton} onPress={handlePress}>
                <Text style={styles.floatingText}>SOS</Text>
            </TouchableOpacity>
        );
    }

    // Crisis Mode: Expanded Card
    return (
        <View style={styles.crisisContainer}>
            <Animated.View style={[styles.pulseCircle, animatedStyle]}>
                <TouchableOpacity style={styles.crisisButton} onPress={handlePress} activeOpacity={0.9}>
                    <Text style={styles.crisisTitle}>🚨 SOS HELP</Text>
                    <Text style={styles.crisisSubtitle}>Talk to a Crisis Expert (24/7)</Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
});

const styles = StyleSheet.create({
    floatingButton: {
        position: 'absolute',
        bottom: SPACING.l,
        right: SPACING.l,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: COLORS.danger,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
        zIndex: 100,
    },
    floatingText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    crisisContainer: {
        padding: SPACING.m,
        alignItems: 'center',
    },
    pulseCircle: {
        width: '100%',
    },
    crisisButton: {
        backgroundColor: COLORS.danger,
        padding: SPACING.l,
        borderRadius: RADIUS.l,
        alignItems: 'center',
        width: '100%',
        borderWidth: 2,
        borderColor: '#fca5a5',
    },
    crisisTitle: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
    crisisSubtitle: {
        color: '#fff',
        fontSize: 14,
        opacity: 0.9,
    }
});
