import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import Icon from 'react-native-vector-icons/Ionicons';
import { addToCart } from '../store/cartSlice';
import { Colors, Spacing, Typography, MOCK_PRODUCTS } from '../constants';
import { CustomButton, CustomCard, CustomBadge } from '../components';

const ProductDetailScreen = () => {
  // 1. TẤT CẢ CÁC HOOK PHẢI ĐẶT TRÊN CÙNG
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);

  const productId = route.params?.productId;
  const product = MOCK_PRODUCTS.find((p) => p.id === productId);

  // 2. LOGIC TÍNH TOÁN BIỂU ĐỒ SAO DỰA TRÊN DATA THẬT
  const ratingStats = useMemo(() => {
    const stats = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    if (!product?.reviewsList) return stats;

    product.reviewsList.forEach((rev: any) => {
      const r = Math.round(rev.rating) as keyof typeof stats;
      if (stats[r] !== undefined) stats[r]++;
    });
    return stats;
  }, [product]);

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Không tìm thấy sản phẩm</Text>
      </View>
    );
  }

  // CÔNG THỨC GIÁ VÀ TỔNG ĐÁNH GIÁ (Đồng bộ với Home)
  const finalPriceVND = Math.round((product.discount ? product.price * (1 - product.discount / 100) : product.price) * 25000);
  const originalPriceVND = Math.round(product.price * 25000);
  const totalReviewsCount = product.reviewsList?.length || 1;

  // --- SỬA LỖI QUAN TRỌNG: Gửi kèm 'discount' vào Redux ---
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart({
        ...product,
        discount: product.discount || 0, // Đảm bảo giỏ hàng nhận được thông tin giảm giá
      }));
    }
    alert(`Đã thêm ${quantity} sản phẩm vào giỏ hàng thành công!`);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image source={product.image} style={styles.image} />
        </View>

        <View style={styles.content}>
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{product.name}</Text>
              <Text style={styles.brand}>{product.brand}</Text>
            </View>
            {product.discount && (
              <CustomBadge label={`-${product.discount}%`} variant="error" size="medium" />
            )}
          </View>

          <View style={styles.priceContainer}>
            <Text style={styles.price}>{finalPriceVND.toLocaleString('vi-VN')}₫</Text>
            {product.discount && (
              <Text style={styles.originalPrice}>{originalPriceVND.toLocaleString('vi-VN')}₫</Text>
            )}
          </View>

          {/* Chọn số lượng */}
          <View style={styles.quantityContainer}>
            <TouchableOpacity style={styles.qBtn} onPress={() => setQuantity(Math.max(1, quantity - 1))}>
              <Icon name="remove-outline" size={24} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.qText}>{quantity}</Text>
            <TouchableOpacity style={styles.qBtn} onPress={() => setQuantity(quantity + 1)}>
              <Icon name="add-outline" size={24} color={Colors.text} />
            </TouchableOpacity>
          </View>

          {/* Mô tả */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Mô tả sản phẩm</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>

          {/* Cam kết */}
          <View style={styles.guaranteeBox}>
            <Icon name="shield-checkmark" size={24} color={Colors.primary} />
            <Text style={styles.guaranteeText}>Cam kết hàng chính hãng 100% & Bảo hành 12 tháng</Text>
          </View>

          {/* CHI TIẾT PHÂN LOẠI THEO NGÀNH HÀNG */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Chi tiết sản phẩm</Text>
            <CustomCard style={styles.detailCard}>
              <DetailRow label="Danh mục" value={product.tags ? product.tags.join(', ') : product.category} />
              <DetailRow 
                label="Tình trạng" 
                value={product.inStock ? 'Còn hàng' : 'Hết hàng'} 
                textColor={product.inStock ? '#2ECC71' : '#BDC3C7'} 
              />
              {/* Ngành hàng Điện tử & Phụ kiện */}
              {(product.category === 'Electronics' || product.category === 'Accessories') && (
                <>
                  <DetailRow label="Hãng sản xuất" value={product.brand} />
                  {product.specs?.map((s: any, i: number) => <DetailRow key={i} label={s.label} value={s.value} />)}
                </>
              )}
              {/* Ngành hàng Thời trang & Thể thao */}
              {(product.category === 'Fashion' || product.category === 'Sports') && (
                <>
                  <DetailRow label="Kích thước" value={product.size || 'N/A'} />
                  <DetailRow label="Chất liệu" value={product.quality || 'N/A'} />
                  <DetailRow label="Hãng" value={product.brand} />
                </>
              )}
              {/* Ngành hàng Gia đình */}
              {product.category === 'Home' && (
                <>
                  <DetailRow label="Chất liệu" value={product.material || 'N/A'} />
                  <DetailRow label="Kích thước" value={product.size || 'N/A'} />
                  <DetailRow label="Hãng" value={product.brand} />
                </>
              )}
            </CustomCard>
          </View>

          {/* TỔNG QUAN ĐÁNH GIÁ ĐỘNG */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Đánh giá ({product.reviewsList?.length || 0})</Text>
            <CustomCard style={styles.ratingSummaryCard}>
              <View style={styles.ratingSummaryContent}>
                <View style={styles.ratingLeftColumn}>
                  <Text style={styles.ratingBigScore}>{product.rating.toFixed(1)}</Text>
                  <View style={styles.starsRow}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Icon key={s} name="star" size={14} color={s <= product.rating ? "#F1C40F" : Colors.gray300} />
                    ))}
                  </View>
                  <Text style={styles.ratingCountText}>{product.reviewsList?.length} Đánh giá</Text>
                </View>

                <View style={styles.ratingRightColumn}>
                  {[5, 4, 3, 2, 1].map((star) => {
                    const percentage = (ratingStats[star as keyof typeof ratingStats] / totalReviewsCount) * 100;
                    return (
                      <View key={star} style={styles.ratingBarRow}>
                        <Text style={styles.barLabel}>{star}</Text>
                        <View style={styles.barContainer}>
                          <View style={[styles.barFill, { width: `${percentage}%` }]} />
                        </View>
                        <Icon name="star" size={10} color={Colors.gray400} />
                      </View>
                    );
                  })}
                </View>
              </View>
              <TouchableOpacity style={styles.editRatingButton}>
                <Icon name="pencil" size={16} color="#3498DB" />
                <Text style={styles.editRatingText}>Chỉnh sửa đánh giá</Text>
              </TouchableOpacity>
            </CustomCard>

            {product.reviewsList?.map((rev: any) => (
              <CustomCard key={rev.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewUser}>{rev.user}</Text>
                  <Text style={styles.reviewStars}>⭐ {rev.rating}</Text>
                </View>
                <Text style={styles.reviewComment}>{rev.comment}</Text>
              </CustomCard>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <CustomButton title="Thêm vào giỏ hàng" onPress={handleAddToCart} variant="primary" fullWidth />
      </View>
    </View>
  );
};

// COMPONENT PHỤ CHO HÀNG CHI TIẾT
const DetailRow = ({ label, value, textColor }: any) => (
  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>{label}:</Text>
    <Text style={[styles.detailValue, textColor ? { color: textColor, fontWeight: 'bold' } : {}]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  imageContainer: { width: '100%', height: 350, backgroundColor: Colors.gray100 },
  image: { width: '100%', height: '100%', resizeMode: 'contain' },
  content: { padding: Spacing.lg },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  name: { ...Typography.heading3, fontWeight: '700', color: Colors.text },
  brand: { ...Typography.body2, color: Colors.textSecondary, marginBottom: Spacing.md },
  priceContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.lg },
  price: { ...Typography.heading2, color: Colors.primary, fontWeight: 'bold', marginRight: 12 },
  originalPrice: { ...Typography.body1, color: Colors.textSecondary, textDecorationLine: 'line-through' },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.xl, backgroundColor: Colors.gray100, borderRadius: 12, padding: 4, alignSelf: 'flex-start' },
  qBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  qText: { ...Typography.body1, fontWeight: 'bold', marginHorizontal: 16 },
  section: { marginBottom: Spacing.xl },
  sectionTitle: { ...Typography.body1, fontWeight: 'bold', color: Colors.text, marginBottom: Spacing.md },
  description: { ...Typography.body2, color: Colors.textSecondary, lineHeight: 22 },
  guaranteeBox: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: Colors.primary + '10', borderRadius: 12, marginBottom: Spacing.xl },
  guaranteeText: { marginLeft: 12, fontSize: 13, color: Colors.primary, fontWeight: '600', flex: 1 },
  detailCard: { padding: Spacing.md, backgroundColor: Colors.white, borderRadius: 12 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  detailLabel: { fontSize: 14, color: Colors.textSecondary, flex: 1 },
  detailValue: { fontSize: 14, color: Colors.text, flex: 1.5, textAlign: 'right' },
  ratingSummaryCard: { padding: Spacing.md, backgroundColor: Colors.white, borderRadius: 16, marginBottom: Spacing.md },
  ratingSummaryContent: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.md },
  ratingLeftColumn: { flex: 1, alignItems: 'center', borderRightWidth: 1, borderRightColor: '#F0F0F0' },
  ratingBigScore: { fontSize: 40, fontWeight: 'bold', color: Colors.text },
  starsRow: { flexDirection: 'row', marginVertical: 4 },
  ratingCountText: { fontSize: 11, color: Colors.textSecondary },
  ratingRightColumn: { flex: 1.5, paddingLeft: Spacing.md },
  ratingBarRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 3 },
  barLabel: { width: 12, fontSize: 11, color: Colors.textSecondary },
  barContainer: { flex: 1, height: 5, backgroundColor: '#F0F0F0', borderRadius: 3, marginHorizontal: 6, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: '#F1C40F' },
  editRatingButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 10, borderWidth: 1, borderColor: '#3498DB', borderRadius: 10 },
  editRatingText: { marginLeft: 6, color: '#3498DB', fontWeight: 'bold', fontSize: 14 },
  reviewCard: { marginBottom: Spacing.sm, backgroundColor: Colors.gray50 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  reviewUser: { fontWeight: 'bold', fontSize: 14 },
  reviewStars: { fontSize: 12, color: Colors.warning },
  reviewComment: { ...Typography.body2, color: Colors.textSecondary, fontStyle: 'italic' },
  footer: { padding: Spacing.lg, borderTopWidth: 1, borderTopColor: Colors.border, backgroundColor: Colors.white },
});

export default ProductDetailScreen;