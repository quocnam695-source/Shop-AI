import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootState } from '../store';
import { logout } from '../store/userSlice';
import { Colors, Spacing, Typography } from '../constants';
import {
  CustomButton,
  CustomCard,
  CustomAvatar,
  EmptyState,
} from '../components';

const ProfileScreenUpdated = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  
  // CHỈ LẤY CURRENT USER TỪ REDUX
  const user = useSelector((state: RootState) => state.user.currentUser);

  const handleLogout = () => {
    Alert.alert('Đăng xuất', 'Bạn có chắc chắn muốn đăng xuất không?', [
      { text: 'Hủy', style: 'cancel' },
      { 
        text: 'Đăng xuất', 
        style: 'destructive', 
        onPress: () => dispatch(logout()) 
      },
    ]);
  };

  // NẾU KHÔNG CÓ USER -> CHƯA ĐĂNG NHẬP -> HIỆN NÚT BẮT ĐĂNG NHẬP
  if (!user) {
    return (
      <View style={styles.container}>
        <EmptyState
          title="Chào mừng bạn đến với ShopAI"
          description="Vui lòng đăng nhập để xem hồ sơ và quản lý đơn hàng của bạn."
          buttonText="Đăng nhập ngay"
          onButtonPress={() => navigation.navigate('Login')}
        />
      </View>
    );
  }

  // NẾU ĐÃ CÓ USER -> HIỆN GIAO DIỆN HỒ SƠ
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header hồ sơ */}
      <View style={styles.profileHeader}>
        <View style={styles.profileInfo}>
          <CustomAvatar
            source={user?.avatar ? { uri: user.avatar } : undefined}
            name={user?.name || 'User'}
            size={80}
          />
          <View style={styles.userDetails}>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.editButton} 
            onPress={() => navigation.navigate('EditProfile')}
          >
            <Icon name="create-outline" size={24} color={Colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Menu cài đặt */}
      <View style={styles.menuContainer}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tài khoản của tôi</Text>
          <CustomCard padding={0}>
            <MenuOption 
              icon="bag-handle-outline" 
              label="Đơn hàng của tôi" 
              onPress={() => navigation.navigate('OrderHistory')} 
            />
            <MenuOption 
              icon="heart-outline" 
              label="Sản phẩm yêu thích" 
              onPress={() => navigation.navigate('Favorites')} 
            />
            <MenuOption 
              icon="location-outline" 
              label="Địa chỉ giao hàng" 
              onPress={() => {}} 
            />
          </CustomCard>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cài đặt hệ thống</Text>
          <CustomCard padding={0}>
            <MenuOption 
              icon="notifications-outline" 
              label="Thông báo" 
              onPress={() => {}} 
            />
            <MenuOption 
              icon="shield-checkmark-outline" 
              label="Bảo mật & Quyền riêng tư" 
              onPress={() => navigation.navigate('SettingsDetail')} 
            />
            <MenuOption 
              icon="language-outline" 
              label="Ngôn ngữ" 
              onPress={() => {}} 
            />
          </CustomCard>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hỗ trợ</Text>
          <CustomCard padding={0}>
            <MenuOption 
              icon="help-circle-outline" 
              label="Trung tâm trợ giúp" 
              onPress={() => {}} 
            />
            <MenuOption 
              icon="information-circle-outline" 
              label="Về ShopAI" 
              onPress={() => {}} 
            />
          </CustomCard>
        </View>

        <TouchableOpacity 
          style={[styles.menuItem, styles.logoutItem]} 
          onPress={handleLogout}
        >
          <Icon name="log-out-outline" size={22} color={Colors.error} />
          <Text style={[styles.menuItemLabel, { color: Colors.error }]}>Đăng xuất</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

// Component phụ cho từng dòng Menu
const MenuOption = ({ icon, label, onPress }: any) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={styles.menuIconContainer}>
      <Icon name={icon} size={22} color={Colors.gray700} />
    </View>
    <Text style={styles.menuItemLabel}>{label}</Text>
    <Icon name="chevron-forward" size={18} color={Colors.gray400} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  profileHeader: {
    padding: Spacing.lg,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userDetails: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  userName: {
    ...Typography.heading4,
    color: Colors.text,
  },
  userEmail: {
    ...Typography.body2,
    color: Colors.textSecondary,
  },
  editButton: {
    padding: Spacing.sm,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContainer: {
    padding: Spacing.md,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.label,
    color: Colors.gray600,
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
    textTransform: 'uppercase',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
  },
  menuIconContainer: {
    width: 32,
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  menuItemLabel: {
    ...Typography.body1,
    color: Colors.text,
    flex: 1,
  },
  logoutItem: {
    marginTop: Spacing.md,
    marginBottom: Spacing.xxl,
    borderRadius: 12,
    borderBottomWidth: 0,
    justifyContent: 'center',
    backgroundColor: Colors.error + '10', 
  },
});

export default ProfileScreenUpdated;