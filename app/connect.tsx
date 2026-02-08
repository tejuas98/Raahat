import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Modal, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { appState } from '@/core/state';
import { DOCTORS } from '@/core/data';
import { COLORS, SPACING, RADIUS } from '@/core/theme';
import { GlassCard } from '@/components/GlassCard';
import { StatusBar } from 'expo-status-bar';

export default function ConnectScreen() {
    const router = useRouter();
    const userCollege = appState.user.collegeId.get() || 'SSGB'; // Default to SSGB for demo
    const [activeTab, setActiveTab] = useState<'CAMPUS' | 'HELPLINE'>('CAMPUS');
    const [selectedDoctor, setSelectedDoctor] = useState<any>(null);

    // Filter Logic: Show only doctors from user's college
    const filteredDoctors = DOCTORS.filter(d => d.collegeId === userCollege);

    const handleBooking = () => {
        // Mock "Wizard of Oz" Email Logic
        Alert.alert(
            "Request Sent! ✅",
            `Dr. ${selectedDoctor.name} has received your confidential request. Check your email for confirmation.`,
            [{ text: "OK", onPress: () => setSelectedDoctor(null) }]
        );
    };

    const DoctorCard = ({ item }: { item: any }) => (
        <GlassCard style={styles.card}>
            <View style={styles.cardRow}>
                <Image source={{ uri: item.photo }} style={styles.avatar} />
                <View style={styles.info}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.role}>{item.role}</Text>
                    <Text style={styles.location}>📍 {item.location}</Text>
                    <View style={styles.badgeRow}>
                        <View style={[styles.statusDot, { backgroundColor: item.isAvailable ? COLORS.secondary : COLORS.danger }]} />
                        <Text style={styles.statusText}>{item.isAvailable ? 'Available' : 'Busy'}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.actionRow}>
                <TouchableOpacity
                    style={[styles.bookBtn, !item.isAvailable && { opacity: 0.5 }]}
                    onPress={() => item.isAvailable && setSelectedDoctor(item)}
                    disabled={!item.isAvailable}
                >
                    <Text style={styles.bookText}>Request Session</Text>
                </TouchableOpacity>
            </View>
        </GlassCard>
    );

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Text style={{ color: '#fff', fontSize: 24 }}>←</Text></TouchableOpacity>
                <Text style={styles.headerTitle}>Campus Care</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.tabs}>
                <TouchableOpacity style={[styles.tab, activeTab === 'CAMPUS' && styles.activeTab]} onPress={() => setActiveTab('CAMPUS')}>
                    <Text style={[styles.tabText, activeTab === 'CAMPUS' && styles.activeTabText]}>@ {userCollege}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.tab, activeTab === 'HELPLINE' && styles.activeTab]} onPress={() => setActiveTab('HELPLINE')}>
                    <Text style={[styles.tabText, activeTab === 'HELPLINE' && styles.activeTabText]}>24/7 Helplines</Text>
                </TouchableOpacity>
            </View>

            {activeTab === 'CAMPUS' ? (
                <FlatList
                    data={filteredDoctors}
                    renderItem={DoctorCard}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                />
            ) : (
                <View style={styles.list}>
                    <GlassCard style={styles.card}>
                        <Text style={styles.name}>Tele-Manas (Govt)</Text>
                        <Text style={styles.role}>National Tele-Mental Health Programme</Text>
                        <TouchableOpacity style={[styles.bookBtn, { backgroundColor: COLORS.danger, marginTop: 10 }]}>
                            <Text style={styles.bookText}>Call 14416</Text>
                        </TouchableOpacity>
                    </GlassCard>
                </View>
            )}

            {/* Booking Modal */}
            <Modal visible={!!selectedDoctor} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Confidential Booking</Text>
                        <Text style={styles.modalSubtitle}>With {selectedDoctor?.name}</Text>

                        <Text style={styles.label}>Select Time Block (Preferred)</Text>
                        <View style={styles.chipRow}>
                            <View style={styles.chip}><Text style={styles.chipText}>Morning</Text></View>
                            <View style={[styles.chip, { backgroundColor: COLORS.primary }]}><Text style={styles.chipText}>Afternoon</Text></View>
                            <View style={styles.chip}><Text style={styles.chipText}>Evening</Text></View>
                        </View>

                        <TouchableOpacity style={styles.confirmBtn} onPress={handleBooking}>
                            <Text style={styles.confirmText}>Send Secure Request 🔒</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => setSelectedDoctor(null)} style={{ marginTop: 15 }}>
                            <Text style={{ color: COLORS.textSecondary, textAlign: 'center' }}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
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
        color: COLORS.text,
    },
    tabs: {
        flexDirection: 'row',
        paddingHorizontal: SPACING.m,
        marginBottom: SPACING.m,
    },
    tab: {
        marginRight: SPACING.m,
        paddingBottom: SPACING.s,
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: COLORS.primary,
    },
    tabText: {
        color: COLORS.textSecondary,
        fontSize: 16,
    },
    activeTabText: {
        color: COLORS.text,
        fontWeight: 'bold',
    },
    list: {
        padding: SPACING.m,
        gap: SPACING.m,
    },
    card: {
        padding: SPACING.m,
    },
    cardRow: {
        flexDirection: 'row',
        gap: SPACING.m,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#333',
    },
    info: {
        flex: 1,
    },
    name: {
        color: COLORS.text,
        fontSize: 18,
        fontWeight: 'bold',
    },
    role: {
        color: COLORS.primary,
        fontSize: 14,
        marginBottom: 4,
    },
    location: {
        color: COLORS.textSecondary,
        fontSize: 12,
        marginBottom: 4,
    },
    badgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    statusText: {
        color: COLORS.textSecondary,
        fontSize: 12,
    },
    actionRow: {
        marginTop: SPACING.m,
        borderTopWidth: 1,
        borderTopColor: COLORS.cardBorder,
        paddingTop: SPACING.m,
    },
    bookBtn: {
        backgroundColor: COLORS.primary,
        padding: SPACING.m,
        borderRadius: RADIUS.m,
        alignItems: 'center',
    },
    bookText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.8)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#1E1E22',
        borderTopLeftRadius: RADIUS.l,
        borderTopRightRadius: RADIUS.l,
        padding: SPACING.l,
        minHeight: 300,
    },
    modalTitle: {
        color: COLORS.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    modalSubtitle: {
        color: COLORS.primary,
        fontSize: 16,
        marginBottom: SPACING.l,
    },
    label: {
        color: COLORS.textSecondary,
        marginBottom: SPACING.s,
    },
    chipRow: {
        flexDirection: 'row',
        gap: SPACING.s,
        marginBottom: SPACING.xl,
    },
    chip: {
        backgroundColor: COLORS.card,
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: RADIUS.round,
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
    },
    chipText: {
        color: COLORS.text,
    },
    confirmBtn: {
        backgroundColor: COLORS.secondary,
        padding: SPACING.m,
        borderRadius: RADIUS.m,
        alignItems: 'center',
    },
    confirmText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 16,
    }
});
