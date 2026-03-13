import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ListRenderItem,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MOCK_PRODUCTS, Colors, Spacing, Typography } from '../constants';
import { ProductCard, CustomInput, CustomModal } from '../components';
import CustomButton from '../components/CustomButton';

interface FilterState {
  priceRange: [number, number];
  category: string | null;
  sortBy: 'price-low' | 'price-high' | 'rating' | 'newest';
  viewMode: 'grid' | 'list';
}

const ProductsScreen = ({ route }: any) => {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 1000],
    category: route?.params?.category || null,
    sortBy: 'newest',
    viewMode: 'grid',
  });

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
    },
    header: {
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.md,
    },
    controlsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: Spacing.md,
    },
    filterButton: {
      flex: 1,
      marginRight: Spacing.sm,
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.md,
      backgroundColor: Colors.gray100,
      borderRadius: 8,
      alignItems: 'center',
    },
    sortButton: {
      flex: 1,
      marginLeft: Spacing.sm,
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.md,
      backgroundColor: Colors.gray100,
      borderRadius: 8,
      alignItems: 'center',
    },
    buttonText: {
      ...Typography.body2,
      fontWeight: '600',
      color: Colors.text,
    },
    listContainer: {
      paddingHorizontal: Spacing.md - Spacing.sm,
    },
    filterContent: {
      paddingBottom: Spacing.lg,
    },
    filterSection: {
      marginBottom: Spacing.lg,
    },
    filterSectionTitle: {
      ...Typography.body1,
      fontWeight: '600',
      color: Colors.text,
      marginBottom: Spacing.md,
    },
    filterOption: {
      paddingVertical: Spacing.sm,
      flexDirection: 'row',
      alignItems: 'center',
    },
    filterOptionText: {
      ...Typography.body2,
      color: Colors.text,
      marginLeft: Spacing.sm,
    },
  });

  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice =
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];
    const matchesCategory =
      !filters.category || product.category === filters.category;
    return matchesSearch && matchesPrice && matchesCategory;
  }).sort((a, b) => {
    switch (filters.sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return b.id.localeCompare(a.id);
    }
  });

  const renderFilterModal = () => (
    <CustomModal
      visible={filterModalVisible}
      onClose={() => setFilterModalVisible(false)}
      title="Filters"
    >
      <View style={styles.filterContent}>
        <View style={styles.filterSection}>
          <Text style={styles.filterSectionTitle}>Price Range</Text>
          <TouchableOpacity style={styles.filterOption}>
            <Text style={styles.filterOptionText}>
              ${filters.priceRange[0]} - ${filters.priceRange[1]}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.filterSection}>
          <Text style={styles.filterSectionTitle}>Category</Text>
          {['Electronics', 'Fashion', 'Home', 'Sports', 'Books'].map((cat) => (
            <TouchableOpacity
              key={cat}
              style={styles.filterOption}
              onPress={() =>
                setFilters({
                  ...filters,
                  category: filters.category === cat ? null : cat,
                })
              }
            >
              <Text
                style={[
                  styles.filterOptionText,
                  filters.category === cat && { fontWeight: '600', color: Colors.primary },
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.filterSection}>
          <Text style={styles.filterSectionTitle}>Sort By</Text>
          {[
            { id: 'price-low', label: 'Price: Low to High' },
            { id: 'price-high', label: 'Price: High to Low' },
            { id: 'rating', label: 'Highest Rated' },
            { id: 'newest', label: 'Newest' },
          ].map((option: any) => (
            <TouchableOpacity
              key={option.id}
              style={styles.filterOption}
              onPress={() =>
                setFilters({ ...filters, sortBy: option.id })
              }
            >
              <Text
                style={[
                  styles.filterOptionText,
                  filters.sortBy === option.id && { fontWeight: '600', color: Colors.primary },
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <CustomButton
          title="Apply Filters"
          onPress={() => setFilterModalVisible(false)}
          variant="primary"
          fullWidth
        />
      </View>
    </CustomModal>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <CustomInput
          placeholder="Search products..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          icon={<Text style={{ fontSize: 18 }}>🔍</Text>}
        />
        <View style={styles.controlsContainer}>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setFilterModalVisible(true)}
          >
            <Text style={styles.buttonText}>⚙️ Filter</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.sortButton}
            onPress={() =>
              setFilters({
                ...filters,
                viewMode: filters.viewMode === 'grid' ? 'list' : 'grid',
              })
            }
          >
            <Text style={styles.buttonText}>
              {filters.viewMode === 'grid' ? '📋' : '🔲'} View
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={filters.viewMode === 'grid' ? 2 : 1}
        scrollEnabled={true}
        style={styles.listContainer}
        renderItem={({ item }) => (
          <ProductCard
            {...item}
            style={filters.viewMode === 'grid' ? { flex: 0.48 } : { flex: 1 }}
            onPress={() =>
              navigation.navigate('ProductDetail', { productId: item.id })
            }
          />
        )}
      />

      {renderFilterModal()}
    </View>
  );
};

export default ProductsScreen;
