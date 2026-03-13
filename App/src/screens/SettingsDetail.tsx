import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const SettingsDetail = ({ navigation }: any) => {
  return (
    <View style={styles.center}>
      <Text>Đây là màn hình Cài đặt chi tiết</Text>
      <Button title="Quay lại" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});

export default SettingsDetail;