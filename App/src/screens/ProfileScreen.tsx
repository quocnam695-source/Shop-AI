import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Modal,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors, Spacing, Typography } from '../constants';

const ProfileScreen = () => {
  // --- 1. KHAI BÁO HOOK Ở ĐẦU HÀM (FIX LỖI RENDER) ---
  const navigation = useNavigation<any>();
  const [modalVisible, setModalVisible] = useState(false);

  // Dữ liệu người dùng mẫu
  const user = {
    name: 'Người Dùng',
    email: 'An@gmail.com',
    avatar: 'https://i.pravatar.cc/300'
  };

  // Component phụ cho từng dòng menu
  const MenuItem = ({ icon, title, onPress, textColor = Colors.text }: any) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuLeft}>
        <Icon name={icon} size={22} color={textColor === Colors.text ? Colors.gray500 : textColor} />
        <Text style={[styles.menuTitle, { color: textColor }]}>{title}</Text>
      </View>
      <Icon name="chevron-forward" size={18} color={Colors.gray400} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* --- 2. HEADER: THÔNG TIN CÁ NHÂN & NÚT SỬA --- */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
            <View>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
            </View>
          </View>
          
          {/* NÚT CHỈNH SỬA (CÂY BÚT) - ĐÃ KÍCH HOẠT */}
          <TouchableOpacity 
            style={styles.editBtn} 
            onPress={() => navigation.navigate('EditProfile')}
          >
            <Icon name="create-outline" size={24} color="#FF6F3C" />
          </TouchableOpacity>
        </View>

        {/* --- 3. DANH MỤC TÀI KHOẢN --- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tài khoản của tôi</Text>
          <MenuItem 
            icon="bag-handle-outline" 
            title="Đơn hàng của tôi" 
            onPress={() => navigation.navigate('OrderHistory')} 
          />
          <MenuItem 
            icon="heart-outline" 
            title="Sản phẩm yêu thích" 
            onPress={() => navigation.navigate('Favorites')} 
          />
          <MenuItem 
            icon="location-outline" 
            title="Địa chỉ giao hàng" 
            onPress={() => navigation.navigate('Address')} 
          />
        </View>

        {/* --- 4. CÀI ĐẶT HỆ THỐNG --- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cài đặt hệ thống</Text>
          <MenuItem icon="notifications-outline" title="Thông báo" onPress={() => {}} />
          <MenuItem icon="shield-checkmark-outline" title="Bảo mật & Quyền riêng tư" onPress={() => {}} />
          <MenuItem icon="language-outline" title="Ngôn ngữ" onPress={() => {}} />
        </View>

        {/* --- 5. HỖ TRỢ --- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hỗ trợ</Text>
          <MenuItem icon="help-circle-outline" title="Trung tâm trợ giúp" onPress={() => {}} />
          <MenuItem icon="information-circle-outline" title="Về ShopAI" onPress={() => {}} />
        </View>

        {/* NÚT ĐĂNG XUẤT */}
        <TouchableOpacity 
          style={styles.btnLogout} 
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.btnLogoutText}>Đăng xuất</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Phiên bản 1.0.0 (ShopAI)</Text>
      </ScrollView>

      {/* MODAL XÁC NHẬN ĐĂNG XUẤT */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Icon name="log-out-outline" size={50} color="#FF3B30" />
            <Text style={styles.modalTitle}>Đăng xuất?</Text>
            <Text style={styles.modalSub}>Bạn có chắc chắn muốn thoát tài khoản?</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.modalBtnCancel}>
                <Text style={styles.cancelText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.modalBtnConfirm}>
                <Text style={styles.confirmText}>Xác nhận</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    padding: 25, 
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0'
  },
  userInfo: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 65, height: 65, borderRadius: 35, marginRight: 15, backgroundColor: Colors.gray100 },
  userName: { fontSize: 20, fontWeight: 'bold', color: Colors.text },
  userEmail: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  editBtn: { padding: 8 },
  section: { backgroundColor: '#fff', marginTop: 15, paddingHorizontal: 16, borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#F0F0F0' },
  sectionTitle: { fontSize: 13, fontWeight: 'bold', color: '#BBB', marginTop: 15, marginBottom: 10, textTransform: 'uppercase' },
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingVertical: 15, 
    borderBottomWidth: 0.5, 
    borderBottomColor: '#F0F0F0' 
  },
  menuLeft: { flexDirection: 'row', alignItems: 'center' },
  menuTitle: { fontSize: 15, color: Colors.text, marginLeft: 15, fontWeight: '500' },
  btnLogout: { margin: 30, backgroundColor: '#FFF', padding: 15, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#FF3B3010' },
  btnLogoutText: { color: '#FF3B30', fontSize: 16, fontWeight: 'bold' },
  versionText: { textAlign: 'center', color: '#CCC', fontSize: 12, marginBottom: 30 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#fff', borderRadius: 20, padding: 25, width: '85%', alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginTop: 15, color: Colors.text },
  modalSub: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center', marginTop: 10 },
  modalButtons: { flexDirection: 'row', marginTop: 25, gap: 12 },
  modalBtnCancel: { flex: 1, padding: 15, borderRadius: 12, backgroundColor: '#F5F5F5', alignItems: 'center' },
  modalBtnConfirm: { flex: 1, padding: 15, borderRadius: 12, backgroundColor: '#FF3B30', alignItems: 'center' },
  cancelText: { fontWeight: 'bold', color: '#666' },
  confirmText: { fontWeight: 'bold', color: '#fff' },
});

export default ProfileScreen;