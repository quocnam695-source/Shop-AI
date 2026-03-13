import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { updateProfile } from '../store/userSlice';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../constants';

const EditProfileScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const currentUser = useSelector((state: RootState) => state.user.currentUser);

  // Load dữ liệu hiện tại vào Form
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [avatar, setAvatar] = useState('');

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || '');
      setPhone(currentUser.phone || '');
      setAvatar(currentUser.avatar || 'https://cdn-icons-png.flaticon.com/512/149/149071.png');
    }
  }, [currentUser]);

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Lỗi', 'Tên không được để trống!');
      return;
    }
    // Cập nhật lên Redux
    dispatch(updateProfile({ name, phone, avatar }));
    Alert.alert('Thành công', 'Đã cập nhật thông tin hồ sơ!');
    navigation.goBack();
  };

  const handleChangeAvatar = () => {
    // Vì đang giả lập, ta sẽ đổi sang 1 avatar ngẫu nhiên khác
    const randomAvatars = [
      'https://cdn-icons-png.flaticon.com/512/4140/4140048.png',
      'https://cdn-icons-png.flaticon.com/512/4140/4140037.png',
      'https://cdn-icons-png.flaticon.com/512/4139/4139981.png'
    ];
    const newAvatar = randomAvatars[Math.floor(Math.random() * randomAvatars.length)];
    setAvatar(newAvatar);
  };

  return (
    <View style={styles.container}>
      <View style={styles.avatarSection}>
        <Image source={{ uri: avatar }} style={styles.avatarImage} />
        <TouchableOpacity style={styles.cameraBtn} onPress={handleChangeAvatar}>
          <Icon name="camera" size={20} color="white" />
        </TouchableOpacity>
        <Text style={{ marginTop: 10, color: '#666', fontSize: 13 }}>Nhấn vào biểu tượng máy ảnh để đổi avatar ngẫu nhiên</Text>
      </View>

      <View style={styles.formSection}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Họ và tên</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nhập tên của bạn" />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email (Không thể thay đổi)</Text>
          <TextInput style={[styles.input, { backgroundColor: '#EFEFEF', color: '#888' }]} value={currentUser?.email || ''} editable={false} />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Số điện thoại</Text>
          <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Nhập số điện thoại" keyboardType="phone-pad" />
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backBtnText}>Quay lại</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveBtnText}>Lưu thay đổi</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  avatarSection: { alignItems: 'center', paddingVertical: 30, backgroundColor: '#F9F9F9' },
  avatarImage: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: Colors.primary },
  cameraBtn: { position: 'absolute', bottom: 50, right: '35%', backgroundColor: Colors.primary, width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: 'white' },
  formSection: { padding: 20 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, color: '#555', marginBottom: 8, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#DDD', padding: 12, borderRadius: 8, fontSize: 16 },
  buttonRow: { flexDirection: 'row', gap: 15, marginTop: 20 },
  backBtn: { flex: 1, height: 50, borderRadius: 8, borderWidth: 1, borderColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  backBtnText: { color: Colors.primary, fontWeight: 'bold', fontSize: 16 },
  saveBtn: { flex: 1, height: 50, borderRadius: 8, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  saveBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});

export default EditProfileScreen;