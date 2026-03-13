import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { RootState } from '../store';
import { removeFromFavorites } from '../store/favoritesSlice';
import { addToCart } from '../store/cartSlice';
import { Colors, Spacing, Typography, MOCK_PRODUCTS } from '../constants';
import { CustomButton, CustomCard, EmptyState, ProductCard } from '../components';

const FavoritesScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const favoriteIds = useSelector((state: RootState) => state.favorites.items);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const favoriteProducts = MOCK_PRODUCTS.filter((p) =>
    favoriteIds.includes(p.id)
  );

  const handleAddToCart = useCallback(
    (product: any) => {
      dispatch(addToCart(product));
      alert('Added to cart!');
    },
    [dispatch]
  );

  const handleRemove = useCallback(
    (id: string) => {
      dispatch(removeFromFavorites(id));
    },
    [dispatch]
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: Colors.divider,
    },
    title: {
      ...Typography.heading3,
      color: Colors.text,
    },
    viewToggle: {
      flexDirection: 'row',
      gap: Spacing.sm,
    },
    viewButton: {
      padding: Spacing.sm,
    },
    listContainer: {
      paddingHorizontal: Spacing.md - Spacing.sm,
      paddingTop: Spacing.md,
    },
    itemCard: {
      padding: Spacing.md,
      marginBottom: Spacing.md,
      flexDirection: 'row',
      gap: Spacing.md,
    },
    image: {
      width: 100,
      height: 100,
      borderRadius: 8,
      backgroundColor: Colors.gray100,
    },
    itemInfo: {
      flex: 1,
    },
    itemName: {
      ...Typography.body1,
      fontWeight: '600',
      color: Colors.text,
      marginBottom: Spacing.xs,
    },
    itemPrice: {
      ...Typography.heading4,
      color: Colors.primary,
      marginBottom: Spacing.sm,
    },
    actionButtons: {
      flexDirection: 'row',
      gap: Spacing.sm,
    },
  });

  if (favoriteProducts.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState
          title="Chưa có yêu thích"
          description="Thêm mục vào danh sách yêu thích của bạn để xem ở đây"
          buttonText="Bắt đầu mua sắm"
          onButtonPress={() => navigation.navigate('Home')}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Yêu thích ({favoriteProducts.length})</Text>
        <View style={styles.viewToggle}>
          <TouchableOpacity
            style={styles.viewButton}
            onPress={() => setViewMode('grid')}
          >
            <Text style={{ fontSize: 20 }}>🔲</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.viewButton}
            onPress={() => setViewMode('list')}
          >
            <Text style={{ fontSize: 20 }}>📋</Text>
          </TouchableOpacity>
        </View>
      </View>

      {viewMode === 'grid' ? (
        <FlatList
          data={favoriteProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          style={styles.listContainer}
          renderItem={({ item }) => (
            <ProductCard
              {...item}
              style={{ flex: 0.48 }}
              onPress={() =>
                navigation.navigate('ProductDetail', { productId: item.id })
              }
            />
          )}
        />
      ) : (
        <FlatList
          data={favoriteProducts}
          keyExtractor={(item) => item.id}
          style={styles.listContainer}
          renderItem={({ item }) => (
            <CustomCard style={styles.itemCard}>
              <View style={styles.image} />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName} numberOfLines={2}>
                  {item.name}
                </Text>
                <Text style={styles.itemPrice}>
                  {(item.price * 25000).toLocaleString('vi-VN')}₫
                </Text>
                <View style={styles.actionButtons}>
                  <CustomButton
                    title="Thêm vào giỏ"
                    onPress={() => handleAddToCart(item)}
                    variant="primary"
                    size="small"
                  />
                  <CustomButton
                    title="Xóa"
                    onPress={() => handleRemove(item.id)}
                    variant="danger"
                    size="small"
                  />
                </View>
              </View>
            </CustomCard>
          )}
        />
      )}
    </View>
  );
};

export default FavoritesScreen;
