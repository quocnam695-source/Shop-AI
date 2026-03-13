import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Colors, Spacing, Typography, MOCK_PRODUCTS } from '../constants';
import { CustomCard, CustomBadge } from '../components';

const OrderDetailScreen = () => {
  const route = useRoute<any>();
  const orderId = route.params?.orderId;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
    },
    content: {
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
    },
    sectionTitle: {
      ...Typography.body1,
      fontWeight: '600',
      color: Colors.text,
      marginBottom: Spacing.md,
    },
    card: {
      marginBottom: Spacing.lg,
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
  });

  const mockOrderItems = MOCK_PRODUCTS.slice(0, 2);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Order Information</Text>
        <CustomCard style={styles.card}>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Order Number:</Text>
            <Text style={styles.value}>#ORD-001</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Date:</Text>
            <Text style={styles.value}>2026-01-20</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Status:</Text>
            <CustomBadge label="Delivered" variant="success" />
          </View>
        </CustomCard>

        <Text style={styles.sectionTitle}>Items</Text>
        {mockOrderItems.map((item, index) => (
          <CustomCard key={index} style={styles.card}>
            <Text style={{ ...Typography.body2, fontWeight: '600', marginBottom: Spacing.sm }}>
              {item.name}
            </Text>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Price:</Text>
              <Text style={styles.value}>{(item.price * 25000).toLocaleString('vi-VN')}₫</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Quantity:</Text>
              <Text style={styles.value}>1</Text>
            </View>
          </CustomCard>
        ))}

        <Text style={styles.sectionTitle}>Shipping Address</Text>
        <CustomCard style={styles.card}>
          <Text style={{ ...Typography.body2, marginBottom: Spacing.sm }}>
            📍 123 React Street
          </Text>
          <Text style={styles.label}>AI City, CA 94000</Text>
        </CustomCard>

        <Text style={styles.sectionTitle}>Price Summary</Text>
        <CustomCard>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Subtotal:</Text>
            <Text style={styles.value}>$599.99</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Shipping:</Text>
            <Text style={styles.value}>$10.00</Text>
          </View>
          <View style={[styles.detailRow, { paddingTopSpacing: Spacing.md, borderTopWidth: 1, borderTopColor: Colors.divider, marginTop: Spacing.md, paddingTop: Spacing.md }]}>
            <Text style={{ ...styles.label, fontWeight: '600' }}>Total:</Text>
            <Text style={{ ...styles.value, fontSize: 16, color: Colors.primary }}>
              $609.99
            </Text>
          </View>
        </CustomCard>
      </View>
    </ScrollView>
  );
};

export default OrderDetailScreen;
