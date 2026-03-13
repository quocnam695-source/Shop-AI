import React, { useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  FlatList,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MOCK_PRODUCTS, CATEGORIES, Colors, Spacing, Typography } from '../constants';
import { ProductCard } from '../components';
import CustomCard from '../components/CustomCard';

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
    },
    banner: {
      height: 200,
      backgroundColor: Colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: Spacing.lg,
    },
    bannerText: {
      ...Typography.heading2,
      color: Colors.white,
      textAlign: 'center',
    },
    section: {
      paddingHorizontal: Spacing.md,
      marginBottom: Spacing.xl,
    },
    sectionTitle: {
      ...Typography.heading4,
      color: Colors.text,
      marginBottom: Spacing.md,
    },
    categoriesContainer: {
      marginBottom: Spacing.xl,
    },
    categoryItem: {
      alignItems: 'center',
      marginRight: Spacing.md,
    },
    categoryIcon: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: Colors.gray100,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: Spacing.sm,
    },
    categoryName: {
      ...Typography.caption,
      color: Colors.text,
      textAlign: 'center',
    },
    flashSaleBanner: {
      backgroundColor: Colors.error,
      borderRadius: 12,
      padding: Spacing.md,
      marginBottom: Spacing.xl,
    },
    flashSaleText: {
      ...Typography.heading4,
      color: Colors.white,
      marginBottom: Spacing.sm,
    },
    flashSaleDesc: {
      ...Typography.body2,
      color: Colors.white,
    },
    productsGrid: {
      paddingHorizontal: Spacing.md - Spacing.sm,
    },
  });

  const renderBanner = () => (
    <View style={styles.banner}>
      <Text style={styles.bannerText}>Chào mừng đến ShopAI của TuanAn</Text>
      <Text style={{ color: Colors.white, marginTop: Spacing.sm }}>
        Khám phá những sản phẩm tuyệt vời
      </Text>
    </View>
  );

  const renderCategories = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Danh mục</Text>
      <FlatList
        data={CATEGORIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.categoryItem}
            onPress={() =>
              navigation.navigate('Categories', { categoryName: item.name })
            }
          >
            <View style={styles.categoryIcon}>
              <Text style={{ fontSize: 32 }}>{item.icon}</Text>
            </View>
            <Text style={styles.categoryName}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );

  const renderFlashSale = () => (
    <View style={styles.section}>
      <TouchableOpacity style={styles.flashSaleBanner}>
        <Text style={styles.flashSaleText}>⚡ Flash Sale</Text>
        <Text style={styles.flashSaleDesc}>Giảm đến 50% cho các sản phẩm được chọn</Text>
      </TouchableOpacity>
    </View>
  );

  const renderProducts = (title: string) => (
    <View style={styles.section}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Products')}>
          <Text style={{ color: Colors.primary, fontWeight: '600' }}>Xem tất cả</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={MOCK_PRODUCTS.slice(0, 4)}
        numColumns={2}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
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
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.primary]}
          />
        }
      >
        {renderBanner()}
        {renderCategories()}
        {renderFlashSale()}
        {renderProducts('Sản phẩm nổi bật')}
        {renderProducts('Hàng mới về')}
        {renderProducts('Bán chạy nhất')}
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
