import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, FONTS } from '@/core/theme';
import { appState } from '@/core/state';
import { GlassCard } from '@/components/GlassCard';
import { StatusBar } from 'expo-status-bar';

export default function WelcomeScreen() {
    const router = useRouter();

    const handleLanguageSelect = (lang: 'English' | 'Hindi' | 'Dogri' | 'Marathi') => {
        appState.user.language.set(lang);
        router.push('/login');
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            <View style={styles.content}>
                <Text style={styles.title}>Raahat</Text>
                <Text style={styles.subtitle}>Healing in Every Dialect</Text>
                <Text style={styles.subtitleHindi}>हर बोली में सुकून</Text>

                <GlassCard style={styles.langCard}>
                    <Text style={styles.label}>Select Language / भाषा चुनें</Text>

                    <TouchableOpacity style={styles.button} onPress={() => handleLanguageSelect('English')}>
                        <Text style={styles.buttonText}>English</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.button} onPress={() => handleLanguageSelect('Hindi')}>
                        <Text style={styles.buttonText}>हिंदी (Hindi)</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.button} onPress={() => handleLanguageSelect('Dogri')}>
                        <Text style={styles.buttonText}>डोगरी (Dogri)</Text>
                    </TouchableOpacity>
                </GlassCard>
            </View>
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
    content: {
        alignItems: 'center',
        gap: SPACING.l,
    },
    title: {
        fontSize: 48,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: SPACING.s,
    },
    subtitle: {
        fontSize: 18,
        color: COLORS.text,
        textAlign: 'center',
    },
    subtitleHindi: {
        fontSize: 20,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xl,
    },
    langCard: {
        width: '100%',
        padding: SPACING.l,
        gap: SPACING.m,
    },
    label: {
        color: COLORS.textSecondary,
        marginBottom: SPACING.s,
        textAlign: 'center',
    },
    button: {
        backgroundColor: 'rgba(255,255,255,0.08)',
        padding: SPACING.m,
        borderRadius: SPACING.s,
        alignItems: 'center',
    },
    buttonText: {
        color: COLORS.text,
        fontSize: 16,
        fontWeight: '600',
    }
});
