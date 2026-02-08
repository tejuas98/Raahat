import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { observer } from '@legendapp/state/react';
import { appState, RiskLevel } from '@/core/state';
import { GlassCard } from './GlassCard';
import { COLORS, SPACING, RADIUS, FONTS } from '@/core/theme';
// In a real app, import icons from @expo/vector-icons

interface HeroProps {
    onAction?: () => void;
}

const HERO_CONFIG: Record<RiskLevel, {
    title: string;
    subtitle: string;
    buttonText: string;
    color: string;
    gradient: string[]
}> = {
    LOW: {
        title: "Ready to conquer the day?",
        subtitle: "Check out the new study hacks.",
        buttonText: "Explore Resource Hub",
        color: COLORS.secondary,
        gradient: [COLORS.secondary, '#34d399'],
    },
    MODERATE: {
        title: "Feeling overwhelmed?",
        subtitle: "Let's take a pause together.",
        buttonText: "Start 2-Min Breathing",
        color: COLORS.warning,
        gradient: [COLORS.warning, '#fbbf24'],
    },
    HIGH: {
        title: "You are not alone.",
        subtitle: "We are here to help you.",
        buttonText: "Connect with Dr. Sharma",
        color: COLORS.danger,
        gradient: [COLORS.danger, '#f87171'],
    },
};

export const DynamicHero = observer(({ onAction }: HeroProps) => {
    const userPoints = appState.user.name.get();
    const riskLevel = appState.risk.level.get() as RiskLevel;
    const config = HERO_CONFIG[riskLevel];

    return (
        <GlassCard style={[styles.container, { borderColor: config.color }]}>
            <View style={styles.content}>
                <Text style={styles.greeting}>Namaste, {userPoints}!</Text>
                <Text style={[styles.title, { color: config.color }]}>{config.title}</Text>
                <Text style={styles.subtitle}>{config.subtitle}</Text>

                <TouchableOpacity
                    style={[styles.button, { backgroundColor: config.color }]}
                    onPress={onAction}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>{config.buttonText}</Text>
                </TouchableOpacity>
            </View>
        </GlassCard>
    );
});

const styles = StyleSheet.create({
    container: {
        margin: SPACING.m,
        padding: SPACING.l,
        minHeight: 180,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
    },
    greeting: {
        fontSize: 16,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xs,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: SPACING.s,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.text,
        marginBottom: SPACING.l,
        opacity: 0.9,
    },
    button: {
        paddingVertical: SPACING.s + 4,
        paddingHorizontal: SPACING.l,
        borderRadius: RADIUS.round,
        alignSelf: 'flex-start',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
