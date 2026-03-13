import React, { useMemo } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Spacing, BorderRadius } from '../constants';

interface CustomCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  elevated?: boolean;
  padding?: number;
  borderRadius?: number;
}

const CustomCard = React.memo((props: CustomCardProps) => {
  const {
    children,
    style,
    elevated = false,
    padding = Spacing.md,
    borderRadius: radius = BorderRadius.md,
  } = props;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        card: {
          backgroundColor: Colors.white,
          borderRadius: radius,
          padding,
          shadowColor: Colors.black,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: elevated ? 0.1 : 0.05,
          shadowRadius: elevated ? 8 : 4,
          elevation: elevated ? 5 : 2,
        },
      }),
    [elevated, padding, radius]
  );

  return <View style={[styles.card, style]}>{children}</View>;
});

CustomCard.displayName = 'CustomCard';

export default CustomCard;
