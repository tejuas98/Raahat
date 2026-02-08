import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, RADIUS } from '@/core/theme';
import { appState } from '@/core/state';
import { GlassCard } from '@/components/GlassCard';
import { Input } from '@/components/Input';
import { StatusBar } from 'expo-status-bar';

export default function LoginScreen() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'LOGIN' | 'NEW'>('LOGIN');

    // Login State
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Register State
    const [fullName, setFullName] = useState('');
    const [collegeCode, setCollegeCode] = useState('');

    const handleLogin = () => {
        // Mock Validation
        if (email === 'test' && password === 'test') {
            const status = 'ACTIVE'; // active | pending | rejected

            if (status === 'ACTIVE') {
                appState.user.isLoggedIn.set(true);
                appState.user.name.set('Tejas');
                router.push('/home'); // Screen 3
            } else if (status === 'PENDING') {
                Alert.alert('Checking ID...', 'Your ID Card is still under verification by the Admin. Please wait.');
            } else {
                Alert.alert('Access Denied', 'Contact Student Welfare.');
            }
        } else {
            // Auto-login for demo for now if empty or wrong
            // In real app show error
            appState.user.isLoggedIn.set(true);
            router.push('/home');
        }
    };

    const handleRegister = () => {
        // Validate College Code
        if (collegeCode === 'SSGB-2026') {
            // Mock Save
            appState.user.name.set(fullName);
            appState.user.collegeId.set('SSGB');

            // Route to Wellness Check-in
            router.push('/checkin');
        } else {
            Alert.alert('Invalid Code', 'Please enter a valid College Access Code (e.g. SSGB-2026)');
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <GlassCard style={styles.card}>
                <View style={styles.tabContainer}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'LOGIN' && styles.activeTab]}
                        onPress={() => setActiveTab('LOGIN')}
                    >
                        <Text style={[styles.tabText, activeTab === 'LOGIN' && styles.activeTabText]}>LOGIN</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'NEW' && styles.activeTab]}
                        onPress={() => setActiveTab('NEW')}
                    >
                        <Text style={[styles.tabText, activeTab === 'NEW' && styles.activeTabText]}>NEW STUDENT</Text>
                    </TouchableOpacity>
                </View>

                <ScrollView contentContainerStyle={styles.form}>
                    {activeTab === 'LOGIN' ? (
                        <>
                            <Input label="Student Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
                            <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry />
                            <TouchableOpacity onPress={handleLogin} style={styles.primaryButton}>
                                <Text style={styles.primaryButtonText}>Enter Campus</Text>
                            </TouchableOpacity>
                            <Text style={styles.link}>Forgot Password?</Text>
                        </>
                    ) : (
                        <>
                            <Input label="Full Name" value={fullName} onChangeText={setFullName} />
                            <Input label="Student Email" autoCapitalize="none" />
                            <Input label="Password" secureTextEntry />
                            <Input label="College Access Code" value={collegeCode} onChangeText={setCollegeCode} placeholder="e.g. SSGB-2026" />

                            <TouchableOpacity style={styles.uploadButton}>
                                <Text style={styles.uploadText}>📷 Upload ID Card (Required)</Text>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={handleRegister} style={styles.primaryButton}>
                                <Text style={styles.primaryButtonText}>Request Access</Text>
                            </TouchableOpacity>
                        </>
                    )}
                </ScrollView>
            </GlassCard>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        padding: SPACING.m,
    },
    card: {
        padding: 0,
    },
    tabContainer: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: COLORS.cardBorder,
    },
    tab: {
        flex: 1,
        padding: SPACING.m,
        alignItems: 'center',
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: COLORS.primary,
    },
    tabText: {
        color: COLORS.textSecondary,
        fontWeight: '600',
    },
    activeTabText: {
        color: COLORS.primary,
    },
    form: {
        padding: SPACING.l,
        gap: SPACING.s,
    },
    primaryButton: {
        backgroundColor: COLORS.primary,
        padding: SPACING.m,
        borderRadius: RADIUS.m,
        alignItems: 'center',
        marginTop: SPACING.s,
    },
    primaryButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    link: {
        color: COLORS.textSecondary,
        textAlign: 'right',
        marginTop: SPACING.s,
    },
    uploadButton: {
        borderWidth: 1,
        borderColor: COLORS.textSecondary,
        borderStyle: 'dashed',
        padding: SPACING.m,
        borderRadius: RADIUS.m,
        alignItems: 'center',
        marginVertical: SPACING.s,
    },
    uploadText: {
        color: COLORS.textSecondary,
    }
});
