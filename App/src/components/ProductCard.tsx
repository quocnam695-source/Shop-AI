import React, { useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/Ionicons';
import { addToCart } from '../store/cartSlice';
import { toggleFavorite } from '../store/favoritesSlice';
import { RootState } from '../store';
import CustomCard from './CustomCard';
import CustomBadge from './CustomBadge';
import { Colors, Spacing, Typography } from '../constants';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: any;
  rating: number;
  reviews: number;
  discount?: number;
  style?: ViewStyle;
  onPress?: () => void;
}

const ProductCard = React.memo((props: ProductCardProps) => {
  const { id, name, price, image, rating, reviews, discount, style, onPress } =
    props;

  const dispatch = useDispatch();
  const isFavorite = useSelector((state: RootState) =>
    state.favorites.items.includes(id)
  );

  // --- SỬA LỖI QUAN TRỌNG: Gửi kèm 'discount' vào giỏ hàng ---
  const handleAddToCart = useCallback(() => {
    dispatch(
      addToCart({
        id,
        name,
        price,
        image,
        rating,
        reviews,
        discount: discount || 0, // THÊM DÒNG NÀY ĐỂ GIỎ HÀNG TÍNH ĐÚNG GIÁ
        category: 'Electronics',
        brand: 'Brand',
        inStock: true,
      })
    );
  }, [dispatch, id, name, price, image, rating, reviews, discount]);

  const handleToggleFavorite = useCallback(() => {
    dispatch(toggleFavorite(id));
  }, [dispatch, id]);

  // --- CÔNG THỨC TÍNH GIÁ CHUẨN ĐỒNG BỘ ---
  const finalPriceVND = Math.round((discount ? price * (1 - discount / 100) : price) * 25000);
  const originalPriceVND = Math.round(price * 25000);

  return (
    <View style={[styles.container, style]}>
      <CustomCard padding={Spacing.md} style={styles.cardContainer}>
        <TouchableOpacity onPress={onPress} style={styles.imageContainer}>
          <Image source={image} style={styles.image} />
          
          {discount && (
            <View style={styles.badge}>
              <CustomBadge label={`-${discount}%`} variant="error" size="small" />
            </View>
          )}

          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={handleToggleFavorite}
          >
            <Icon 
              name="heart" 
              size={20} 
              color={isFavorite ? Colors.error : Colors.gray400} 
            />
          </TouchableOpacity>
        </TouchableOpacity>

        <Text style={styles.name} numberOfLines={2}>
          {name}
        </Text>

        <View style={{ flex: 1 }} />

        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>⭐ {rating}</Text>
          <Text style={styles.reviews}>({reviews})</Text>
        </View>

        <View style={styles.priceContainer}>
          <View style={styles.priceRow}>
            <Text style={styles.price} numberOfLines={1}>
              {finalPriceVND.toLocaleString('vi-VN')}₫
            </Text>
            {discount && (
              <Text style={styles.originalPrice} numberOfLines={1}>
                {originalPriceVND.toLocaleString('vi-VN')}₫
              </Text>
            )}
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleAddToCart}>
          <Text style={styles.buttonText}>Thêm vào giỏ</Text>
        </TouchableOpacity>
      </CustomCard>
    </View>
  );
});

ProductCard.displayName = 'ProductCard';

const styles = StyleSheet.create({
    container: {
      flex: 1,
      margin: Spacing.sm,
    },
    cardContainer: {
      flex: 1,
      flexDirection: 'column',
    },
    imageContainer: {
      height: 180,
      overflow: 'hidden',
      marginBottom: Spacing.md,
    },
    image: {
      width: '100%',
      height: '100%',
      resizeMode: 'contain', // Chuyển sang contain để thấy toàn bộ ảnh sản phẩm
    },
    badge: {
      position: 'absolute',
      top: Spacing.sm,
      right: Spacing.sm,
    },
    favoriteButton: {
      position: 'absolute',
      top: Spacing.sm,
      left: Spacing.sm,
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: Colors.white,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 3,
      shadowColor: Colors.black,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    name: {
      ...Typography.body2,
      color: Colors.text,
      marginBottom: Spacing.xs,
      fontWeight: '600',
    },
    ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: Spacing.sm,
    },
    rating: {
      ...Typography.caption,
      color: Colors.text,
      marginRight: Spacing.xs,
    },
    reviews: {
      ...Typography.caption,
      color: Colors.textSecondary,
    },
    priceContainer: {
      marginBottom: Spacing.md,
    },
    priceRow: {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
    price: {
      ...Typography.heading4,
      color: Colors.primary,
      fontWeight: '700',
    },
    originalPrice: {
      ...Typography.caption,
      color: Colors.textSecondary,
      textDecorationLine: 'line-through',
    },
    button: {
      backgroundColor: Colors.primary,
      paddingVertical: Spacing.md,
      borderRadius: 8,
      alignItems: 'center',
      marginTop: 'auto',
    },
    buttonText: {
      ...Typography.body2,
      color: Colors.white,
      fontWeight: '600',
    },
});

export default ProductCard;