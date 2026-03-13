import React, { useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MOCK_PRODUCTS, Colors, Spacing, Typography } from '../constants';
import { ProductCard } from '../components';

const CategoriesScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { categoryName } = route.params;

  const [searchText, setSearchText] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  // Filter products by category
  const categoryProducts = MOCK_PRODUCTS.filter(
    product => product.category === categoryName
  );

  // Further filter by search
  const filteredProducts = categoryProducts.filter(product =>
    product.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
    },
    header: {
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      backgroundColor: Colors.primary + '10',
      borderBottomWidth: 1,
      borderBottomColor: Colors.divider,
    },
    title: {
      ...Typography.heading2,
      color: Colors.text,
      marginBottom: Spacing.md,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.white,
      borderRadius: 8,
      paddingHorizontal: Spacing.md,
      borderWidth: 1,
      borderColor: Colors.divider,
    },
    searchInput: {
      flex: 1,
      paddingVertical: Spacing.sm,
      fontSize: 14,
      color: Colors.text,
    },
    searchIcon: {
      fontSize: 20,
      marginRight: Spacing.sm,
    },
    gridContainer: {
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing.md,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: Spacing.lg,
    },
    emptyText: {
      ...Typography.heading4,
      color: Colors.textSecondary,
      textAlign: 'center',
      marginBottom: Spacing.md,
    },
    resultCount: {
      ...Typography.caption,
      color: Colors.textSecondary,
      marginLeft: Spacing.md,
      marginBottom: Spacing.md,
    },
  });

  if (filteredProducts.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{categoryName}</Text>
          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search products..."
              placeholderTextColor={Colors.textSecondary}
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No products found</Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={{ color: Colors.primary, fontWeight: '600' }}>
              ← Go Back
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{categoryName}</Text>
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor={Colors.textSecondary}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
        <Text style={styles.resultCount}>
          {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <FlatList
        data={filteredProducts}
        numColumns={2}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ProductCard
            id={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
            rating={item.rating}
            reviews={item.reviews}
            discount={item.discount}
            onPress={() =>
              navigation.navigate('ProductDetail', { productId: item.id })
            }
          />
        )}
        contentContainerStyle={styles.gridContainer}
        scrollIndicatorInsets={{ right: 1 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
};

export default CategoriesScreen;
