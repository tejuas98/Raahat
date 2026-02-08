import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { observer } from '@legendapp/state/react';
import { appState, RiskLevel } from '@/core/state';
import { COLORS, SPACING, RADIUS } from '@/core/theme';
import { GlassCard } from '@/components/GlassCard';
import { BentoGrid } from '@/components/BentoGrid';
import { DynamicHero } from '@/components/DynamicHero';
import { SOSButton } from '@/components/SOSButton';
import { StatusBar } from 'expo-status-bar';

export default observer(function HomeScreen() {
    const router = useRouter();
    const riskLevel = appState.risk.level.get() as RiskLevel;

    const handleHeroAction = () => {
        if (riskLevel === 'HIGH') {
            // Crisis -> Connect with Doctor
            router.push('/connect'); // Screen 5/6
        } else if (riskLevel === 'MODERATE') {
            // Support -> Breathing (Resource)
            router.push('/resources'); // Screen 7
        } else {
            // Low -> Explore
            router.push('/resources');
        }
    };

    const FeatureCard = ({ title, subtitle, color, onPress }: any) => (
        <TouchableOpacity onPress={onPress} style={{ width: '48%' }}>
            <GlassCard style={[styles.featureCard, { borderColor: color || COLORS.cardBorder }]}>
                <Text style={styles.featureTitle}>{title}</Text>
                <Text style={styles.featureSubtitle}>{subtitle}</Text>
            </GlassCard>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <ScrollView contentContainerStyle={styles.scroll}>
                <DynamicHero onAction={handleHeroAction} />

                {/* Crisis Mode Extra UI */}
                {riskLevel === 'HIGH' && (
                    <SOSButton />
                )}

                <Text style={styles.sectionHeader}>Key Features</Text>

                <BentoGrid>
                    {/* Dynamic Cards based on Risk */}

                    {/* Card 1: Community / Chat */}
                    <FeatureCard
                        title={riskLevel === 'LOW' ? "Community Circles" : "Chat with Zoon"}
                        subtitle={riskLevel === 'LOW' ? "Find your tribe" : "I'm here to listen"}
                        color={riskLevel === 'MODERATE' ? COLORS.primary : undefined}
                        onPress={() => riskLevel === 'LOW' ? router.push('/peer-support') : router.push('/bot')}
                    />

                    {/* Card 2: Sleep / Doctor */}
                    <FeatureCard
                        title={riskLevel === 'HIGH' ? "Book Counselor" : "Sleep Studio"}
                        subtitle={riskLevel === 'HIGH' ? "Dr. Sharma" : "Relax & Recharge"}
                        onPress={() => riskLevel === 'HIGH' ? router.push('/connect') : router.push('/resources')}
                    />

                    {/* Card 3: Bot / Audio */}
                    <FeatureCard
                        title={riskLevel === 'LOW' ? "Zoon Bot" : "Relaxation Audio"}
                        subtitle={riskLevel === 'LOW' ? "Ask me anything" : "Calm down"}
                        onPress={() => riskLevel === 'LOW' ? router.push('/bot') : router.push('/resources')}
                    />
                </BentoGrid>

            </ScrollView>

            {/* SOS Floating Button for Non-Crisis Modes */}
            {riskLevel !== 'HIGH' && <SOSButton />}
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scroll: {
        paddingBottom: 100, // Space for FAB
    },
    sectionHeader: {
        color: COLORS.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: SPACING.m,
        marginVertical: SPACING.m,
    },
    featureCard: {
        padding: SPACING.m,
        height: 120,
        justifyContent: 'space-between',
    },
    featureTitle: {
        color: COLORS.text,
        fontSize: 16,
        fontWeight: 'bold',
    },
    featureSubtitle: {
        color: COLORS.textSecondary,
        fontSize: 12,
    }
});
