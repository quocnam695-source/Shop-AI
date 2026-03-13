import React from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Colors, Spacing, Typography } from '../constants';
import { CustomCard, CustomBadge } from '../components';

const OrderTrackingScreen = () => {
  const route = useRoute<any>();
  const orderId = route.params?.orderId;

  const trackingSteps = [
    { status: 'confirmed', label: 'Order Confirmed', date: '2026-01-20 10:00 AM', completed: true },
    { status: 'processing', label: 'Processing', date: '2026-01-20 02:00 PM', completed: true },
    { status: 'shipped', label: 'Shipped', date: '2026-01-21 09:00 AM', completed: true },
    { status: 'in-transit', label: 'In Transit', date: 'Expected Jan 25', completed: false },
    { status: 'delivered', label: 'Delivered', date: 'Expected Jan 28', completed: false },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
    },
    content: {
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
    },
    title: {
      ...Typography.heading3,
      color: Colors.text,
      marginBottom: Spacing.lg,
    },
    timeline: {
      paddingLeft: Spacing.lg,
    },
    timelineItem: {
      flexDirection: 'row',
      marginBottom: Spacing.lg,
    },
    timelineMarker: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 3,
      marginRight: Spacing.md,
      marginTop: Spacing.xs,
      borderColor: Colors.primary,
      backgroundColor: Colors.white,
    },
    timelineMarkerCompleted: {
      backgroundColor: Colors.primary,
      borderColor: Colors.primary,
    },
    timelineConnector: {
      position: 'absolute',
      left: 9,
      top: 20,
      width: 2,
      height: 60,
      backgroundColor: Colors.primary,
    },
    timelineConnectorInactive: {
      backgroundColor: Colors.border,
    },
    timelineContent: {
      flex: 1,
    },
    timelineLabel: {
      ...Typography.body1,
      fontWeight: '600',
      color: Colors.text,
      marginBottom: Spacing.xs,
    },
    timelineDate: {
      ...Typography.caption,
      color: Colors.textSecondary,
    },
    statusInfo: {
      marginTop: Spacing.lg,
    },
    infoCard: {
      marginBottom: Spacing.md,
    },
    infoTitle: {
      ...Typography.body2,
      fontWeight: '600',
      color: Colors.text,
      marginBottom: Spacing.sm,
    },
    infoText: {
      ...Typography.body2,
      color: Colors.textSecondary,
    },
  });

  const currentStatus = trackingSteps.find(step => !step.completed);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Order Tracking</Text>

          <View style={styles.timeline}>
            {trackingSteps.map((step, index) => (
              <View key={step.status} style={styles.timelineItem}>
                {index < trackingSteps.length - 1 && (
                  <View
                    style={[
                      styles.timelineConnector,
                      !step.completed && styles.timelineConnectorInactive,
                    ]}
                  />
                )}
                <View
                  style={[
                    styles.timelineMarker,
                    step.completed && styles.timelineMarkerCompleted,
                  ]}
                />
                <View style={styles.timelineContent}>
                  <Text style={styles.timelineLabel}>{step.label}</Text>
                  <Text style={styles.timelineDate}>{step.date}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.statusInfo}>
            <CustomCard style={styles.infoCard}>
              <Text style={styles.infoTitle}>Current Status</Text>
              <Text style={styles.infoText}>
                {currentStatus?.label || 'Delivered'}
              </Text>
            </CustomCard>

            <CustomCard>
              <Text style={styles.infoTitle}>Shipment Details</Text>
              <Text style={styles.infoText}>
                📦 Carrier: Express Shipping
              </Text>
              <Text style={[styles.infoText, { marginTop: Spacing.sm }]}>
                🔗 Tracking: SHP-123456789
              </Text>
            </CustomCard>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default OrderTrackingScreen;
