import React, { useMemo } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  AccessibilityRole,
} from 'react-native';
import { Colors, Spacing, Typography } from '../constants';

interface CustomInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
  testID?: string;
  accessibilityLabel?: string;
}

const CustomInput = React.memo((props: CustomInputProps) => {
  const {
    label,
    error,
    helperText,
    icon,
    containerStyle,
    placeholderTextColor = Colors.gray500,
    ...inputProps
  } = props;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          marginBottom: Spacing.md,
        },
        label: {
          ...Typography.label,
          color: Colors.text,
          marginBottom: Spacing.xs,
        },
        inputContainer: {
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: error ? Colors.error : Colors.border,
          borderRadius: 8,
          backgroundColor: Colors.white,
          paddingHorizontal: Spacing.md,
        },
        input: {
          flex: 1,
          ...Typography.body2,
          color: Colors.text,
          paddingVertical: Spacing.md,
          paddingHorizontal: Spacing.xs,
        },
        errorText: {
          ...Typography.caption,
          color: Colors.error,
          marginTop: Spacing.xs,
        },
        helperText: {
          ...Typography.caption,
          color: Colors.textSecondary,
          marginTop: Spacing.xs,
        },
      }),
    [error]
  );

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputContainer}>
        {icon && icon}
        <TextInput
          style={styles.input}
          placeholderTextColor={placeholderTextColor}
          {...inputProps}
          accessible
          accessibilityRole="search"
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
      {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
    </View>
  );
});

CustomInput.displayName = 'CustomInput';

export default CustomInput;
