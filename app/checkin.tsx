import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Slider from '@react-native-community/slider';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, RADIUS, FONTS } from '@/core/theme';
import { appState, updateRiskLevel } from '@/core/state';
import { GlassCard } from '@/components/GlassCard';
import { StatusBar } from 'expo-status-bar';

export default function CheckInScreen() {
    const router = useRouter();

    // Phase 1: The Pulse (GAD-2 + PHQ-2) - Simplified for demo
    const [anxious, setAnxious] = useState(0); // 0-3
    const [worry, setWorry] = useState(0); // 0-3
    const [down, setDown] = useState(0); // 0-3
    const [hopeless, setHopeless] = useState(0); // 0-3

    // Phase 3: Lifestyle
    const [sleep, setSleep] = useState(5);
    const [burnout, setBurnout] = useState(5);

    const finishCheckIn = () => {
        // Logic Node (The Gatekeeper)
        const gad2 = anxious + worry;
        const phq2 = down + hopeless;

        // Calculate Full Score Mockup (Logic would be more complex in real app)
        const gad7Projection = gad2 * 3; // Rough projection
        const phq9Projection = phq2 * 3;

        appState.risk.scoreGAD7.set(gad7Projection);
        appState.risk.scorePHQ9.set(phq9Projection);
        appState.risk.scorePSS.set(burnout * 2);

        updateRiskLevel();

        router.push('/home');
    };

    const Question = ({ label, value, onValueChange }: any) => (
        <View style={styles.questionContainer}>
            <Text style={styles.questionText}>{label}</Text>
            <View style={styles.sliderRow}>
                <Text style={styles.sliderLabel}>Not at all</Text>
                <Slider
                    style={{ flex: 1, height: 40 }}
                    minimumValue={0}
                    maximumValue={3}
                    step={1}
                    value={value}
                    onValueChange={onValueChange}
                    minimumTrackTintColor={COLORS.primary}
                    maximumTrackTintColor={COLORS.textSecondary}
                    thumbTintColor={COLORS.primary}
                />
                <Text style={styles.sliderLabel}>Daily</Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <ScrollView contentContainerStyle={styles.scroll}>
                <Text style={styles.header}>Quick Vibe Check</Text>
                <Text style={styles.subHeader}>Be honest, it's just between us.</Text>

                <GlassCard style={styles.card}>
                    <Text style={styles.sectionTitle}>Mental Health Pulse</Text>
                    <Question label="Feeling nervous, anxious, or on edge?" value={anxious} onValueChange={setAnxious} />
                    <Question label="Not being able to stop or control worrying?" value={worry} onValueChange={setWorry} />
                    <Question label="Little interest or pleasure in doing things?" value={down} onValueChange={setDown} />
                    <Question label="Feeling down, depressed, or hopeless?" value={hopeless} onValueChange={setHopeless} />
                </GlassCard>

                <GlassCard style={styles.card}>
                    <Text style={styles.sectionTitle}>Lifestyle Snapshot</Text>
                    <View style={styles.questionContainer}>
                        <Text style={styles.questionText}>Sleep Quality (1=Poor, 10=Great)</Text>
                        <Slider
                            style={{ width: '100%', height: 40 }}
                            minimumValue={1}
                            maximumValue={10}
                            step={1}
                            value={sleep}
                            onValueChange={setSleep}
                            minimumTrackTintColor={COLORS.secondary}
                            thumbTintColor={COLORS.secondary}
                        />
                        <Text style={styles.valueText}>{sleep}/10</Text>
                    </View>

                    <View style={styles.questionContainer}>
                        <Text style={styles.questionText}>Academic Exhaustion (1=Low, 10=Fried)</Text>
                        <Slider
                            style={{ width: '100%', height: 40 }}
                            minimumValue={1}
                            maximumValue={10}
                            step={1}
                            value={burnout}
                            onValueChange={setBurnout}
                            minimumTrackTintColor={COLORS.danger}
                            thumbTintColor={COLORS.danger}
                        />
                        <Text style={styles.valueText}>{burnout}/10</Text>
                    </View>
                </GlassCard>

                <TouchableOpacity style={styles.button} onPress={finishCheckIn}>
                    <Text style={styles.buttonText}>Get My Wellness Plan</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scroll: {
        padding: SPACING.m,
        paddingTop: SPACING.xl,
        gap: SPACING.l,
    },
    header: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    subHeader: {
        fontSize: 16,
        color: COLORS.textSecondary,
        marginBottom: SPACING.s,
    },
    card: {
        padding: SPACING.l,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: COLORS.primary,
        marginBottom: SPACING.l,
    },
    questionContainer: {
        marginBottom: SPACING.l,
    },
    questionText: {
        fontSize: 16,
        color: COLORS.text,
        marginBottom: SPACING.s,
    },
    sliderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.s,
    },
    sliderLabel: {
        fontSize: 12,
        color: COLORS.textSecondary,
        width: 60,
        textAlign: 'center',
    },
    valueText: {
        color: COLORS.text,
        textAlign: 'center',
        marginTop: SPACING.xs,
    },
    button: {
        backgroundColor: COLORS.primary,
        padding: SPACING.l,
        borderRadius: RADIUS.round,
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    }
});
