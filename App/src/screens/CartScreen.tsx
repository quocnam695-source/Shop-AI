import React, { useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { RootState } from '../store';
import { removeFromCart, updateQuantity } from '../store/cartSlice';
import { Colors, Spacing, Typography } from '../constants';
import { CustomButton, CustomCard, EmptyState } from '../components';

const CartScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  // --- HÀM TÍNH GIÁ ĐÃ GIẢM (VND) CHUẨN XÁC ĐẾN TỪNG ĐỒNG ---
  const getSingleItemPriceVND = (item: any) => {
    const discountPercent = item.discount ? Number(item.discount) : 0;
    const priceAfterDiscountUSD = discountPercent > 0 
      ? item.price * (1 - discountPercent / 100) 
      : item.price;
    return Math.round(priceAfterDiscountUSD * 25000);
  };

  // --- TỰ TÍNH TỔNG TIỀN (KHÔNG DÙNG cartTotal TỪ REDUX ĐỂ TRÁNH SAI LỆCH) ---
  const subtotalVND = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      return sum + (getSingleItemPriceVND(item) * item.quantity);
    }, 0);
  }, [cartItems]);

  const shippingFeeVND = 250000; // Phí giao hàng cố định
  const totalVND = subtotalVND + shippingFeeVND;

  const handleRemove = useCallback((id: string) => {
    dispatch(removeFromCart(id));
  }, [dispatch]);

  const handleQuantityChange = useCallback((id: string, quantity: number) => {
    dispatch(updateQuantity({ id, quantity }));
  }, [dispatch]);

  if (cartItems.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState
          title="Giỏ hàng trống"
          description="Hãy chọn sản phẩm bạn yêu thích"
          buttonText="Tiếp tục mua sắm"
          onButtonPress={() => navigation.navigate('Home')}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const itemPriceVND = getSingleItemPriceVND(item);
          return (
            <CustomCard style={{ marginBottom: Spacing.md }}>
              <View style={styles.cartItem}>
                <Image source={item.image} style={styles.image} />
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
                  <Text style={styles.itemPrice}>{itemPriceVND.toLocaleString('vi-VN')}₫</Text>
                  <View style={styles.actionRow}>
                    <View style={styles.quantityContainer}>
                      <TouchableOpacity style={styles.qBtn} onPress={() => handleQuantityChange(item.id, Math.max(1, item.quantity - 1))}>
                        <Text style={styles.qText}>−</Text>
                      </TouchableOpacity>
                      <Text style={styles.qCount}>{item.quantity}</Text>
                      <TouchableOpacity style={styles.qBtn} onPress={() => handleQuantityChange(item.id, item.quantity + 1)}>
                        <Text style={styles.qText}>+</Text>
                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={() => handleRemove(item.id)}>
                      <Text style={styles.removeText}>Xóa</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </CustomCard>
          );
        }}
      />

      {/* FOOTER THANH TOÁN */}
      <View style={styles.footer}>
        <View style={styles.summaryRow}>
          <Text style={styles.label}>Tạm tính:</Text>
          <Text style={styles.value}>{subtotalVND.toLocaleString('vi-VN')}₫</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.label}>Giao hàng:</Text>
          <Text style={styles.value}>{shippingFeeVND.toLocaleString('vi-VN')}₫</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Tổng cộng:</Text>
          <Text style={styles.totalValue}>{totalVND.toLocaleString('vi-VN')}₫</Text>
        </View>
        
        {/* NÚT ĐIỀU HƯỚNG SANG TRANG THANH TOÁN */}
        <CustomButton 
          title="Thanh toán" 
          onPress={() => navigation.navigate('Checkout')} 
          variant="primary" 
          fullWidth 
        />
        
        {/* NÚT QUAY LẠI TRANG CHỦ */}
        <TouchableOpacity 
          style={styles.continueBtn} 
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.continueText}>Tiếp tục mua sắm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  listContent: { padding: Spacing.md },
  cartItem: { flexDirection: 'row' },
  image: { width: 90, height: 90, borderRadius: 8, backgroundColor: Colors.gray100, marginRight: Spacing.md, resizeMode: 'contain' },
  itemDetails: { flex: 1, justifyContent: 'space-between' },
  itemName: { ...Typography.body1, fontWeight: '600', color: Colors.text },
  itemPrice: { ...Typography.body1, fontWeight: '700', color: Colors.primary },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.gray100, borderRadius: 8, width: 100 },
  qBtn: { flex: 1, paddingVertical: 6, alignItems: 'center' },
  qText: { fontSize: 18, fontWeight: 'bold' },
  qCount: { fontWeight: '700', minWidth: 20, textAlign: 'center' },
  removeText: { color: Colors.error, fontWeight: '600' },
  footer: { padding: Spacing.lg, backgroundColor: Colors.white, borderTopWidth: 1, borderTopColor: Colors.border },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  label: { color: Colors.textSecondary },
  value: { fontWeight: '600' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, marginBottom: 16, paddingTop: 8, borderTopWidth: 1, borderTopColor: Colors.border },
  totalLabel: { ...Typography.heading4, fontWeight: 'bold' },
  totalValue: { ...Typography.heading4, color: Colors.primary, fontWeight: 'bold' },
  continueBtn: { alignItems: 'center', marginTop: 12, paddingVertical: 12, borderWidth: 1, borderColor: Colors.primary, borderRadius: 8 },
  continueText: { color: Colors.primary, fontWeight: 'bold' },
});

export default CartScreen;