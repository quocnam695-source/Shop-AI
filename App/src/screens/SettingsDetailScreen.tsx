import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors, Spacing, Typography } from '../constants';
import { CustomCard } from '../components';

const SettingsDetailScreen = () => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
    },
    section: {
      marginBottom: Spacing.lg,
    },
    sectionTitle: {
      ...Typography.body1,
      fontWeight: '600',
      color: Colors.text,
      marginBottom: Spacing.md,
    },
    content: {
      ...Typography.body2,
      color: Colors.textSecondary,
      lineHeight: 20,
    },
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy Settings</Text>
        <CustomCard>
          <Text style={styles.content}>
            Control who can see your profile and personal information.
          </Text>
        </CustomCard>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notification Settings</Text>
        <CustomCard>
          <Text style={styles.content}>
            Manage email and push notifications for orders, promotions, and updates.
          </Text>
        </CustomCard>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security</Text>
        <CustomCard>
          <Text style={styles.content}>
            Two-factor authentication, password management, and login history.
          </Text>
        </CustomCard>
      </View>
    </ScrollView>
  );
};

export default SettingsDetailScreen;
