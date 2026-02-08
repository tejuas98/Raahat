import React from 'react';
import { TextInput, StyleSheet, TextInputProps, View, Text } from 'react-native';
import { COLORS, RADIUS, SPACING } from '@/core/theme';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, style, ...props }) => {
    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TextInput
                style={[styles.input, style]}
                placeholderTextColor={COLORS.textSecondary}
                {...props}
            />
            {error && <Text style={styles.error}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: SPACING.m,
    },
    label: {
        color: COLORS.text,
        fontSize: 14,
        marginBottom: SPACING.xs,
        marginLeft: SPACING.xs,
    },
    input: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
        borderRadius: RADIUS.m,
        padding: SPACING.m,
        color: COLORS.text,
        fontSize: 16,
    },
    error: {
        color: COLORS.danger,
        fontSize: 12,
        marginTop: SPACING.xs,
        marginLeft: SPACING.xs,
    }
});
