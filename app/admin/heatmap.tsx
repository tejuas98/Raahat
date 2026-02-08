import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, RADIUS } from '@/core/theme';
import { GlassCard } from '@/components/GlassCard';
import { StatusBar } from 'expo-status-bar';

export default function HeatmapScreen() {
    const router = useRouter();

    // Mock Heatmap Data
    // Rows: Depts, Cols: Years
    const DEPTS = ['CSE', 'Mech', 'Civil', 'MBA', 'Arts'];
    const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

    // 0 = Healthy (Green), 10 = Critical (Red)
    const RISK_MATRIX = {
        'CSE': [8, 5, 9, 3], // High risk in 1st & 3rd year
        'Mech': [2, 3, 2, 1],
        'Civil': [4, 4, 3, 2],
        'MBA': [6, 7, 2, 1], // Stress in 1st/2nd
        'Arts': [1, 2, 1, 1],
    };

    const getColor = (score: number) => {
        if (score > 7) return '#ef4444'; // Red
        if (score > 4) return '#f59e0b'; // Amber
        return '#10b981'; // Green
    };

    const handleCellClick = (dept: string, year: string, score: number) => {
        if (score > 6) {
            Alert.alert(
                `High Risk Detected: ${dept} - ${year}`,
                "70% of students in this batch are reporting High Burnout. Proposed Action: Schedule Intervention.",
                [
                    { text: "Cancel", style: 'cancel' },
                    { text: "Deploy Workshop", onPress: () => Alert.alert("Action Dispatched", "Student Welfare Officer notified.") }
                ]
            );
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />

            {/* Sidebar (Mock) */}
            <View style={styles.sidebar}>
                <Text style={styles.logo}>Raahat Admin</Text>
                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/admin/dashboard')}><Text style={styles.navText}>📊 Campus Pulse</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.navItem, styles.activeNav]}><Text style={styles.navText}>🗺️ Heatmap</Text></TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.main}>
                <Text style={styles.pageTitle}>Intervention Heatmap</Text>
                <Text style={styles.subtitle}>Click on red zones to deploy interventions.</Text>

                <GlassCard style={styles.gridContainer}>
                    {/* Header Row */}
                    <View style={styles.row}>
                        <View style={[styles.cell, styles.headerCell]}><Text style={styles.headerText}>Dept / Year</Text></View>
                        {YEARS.map(y => (
                            <View key={y} style={[styles.cell, styles.headerCell]}><Text style={styles.headerText}>{y}</Text></View>
                        ))}
                    </View>

                    {/* Data Rows */}
                    {DEPTS.map((dept) => (
                        <View key={dept} style={styles.row}>
                            <View style={[styles.cell, styles.deptCell]}><Text style={styles.deptText}>{dept}</Text></View>
                            {(RISK_MATRIX as any)[dept].map((score: number, index: number) => (
                                <TouchableOpacity
                                    key={index}
                                    style={[styles.cell, { backgroundColor: getColor(score) }]}
                                    onPress={() => handleCellClick(dept, YEARS[index], score)}
                                >
                                    <Text style={styles.scoreText}>{score * 10}%</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    ))}
                </GlassCard>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#f4f4f5',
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
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: '#71717a',
        marginBottom: SPACING.l,
    },
    gridContainer: {
        padding: SPACING.l,
        backgroundColor: '#fff',
        borderRadius: RADIUS.l,
    },
    row: {
        flexDirection: 'row',
        height: 60,
    },
    cell: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 2,
        borderRadius: 4,
    },
    headerCell: {
        backgroundColor: '#f4f4f5',
    },
    headerText: {
        fontWeight: 'bold',
        color: '#333',
    },
    deptCell: {
        backgroundColor: '#fff',
        alignItems: 'flex-start',
        paddingLeft: SPACING.m,
    },
    deptText: {
        fontWeight: 'bold',
        color: '#333',
    },
    scoreText: {
        color: '#fff',
        fontWeight: 'bold',
    }
});
