import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, RADIUS } from '@/core/theme';
import { GlassCard } from '@/components/GlassCard';
import { BentoGrid } from '@/components/BentoGrid';
import { StatusBar } from 'expo-status-bar';

// Admin is Web-First, so we assume larger screens or scroll
export default function AdminDashboard() {
    const router = useRouter();

    const StatCard = ({ title, value, color, alert }: any) => (
        <GlassCard style={[styles.statCard, { borderLeftWidth: 4, borderLeftColor: color }]}>
            <Text style={styles.statTitle}>{title}</Text>
            <Text style={[styles.statValue, { color }]}>{value}</Text>
            {alert && <Text style={styles.statAlert}>{alert}</Text>}
        </GlassCard>
    );

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />

            {/* Sidebar (Mock) */}
            <View style={styles.sidebar}>
                <Text style={styles.logo}>Raahat Admin</Text>
                <TouchableOpacity style={[styles.navItem, styles.activeNav]}><Text style={styles.navText}>📊 Campus Pulse</Text></TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/admin/heatmap')}><Text style={styles.navText}>🗺️ Heatmap</Text></TouchableOpacity>
                <TouchableOpacity style={styles.navItem}><Text style={styles.navText}>⚙️ Settings</Text></TouchableOpacity>
            </View>

            {/* Main Content */}
            <ScrollView contentContainerStyle={styles.main}>
                <Text style={styles.pageTitle}>Campus Pulse</Text>

                {/* Vitals */}
                <BentoGrid style={styles.vitalsGrid}>
                    <StatCard title="Active Students" value="1,240" color={COLORS.secondary} />
                    <StatCard title="Avg. Stress Score" value="High (28/40)" color={COLORS.danger} alert="🔴 Critical Spike in CSE" />
                    <StatCard title="Crisis Alerts (24h)" value="3" color={COLORS.danger} alert="Action Required" />
                    <StatCard title="Counselor Bookings" value="15" color={COLORS.primary} />
                </BentoGrid>

                {/* Charts Section (Mocked UI for Demo) */}
                <View style={styles.chartRow}>
                    <GlassCard style={styles.chartCard}>
                        <Text style={styles.chartTitle}>Stress Trends (Last 30 Days)</Text>
                        <View style={styles.mockChart}>
                            <View style={{ height: 100, width: 30, backgroundColor: COLORS.secondary, margin: 5 }} />
                            <View style={{ height: 120, width: 30, backgroundColor: COLORS.secondary, margin: 5 }} />
                            <View style={{ height: 160, width: 30, backgroundColor: COLORS.warning, margin: 5 }} />
                            <View style={{ height: 200, width: 30, backgroundColor: COLORS.danger, margin: 5 }} />
                            <View style={{ height: 140, width: 30, backgroundColor: COLORS.warning, margin: 5 }} />
                        </View>
                        <Text style={styles.chartLabel}>↑ Mid-Sem Exams caused spike on Week 4</Text>
                    </GlassCard>

                    <GlassCard style={styles.chartCard}>
                        <Text style={styles.chartTitle}>Sentiment Word Cloud</Text>
                        <View style={styles.wordCloud}>
                            <Text style={{ fontSize: 24, color: COLORS.danger }}>Exams</Text>
                            <Text style={{ fontSize: 18, color: COLORS.textSecondary }}>Hostel Food</Text>
                            <Text style={{ fontSize: 20, color: COLORS.warning }}>Homesick</Text>
                            <Text style={{ fontSize: 16, color: COLORS.text }}>Placement</Text>
                            <Text style={{ fontSize: 22, color: COLORS.danger }}>Ragging</Text>
                        </View>
                    </GlassCard>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#f4f4f5', // Light Mode for Admin
    },
    sidebar: {
        width: 250,
        backgroundColor: '#fff',
        padding: SPACING.l,
        borderRightWidth: 1,
        borderColor: '#e4e4e7',
    },
    logo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: SPACING.xl,
    },
    navItem: {
        padding: SPACING.m,
        borderRadius: RADIUS.m,
        marginBottom: SPACING.s,
    },
    activeNav: {
        backgroundColor: '#f3f4f6',
    },
    navText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    main: {
        flex: 1,
        padding: SPACING.xl,
    },
    pageTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#18181b',
        marginBottom: SPACING.l,
    },
    vitalsGrid: {
        marginBottom: SPACING.l,
    },
    statCard: {
        width: 240,
        padding: SPACING.l,
        backgroundColor: '#fff',
        borderColor: '#e4e4e7',
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    statTitle: {
        color: '#71717a',
        fontSize: 14,
        marginBottom: 4,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    statAlert: {
        fontSize: 12,
        color: '#ef4444',
    },
    chartRow: {
        flexDirection: 'row',
        gap: SPACING.l,
    },
    chartCard: {
        flex: 1,
        height: 300,
        backgroundColor: '#fff',
        borderColor: '#e4e4e7',
        padding: SPACING.l,
    },
    chartTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: SPACING.m,
    },
    mockChart: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        height: 200,
        borderBottomWidth: 1,
        borderColor: '#ccc',
    },
    chartLabel: {
        marginTop: SPACING.m,
        color: '#555',
    },
    wordCloud: {
        flexWrap: 'wrap',
        flexDirection: 'row',
        gap: SPACING.m,
        alignItems: 'center',
        justifyContent: 'center',
        height: 200,
    }
});
