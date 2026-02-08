import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { appState } from '@/core/state';
import { RESOURCES } from '@/core/data';
import { COLORS, SPACING, RADIUS } from '@/core/theme';
import { GlassCard } from '@/components/GlassCard';
import { BentoGrid } from '@/components/BentoGrid';
import { StatusBar } from 'expo-status-bar';
import { observer } from '@legendapp/state/react';

export default observer(function ResourceScreen() {
    const router = useRouter();
    const [selectedLang, setSelectedLang] = useState('All');
    const [activeTab, setActiveTab] = useState<'LEARN' | 'RELAX' | 'SLEEP' | 'CAMPUS'>('LEARN');

    // Sleep Studio Mode (Darker Theme)
    const isSleepMode = activeTab === 'SLEEP';
    const bgColor = isSleepMode ? '#000000' : COLORS.background;

    const filteredResources = RESOURCES.filter(r => {
        if (selectedLang !== 'All' && r.language !== selectedLang) return false;
        if (activeTab === 'SLEEP' && r.category !== 'SLEEP') return false;
        if (activeTab === 'RELAX' && r.category !== 'ANXIETY') return false;
        if (activeTab === 'CAMPUS' && r.category !== 'CAMPUS') return false;
        return true;
    });

    const LangChip = ({ label }: { label: string }) => (
        <TouchableOpacity
            style={[styles.chip, selectedLang === label && styles.activeChip]}
            onPress={() => setSelectedLang(label)}
        >
            <Text style={[styles.chipText, selectedLang === label && styles.activeChipText]}>{label}</Text>
        </TouchableOpacity>
    );

    const ResourceCard = ({ item }: { item: any }) => (
        <GlassCard style={[styles.card, isSleepMode && { borderColor: '#333', backgroundColor: 'rgba(20,20,30,0.8)' }]}>
            <View style={styles.cardContent}>
                <View style={styles.iconBox}>
                    <Text style={{ fontSize: 24 }}>{item.type === 'AUDIO' ? '🎧' : '📄'}</Text>
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={[styles.title, isSleepMode && { color: '#ccc' }]}>{item.title}</Text>
                    <Text style={styles.meta}>{item.language} • {item.type}</Text>
                </View>
                <TouchableOpacity style={styles.playBtn}>
                    <Text style={styles.playText}>▶</Text>
                </TouchableOpacity>
            </View>
        </GlassCard>
    );

    return (
        <View style={[styles.container, { backgroundColor: bgColor }]}>
            <StatusBar style="light" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Text style={{ color: '#fff', fontSize: 24 }}>←</Text></TouchableOpacity>
                <Text style={styles.headerTitle}>{isSleepMode ? 'Sleep Studio 🌙' : 'Resource Hub'}</Text>
                <View style={{ width: 24 }} />
            </View>

            {/* Language Filter */}
            {!isSleepMode && (
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
                    <LangChip label="All" />
                    <LangChip label="Dogri" />
                    <LangChip label="Hindi" />
                    <LangChip label="English" />
                </ScrollView>
            )}

            {/* Tabs */}
            <View style={styles.tabs}>
                {['LEARN', 'RELAX', 'SLEEP', 'CAMPUS'].map((tab) => (
                    <TouchableOpacity key={tab} onPress={() => setActiveTab(tab as any)}>
                        <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={filteredResources}
                renderItem={ResourceCard}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
            />

            {/* Mini Player Mockup */}
            {isSleepMode && (
                <GlassCard style={styles.miniPlayer}>
                    <Text style={{ color: '#fff' }}>Now Playing: Rain on Tin Roof</Text>
                    <Text style={{ color: '#fff' }}>⏸</Text>
                </GlassCard>
            )}
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        flex: 1,
        transition: 'background-color 0.5s', // Web only, Reanimated needed for native
    },
    header: {
        paddingTop: 50,
        paddingHorizontal: SPACING.m,
        paddingBottom: SPACING.m,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    chips: {
        paddingHorizontal: SPACING.m,
        gap: SPACING.s,
        marginBottom: SPACING.m,
    },
    chip: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: RADIUS.round,
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
        marginRight: 8,
    },
    activeChip: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    chipText: {
        color: COLORS.textSecondary,
        fontSize: 12,
    },
    activeChipText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    tabs: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingBottom: SPACING.s,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.cardBorder,
    },
    tabText: {
        color: COLORS.textSecondary,
        fontSize: 14,
        fontWeight: '600',
        paddingVertical: 8,
    },
    activeTabText: {
        color: COLORS.secondary,
        borderBottomWidth: 2,
        borderBottomColor: COLORS.secondary,
    },
    list: {
        padding: SPACING.m,
        gap: SPACING.m,
    },
    card: {
        padding: SPACING.m,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.m,
    },
    iconBox: {
        width: 40,
        height: 40,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: RADIUS.s,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        color: COLORS.text,
        fontSize: 16,
        fontWeight: 'bold',
    },
    meta: {
        color: COLORS.textSecondary,
        fontSize: 12,
    },
    playBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    playText: {
        color: '#fff',
    },
    miniPlayer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: SPACING.m,
        backgroundColor: 'rgba(16, 185, 129, 0.2)', // Tinted Green
        borderColor: COLORS.secondary,
    }
});
