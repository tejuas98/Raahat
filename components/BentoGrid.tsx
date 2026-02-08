import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { SPACING } from '@/core/theme';

interface BentoGridProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ children, style }) => {
    return (
        <View style={[styles.grid, style]}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.m,
    },
});
