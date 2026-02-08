import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, RADIUS } from '@/core/theme';
import { GlassCard } from '@/components/GlassCard';
import { StatusBar } from 'expo-status-bar';

export default function PledgeScreen() {
    const router = useRouter();

    const handlePledge = () => {
        // In real app, save 'hasAgreed' to local storage
        router.replace('/community-forum');
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <GlassCard style={styles.card}>
                <Text style={styles.title}>Welcome to the Circle</Text>
                <Text style={styles.subtitle}>Before you enter, we need a promise.</Text>

                <View style={styles.rules}>
                    <Text style={styles.rule}>✅ Be Anonymous: No real names.</Text>
                    <Text style={styles.rule}>✅ Be Kind: No bullying or judgment.</Text>
                    <Text style={styles.rule}>✅ Be Safe: Report emergencies to SOS.</Text>
                </View>

                <TouchableOpacity style={styles.button} onPress={handlePledge}>
                    <Text style={styles.buttonText}>I Promise to Support ✋</Text>
                </TouchableOpacity>
            </GlassCard>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        padding: SPACING.l,
    },
    card: {
        padding: SPACING.xl,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: SPACING.s,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xl,
        textAlign: 'center',
    },
    rules: {
        alignSelf: 'flex-start',
        gap: SPACING.m,
        marginBottom: SPACING.xxl,
    },
    rule: {
        color: COLORS.text,
        fontSize: 18,
    },
    button: {
        backgroundColor: COLORS.secondary,
        paddingVertical: SPACING.m,
        paddingHorizontal: SPACING.xl,
        borderRadius: RADIUS.round,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 18,
    }
});
