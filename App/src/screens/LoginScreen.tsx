import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Text,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { login, register } from '../store/userSlice'; // Import action mới
import { CustomButton } from '../components';
import { CustomInput } from '../components';
import { Colors, Spacing, Typography } from '../constants';

interface LoginScreenProps {
  navigation: any;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  // Lấy danh sách tài khoản đã đăng ký từ Redux
  const usersList = useSelector((state: RootState) => state.user.usersList);

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateEmail = (email: string) => {
    const emailRegex = /\S+@\S+\.\S+/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string) => {
    return password.length >= 6;
  };

  // --- XỬ LÝ ĐĂNG NHẬP ---
  const handleLogin = async () => {
    const newErrors: { [key: string]: string } = {};

    if (!email.trim()) newErrors.email = 'Email không được để trống';
    else if (!validateEmail(email)) newErrors.email = 'Email không hợp lệ';

    if (!password.trim()) newErrors.password = 'Mật khẩu không được để trống';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // KIỂM TRA TÀI KHOẢN TRONG DANH SÁCH ĐÃ ĐĂNG KÝ
      const existingUser = usersList.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (existingUser) {
        dispatch(login(existingUser)); // Đăng nhập thành công
        Alert.alert('Thành công', `Chào mừng ${existingUser.name} quay lại!`, [
          { text: 'OK', onPress: () => navigation.navigate('ProfileMain') },
        ]);
      } else {
        Alert.alert('Lỗi', 'Email không tồn tại hoặc sai mật khẩu!');
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Đăng nhập thất bại. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  // --- XỬ LÝ ĐĂNG KÝ ---
  const handleRegister = async () => {
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) newErrors.name = 'Tên không được để trống';
    
    if (!email.trim()) newErrors.email = 'Email không được để trống';
    else if (!validateEmail(email)) newErrors.email = 'Email không hợp lệ';

    if (!password.trim()) newErrors.password = 'Mật khẩu không được để trống';
    else if (!validatePassword(password)) newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự';

    if (!confirmPassword.trim()) newErrors.confirmPassword = 'Vui lòng xác nhận mật khẩu';
    else if (password !== confirmPassword) newErrors.confirmPassword = 'Mật khẩu không khớp';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // KIỂM TRA XEM EMAIL ĐÃ TỒN TẠI CHƯA
      const isEmailExist = usersList.find((u) => u.email.toLowerCase() === email.toLowerCase());
      
      if (isEmailExist) {
        Alert.alert('Lỗi', 'Email này đã được đăng ký!');
        setLoading(false);
        return;
      }

      // TẠO TÀI KHOẢN MỚI VÀ LƯU VÀO REDUX
      const newUserData = {
        id: Date.now().toString(),
        name: name,
        email: email.toLowerCase(),
        password: password, // Lưu pass để lát so sánh đăng nhập
        phone: '',
        avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        address: '',
      };

      dispatch(register(newUserData));
      Alert.alert('Thành công', 'Tạo tài khoản thành công!', [
        { text: 'OK', onPress: () => navigation.navigate('ProfileMain') },
      ]);
    } catch (error) {
      Alert.alert('Lỗi', 'Tạo tài khoản thất bại. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const handleSwitch = () => {
    setIsLogin(!isLogin);
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setName('');
    setErrors({});
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            {isLogin ? '🔐 Đăng Nhập' : '📝 Tạo Tài Khoản'}
          </Text>
          <Text style={styles.subtitle}>
            {isLogin ? 'Chào mừng quay lại!' : 'Tham gia cộng đồng ShopAI'}
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {!isLogin && (
            <CustomInput
              label="Tên Đầy Đủ"
              placeholder="Nhập tên của bạn"
              value={name}
              onChangeText={setName}
              error={errors.name}
            />
          )}

          <CustomInput
            label="Email"
            placeholder="example@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            error={errors.email}
            autoCapitalize="none"
          />

          <CustomInput
            label="Mật Khẩu"
            placeholder="Nhập mật khẩu"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password}
          />

          {!isLogin && (
            <CustomInput
              label="Xác Nhận Mật Khẩu"
              placeholder="Xác nhận mật khẩu"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              error={errors.confirmPassword}
            />
          )}

          {isLogin && (
            <TouchableOpacity style={styles.forgotContainer}>
              <Text style={styles.forgotText}>Quên mật khẩu?</Text>
            </TouchableOpacity>
          )}

          {/* Submit Button */}
          <CustomButton
            title={isLogin ? 'Đăng Nhập' : 'Tạo Tài Khoản'}
            onPress={isLogin ? handleLogin : handleRegister}
            variant="primary"
            size="large"
            fullWidth
            loading={loading}
            style={styles.submitButton}
          />

          <View style={styles.switchContainer}>
            <Text style={styles.switchText}>
              {isLogin ? 'Chưa có tài khoản? ' : 'Đã có tài khoản? '}
            </Text>
            <TouchableOpacity onPress={handleSwitch}>
              <Text style={styles.switchLink}>
                {isLogin ? 'Đăng Ký' : 'Đăng Nhập'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>hoặc</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialContainer}>
          <TouchableOpacity style={styles.socialButton}>
            <Text style={styles.socialButtonText}>👨‍💻 Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Text style={styles.socialButtonText}>📱 Facebook</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  header: {
    marginBottom: Spacing.xxl,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  form: {
    marginBottom: Spacing.xl,
  },
  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  forgotText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  submitButton: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  switchText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  switchLink: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  dividerText: {
    marginHorizontal: Spacing.md,
    color: Colors.textSecondary,
    fontSize: 12,
  },
  socialContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  socialButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.background,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  socialButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
  },
});