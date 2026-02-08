import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
// Note: We will switch to Skia Blur or Expo Blur later once installed. 
// For now, using a semi-transparent view to simulate glass.
import { COLORS, RADIUS, SPACING } from '@/core/theme';

interface GlassCardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    intensity?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, style, intensity = 20 }) => {
    return (
        <View style={[styles.card, style]}>
            <View style={styles.overlay} />
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.card,
        borderRadius: RADIUS.l,
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
        overflow: 'hidden',
        position: 'relative',
        backdropFilter: 'blur(20px)', // Works on Web
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: COLORS.glassOverlay,
        zIndex: -1,
    }
});
