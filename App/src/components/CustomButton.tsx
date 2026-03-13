import React, { useMemo, useCallback } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  AccessibilityRole,
} from 'react-native';
import { Colors, Spacing } from '../constants';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';

interface CustomButtonProps {
  onPress: () => void;
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  style?: ViewStyle;
  testID?: string;
  accessibilityLabel?: string;
}

const CustomButton = React.memo((props: CustomButtonProps) => {
  const {
    onPress,
    title,
    variant = 'primary',
    size = 'medium',
    disabled = false,
    loading = false,
    icon,
    iconPosition = 'left',
    fullWidth = false,
    style,
    testID,
    accessibilityLabel,
  } = props;

  const styles = useMemo(() => getStyles(variant, size), [variant, size]);

  const containerStyle = useMemo(
    () => [
      styles.container,
      fullWidth && { width: '100%' },
      (disabled || loading) && styles.disabled,
      style,
    ],
    [styles, fullWidth, disabled, loading, style]
  );

  const handlePress = useCallback(() => {
    if (!disabled && !loading) {
      onPress();
    }
  }, [disabled, loading, onPress]);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={handlePress}
      disabled={disabled || loading}
      style={containerStyle}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessible
    >
      {loading ? (
        <ActivityIndicator color={styles.textColor} />
      ) : (
        <>
          {icon && iconPosition === 'left' && icon}
          <Text style={[styles.text, { marginHorizontal: icon ? Spacing.xs : 0 }]}>
            {title}
          </Text>
          {icon && iconPosition === 'right' && icon}
        </>
      )}
    </TouchableOpacity>
  );
});

CustomButton.displayName = 'CustomButton';

const getStyles = (variant: ButtonVariant, size: ButtonSize) => {
  const sizeConfig = {
    small: {
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.md,
      fontSize: 12,
    },
    medium: {
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      fontSize: 14,
    },
    large: {
      paddingVertical: Spacing.lg,
      paddingHorizontal: Spacing.xl,
      fontSize: 16,
    },
  };

  const variantConfig = {
    primary: {
      backgroundColor: Colors.primary,
      textColor: Colors.white,
      borderColor: Colors.primary,
    },
    secondary: {
      backgroundColor: Colors.secondary,
      textColor: Colors.white,
      borderColor: Colors.secondary,
    },
    outline: {
      backgroundColor: 'transparent',
      textColor: Colors.primary,
      borderColor: Colors.primary,
    },
    danger: {
      backgroundColor: Colors.error,
      textColor: Colors.white,
      borderColor: Colors.error,
    },
  };

  const config = sizeConfig[size];
  const vConfig = variantConfig[variant];

  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: vConfig.backgroundColor,
      borderWidth: 1,
      borderColor: vConfig.borderColor,
      borderRadius: 8,
      ...config,
    },
    text: {
      fontSize: config.fontSize,
      fontWeight: '600',
      color: vConfig.textColor,
    },
    disabled: {
      opacity: 0.5,
    },
    textColor: vConfig.textColor,
  });
};

export default CustomButton;
