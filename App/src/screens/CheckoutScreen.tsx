import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootState } from '../store';
import { clearCart } from '../store/cartSlice';
import { Colors, Spacing, Typography } from '../constants';
import { CustomCard } from '../components';

const CheckoutScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  // States cơ bản
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  // States MỚI: Phương thức thanh toán, Voucher, Giảm giá
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [voucherCode, setVoucherCode] = useState('');
  const [discount, setDiscount] = useState(0);

  // Tính toán tiền
  const subtotalVND = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const discountPercent = item.discount ? Number(item.discount) : 0;
      const priceAfterDiscountUSD = discountPercent > 0
        ? item.price * (1 - discountPercent / 100)
        : item.price;
      const priceVND = Math.round(priceAfterDiscountUSD * 25000);
      return sum + (priceVND * item.quantity);
    }, 0);
  }, [cartItems]);

  const shippingCostVND = 250000;
  // Tổng tiền = (Tạm tính + Phí ship) - Giảm giá
  const totalVND = subtotalVND + shippingCostVND - discount;

  // Xử lý áp dụng Voucher
  const handleApplyVoucher = () => {
    if (!voucherCode.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập mã giảm giá');
      return;
    }
    
    // Logic check voucher đơn giản (bạn có thể đổi mã tùy ý)
    if (voucherCode.toUpperCase() === 'GIAM50K') {
      setDiscount(50000);
      Alert.alert('Thành công', 'Đã áp dụng mã giảm giá 50.000₫!');
    } else {
      setDiscount(0);
      Alert.alert('Lỗi', 'Mã giảm giá không hợp lệ hoặc đã hết hạn.');
    }
  };

  // Xử lý điều hướng
  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Xác nhận đặt hàng
      dispatch(clearCart());
      Alert.alert("Đặt hàng thành công!", "Cảm ơn bạn đã mua sắm tại ShopAI.");
      navigation.navigate('Home');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* THANH TRẠNG THÁI BƯỚC */}
      <View style={styles.header}>
        <View style={styles.stepsRow}>
          {[1, 2, 3].map((num) => (
            <View key={num} style={styles.stepIndicator}>
              <View style={[styles.stepCircle, step >= num && styles.stepCircleActive]}>
                <Text style={[styles.stepNum, step >= num && styles.stepNumActive]}>{num}</Text>
              </View>
              {num < 3 && <View style={[styles.stepLine, step > num && styles.stepLineActive]} />}
            </View>
          ))}
        </View>
        <View style={styles.labelsRow}>
          <Text style={[styles.stepLabel, step >= 1 && styles.stepLabelActive]}>Địa chỉ</Text>
          <Text style={[styles.stepLabel, step >= 2 && styles.stepLabelActive]}>Thanh toán</Text>
          <Text style={[styles.stepLabel, step >= 3 && styles.stepLabelActive]}>Xác nhận</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* ================= BƯỚC 1: ĐỊA CHỈ ================= */}
        {step === 1 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Thông tin nhận hàng</Text>
            <CustomCard style={styles.cardPadding}>
              <Text style={styles.inputLabel}>Họ và tên</Text>
              <TextInput style={styles.input} placeholder="Nguyễn Văn A" value={fullName} onChangeText={setFullName} />

              <Text style={styles.inputLabel}>Số điện thoại</Text>
              <TextInput style={styles.input} placeholder="090xxxxxxx" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />

              <Text style={styles.inputLabel}>Địa chỉ chi tiết</Text>
              <TextInput style={styles.input} placeholder="Số nhà, tên đường..." value={address} onChangeText={setAddress} />
            </CustomCard>
          </View>
        )}

        {/* ================= BƯỚC 2: THANH TOÁN (ĐÃ CẬP NHẬT) ================= */}
        {step === 2 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Chọn phương thức thanh toán</Text>
            
            <TouchableOpacity 
              style={[styles.paymentOption, paymentMethod === 'cod' && styles.paymentOptionActive]}
              onPress={() => setPaymentMethod('cod')}
            >
              <Icon name="cash-outline" size={24} color={paymentMethod === 'cod' ? Colors.primary : Colors.gray500} />
              <Text style={styles.paymentOptionText}>Thanh toán khi nhận hàng (COD)</Text>
              {paymentMethod === 'cod' && <Icon name="checkmark-circle" size={24} color={Colors.primary} />}
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.paymentOption, paymentMethod === 'card' && styles.paymentOptionActive]}
              onPress={() => setPaymentMethod('card')}
            >
              <Icon name="card-outline" size={24} color={paymentMethod === 'card' ? Colors.primary : Colors.gray500} />
              <Text style={styles.paymentOptionText}>Thẻ tín dụng / Ghi nợ</Text>
              {paymentMethod === 'card' && <Icon name="checkmark-circle" size={24} color={Colors.primary} />}
            </TouchableOpacity>

            {paymentMethod === 'card' && (
              <CustomCard style={[styles.cardPadding, { marginTop: 15 }]}>
                <Text style={styles.inputLabel}>Số thẻ</Text>
                <TextInput style={styles.input} placeholder="1234 5678 9012 3456" keyboardType="numeric" />
                
                <View style={styles.row}>
                  <View style={{ flex: 1, marginRight: 10 }}>
                    <Text style={styles.inputLabel}>Hạn dùng</Text>
                    <TextInput style={styles.input} placeholder="MM/YY" keyboardType="numeric" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.inputLabel}>Mã CVV</Text>
                    <TextInput style={styles.input} placeholder="***" keyboardType="numeric" secureTextEntry />
                  </View>
                </View>
              </CustomCard>
            )}
          </View>
        )}

        {/* ================= BƯỚC 3: XÁC NHẬN (ĐÃ CẬP NHẬT) ================= */}
        {step === 3 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Kiểm tra đơn hàng</Text>
            {cartItems.map((item) => (
              <View key={item.id} style={styles.reviewItem}>
                <Image source={item.image} style={styles.reviewImg} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.reviewName}>{item.name}</Text>
                  <Text style={styles.reviewPrice}>Số lượng: x{item.quantity}</Text>
                </View>
              </View>
            ))}

            {/* PHẦN NHẬP VOUCHER MỚI */}
            <View style={styles.voucherContainer}>
              <TextInput 
                style={styles.voucherInput}
                placeholder="Nhập mã giảm giá (VD: GIAM50K)"
                value={voucherCode}
                onChangeText={setVoucherCode}
                autoCapitalize="characters"
              />
              <TouchableOpacity style={styles.applyButton} onPress={handleApplyVoucher}>
                <Text style={styles.applyButtonText}>Áp dụng</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* TỔNG KẾT TIỀN */}
        <View style={styles.summaryBox}>
          <View style={styles.summaryLine}>
            <Text style={styles.summaryLabel}>Tạm tính:</Text>
            <Text style={styles.summaryValue}>{subtotalVND.toLocaleString('vi-VN')}₫</Text>
          </View>
          <View style={styles.summaryLine}>
            <Text style={styles.summaryLabel}>Phí giao hàng:</Text>
            <Text style={styles.summaryValue}>{shippingCostVND.toLocaleString('vi-VN')}₫</Text>
          </View>
          
          {/* Hiện dòng giảm giá nếu có */}
          {discount > 0 && (
            <View style={styles.summaryLine}>
              <Text style={[styles.summaryLabel, { color: Colors.primary }]}>Giảm giá Voucher:</Text>
              <Text style={[styles.summaryValue, { color: Colors.primary }]}>-{discount.toLocaleString('vi-VN')}₫</Text>
            </View>
          )}

          <View style={styles.totalLine}>
            <Text style={styles.totalLabel}>Tổng cộng:</Text>
            <Text style={styles.totalValue}>{totalVND.toLocaleString('vi-VN')}₫</Text>
          </View>
        </View>

        {/* NÚT LIÊN HỆ HỖ TRỢ MỚI */}
        {step === 3 && (
          <TouchableOpacity 
            style={styles.supportButton}
            onPress={() => Alert.alert('Hỗ trợ', 'Đang kết nối tới nhân viên chăm sóc khách hàng...')}
          >
            <Icon name="chatbubbles-outline" size={20} color={Colors.primary} />
            <Text style={styles.supportText}>Cần hỗ trợ? Liên hệ với Shop</Text>
          </TouchableOpacity>
        )}
        
        {/* Khoảng trống để nút liên hệ không bị đè bởi footer */}
        <View style={{ height: 40 }} />
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <View style={styles.buttonRow}>
          <View style={styles.btnHalf}>
            <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
              <Text style={styles.backBtnText}>Quay lại</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.btnHalf}>
            <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
              <Text style={styles.nextBtnText}>{step === 3 ? "Đặt hàng" : "Tiếp theo"}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  header: { paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  stepsRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  stepIndicator: { flexDirection: 'row', alignItems: 'center' },
  stepCircle: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#EEE', justifyContent: 'center', alignItems: 'center' },
  stepCircleActive: { backgroundColor: Colors.primary },
  stepNum: { fontSize: 12, fontWeight: 'bold', color: '#999' },
  stepNumActive: { color: 'white' },
  stepLine: { width: 110, height: 2, backgroundColor: '#EEE', marginHorizontal: 5 },
  stepLineActive: { backgroundColor: Colors.primary },
  labelsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  stepLabel: { fontSize: 11, color: '#AAA' },
  stepLabelActive: { color: Colors.primary, fontWeight: 'bold' },
  content: { flex: 1, padding: Spacing.lg },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.text, marginBottom: 15 },
  cardPadding: { padding: 15 },
  inputLabel: { fontSize: 13, color: '#666', marginBottom: 5, fontWeight: '600' },
  input: { borderBottomWidth: 1, borderBottomColor: '#EEE', paddingVertical: 8, marginBottom: 20, fontSize: 15, color: '#333' },
  row: { flexDirection: 'row' },
  
  // Style cho Payment Methods
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    marginBottom: Spacing.sm,
  },
  paymentOptionActive: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(255, 114, 76, 0.05)', // Màu nền nhạt
  },
  paymentOptionText: {
    flex: 1,
    marginLeft: Spacing.sm,
    fontSize: 15,
    color: Colors.text,
    fontWeight: '500',
  },

  // Style cho phần Voucher
  voucherContainer: {
    flexDirection: 'row',
    marginTop: 15,
    alignItems: 'center',
  },
  voucherInput: {
    flex: 1,
    height: 45,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginRight: 10,
    backgroundColor: '#FAFAFA',
  },
  applyButton: {
    backgroundColor: Colors.primary,
    height: 45,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  applyButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  // Style cho nút Support
  supportButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
    padding: 10,
  },
  supportText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
    textDecorationLine: 'underline',
  },

  // Style Tổng kết tiền
  summaryBox: { paddingVertical: 20, borderTopWidth: 1, borderTopColor: '#F5F5F5', marginTop: 10 },
  summaryLine: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryLabel: { color: '#888' },
  summaryValue: { fontWeight: '600' },
  totalLine: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, borderTopWidth: 1, borderTopColor: '#F0F0F0', paddingTop: 10 },
  totalLabel: { fontSize: 18, fontWeight: 'bold' },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: Colors.primary },
  
  reviewItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, backgroundColor: '#F9F9F9', padding: 10, borderRadius: 8 },
  reviewImg: { width: 50, height: 50, borderRadius: 8, marginRight: 12, resizeMode: 'contain' },
  reviewName: { fontWeight: '600', fontSize: 14, flex: 1 },
  reviewPrice: { color: '#666', fontSize: 12 },
  
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: '#F0F0F0', backgroundColor: 'white' },
  buttonRow: { flexDirection: 'row', gap: 15 },
  btnHalf: { flex: 1 },
  backBtn: { height: 50, borderRadius: 10, borderWidth: 1.5, borderColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  backBtnText: { color: Colors.primary, fontWeight: 'bold' },
  nextBtn: { height: 50, borderRadius: 10, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  nextBtnText: { color: 'white', fontWeight: 'bold' },
});

export default CheckoutScreen;