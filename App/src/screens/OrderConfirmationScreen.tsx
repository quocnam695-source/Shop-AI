import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing, Typography } from '../constants';
import { CustomButton, CustomCard } from '../components';

const OrderConfirmationScreen = () => {
  const navigation = useNavigation<any>();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
      justifyContent: 'center',
      paddingHorizontal: Spacing.lg,
    },
    content: {
      alignItems: 'center',
    },
    successIcon: {
      fontSize: 80,
      marginBottom: Spacing.lg,
    },
    title: {
      ...Typography.heading2,
      color: Colors.success,
      marginBottom: Spacing.md,
      textAlign: 'center',
    },
    description: {
      ...Typography.body2,
      color: Colors.textSecondary,
      marginBottom: Spacing.lg,
      textAlign: 'center',
    },
    card: {
      marginBottom: Spacing.lg,
      width: '100%',
    },
    detailRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: Spacing.sm,
    },
    label: {
      ...Typography.body2,
      color: Colors.textSecondary,
    },
    value: {
      ...Typography.body2,
      fontWeight: '600',
      color: Colors.text,
    },
    buttonContainer: {
      gap: Spacing.md,
      width: '100%',
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.content}>
          <Text style={styles.successIcon}>✓</Text>
          <Text style={styles.title}>Order Confirmed!</Text>
          <Text style={styles.description}>
            Your order has been successfully placed. You will receive a confirmation
            email shortly.
          </Text>

          <CustomCard style={styles.card}>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Order Number:</Text>
              <Text style={styles.value}>#ORD-12345</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Order Date:</Text>
              <Text style={styles.value}>Jan 23, 2026</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Estimated Delivery:</Text>
              <Text style={styles.value}>Jan 28 - Jan 30</Text>
            </View>
          </CustomCard>

          <View style={styles.buttonContainer}>
            <CustomButton
              title="Track Order"
              onPress={() =>
                navigation.navigate('OrderHistory')
              }
              variant="primary"
              fullWidth
            />
            <CustomButton
              title="Continue Shopping"
              onPress={() =>
                navigation.navigate('Home')
              }
              variant="outline"
              fullWidth
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default OrderConfirmationScreen;
