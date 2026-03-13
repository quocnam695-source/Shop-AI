import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Spacing, Typography, BorderRadius } from '../constants';

interface CustomBadgeProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'success' | 'error' | 'warning';
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
}

const CustomBadge = React.memo((props: CustomBadgeProps) => {
  const { label, variant = 'primary', size = 'medium', style } = props;

  const getBackgroundColor = (v: string) => {
    switch (v) {
      case 'primary':
        return Colors.primary;
      case 'secondary':
        return Colors.secondary;
      case 'success':
        return Colors.success;
      case 'error':
        return Colors.error;
      case 'warning':
        return Colors.warning;
      default:
        return Colors.primary;
    }
  };

  const getSizeStyles = (s: string) => {
    switch (s) {
      case 'small':
        return {
          paddingVertical: Spacing.xs,
          paddingHorizontal: Spacing.sm,
          fontSize: 10,
        };
      case 'large':
        return {
          paddingVertical: Spacing.sm,
          paddingHorizontal: Spacing.lg,
          fontSize: 14,
        };
      default:
        return {
          paddingVertical: Spacing.xs,
          paddingHorizontal: Spacing.md,
          fontSize: 12,
        };
    }
  };

  const sizeConfig = getSizeStyles(size);

  const styles = StyleSheet.create({
    badge: {
      backgroundColor: getBackgroundColor(variant),
      borderRadius: BorderRadius.full,
      paddingVertical: sizeConfig.paddingVertical,
      paddingHorizontal: sizeConfig.paddingHorizontal,
      alignSelf: 'flex-start',
    },
    text: {
      color: Colors.white,
      fontWeight: '600',
      fontSize: sizeConfig.fontSize,
    },
  });

  return (
    <View style={[styles.badge, style]}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
});

CustomBadge.displayName = 'CustomBadge';

export default CustomBadge;
