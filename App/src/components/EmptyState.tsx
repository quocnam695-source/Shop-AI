import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Colors, Spacing, Typography } from '../constants';
import CustomButton from './CustomButton';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  buttonText?: string;
  onButtonPress?: () => void;
}

const EmptyState = React.memo((props: EmptyStateProps) => {
  const { icon, title, description, buttonText, onButtonPress } = props;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: Spacing.lg,
      backgroundColor: Colors.background,
    },
    iconContainer: {
      marginBottom: Spacing.lg,
    },
    title: {
      ...Typography.heading3,
      color: Colors.text,
      marginBottom: Spacing.sm,
      textAlign: 'center',
    },
    description: {
      ...Typography.body2,
      color: Colors.textSecondary,
      marginBottom: Spacing.lg,
      textAlign: 'center',
    },
  });

  return (
    <View style={styles.container}>
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Text style={styles.title}>{title}</Text>
      {description && <Text style={styles.description}>{description}</Text>}
      {buttonText && onButtonPress && (
        <CustomButton
          title={buttonText}
          onPress={onButtonPress}
          variant="primary"
        />
      )}
    </View>
  );
});

EmptyState.displayName = 'EmptyState';

export default EmptyState;
