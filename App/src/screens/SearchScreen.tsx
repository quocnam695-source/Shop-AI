import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Keyboard,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
// Đã thêm MOCK_PRODUCTS ở dòng dưới
import { Colors, Spacing, Typography, MOCK_PRODUCTS } from '../constants';
// Đã thêm ProductCard ở dòng dưới
import { CustomInput, CustomButton, ProductCard } from '../components';

interface SearchResult {
  id: string;
  term: string;
  type: 'history' | 'trending';
}

const mockTrending = [
  { id: '1', term: 'Wireless Headphones', type: 'trending' as const },
  { id: '2', term: 'Smartwatch', type: 'trending' as const },
  { id: '3', term: 'USB-C Cable', type: 'trending' as const },
];

const SearchScreen = () => {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState<SearchResult[]>([
    { id: '1', term: 'Headphones', type: 'history' },
    { id: '2', term: 'Phone Case', type: 'history' },
  ]);

  const handleSearch = (term: string) => {
    if (!term.trim()) return;
    setSearchQuery(term);
    Keyboard.dismiss();
    
    // Thêm từ khóa vào lịch sử tìm kiếm (nếu chưa có)
    const exists = searchHistory.find(item => item.term.toLowerCase() === term.toLowerCase());
    if (!exists) {
      setSearchHistory(prev => [
        { id: Date.now().toString(), term, type: 'history' },
        ...prev
      ]);
    }
  };

  const renderSearchItem = (item: SearchResult, onRemove?: (id: string) => void) => (
    <TouchableOpacity
      key={item.id}
      style={styles.searchItem}
      onPress={() => handleSearch(item.term)}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={styles.searchItemIcon}>
          {item.type === 'history' ? '🕒' : '🔥'}
        </Text>
        <Text style={styles.searchItemText}>{item.term}</Text>
      </View>
      {onRemove && (
        <TouchableOpacity onPress={() => {}} style={{ padding: 5 }}>
          <Text style={{ color: Colors.gray400, fontSize: 18 }}>×</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );

  // LOGIC TÌM KIẾM: Lọc sản phẩm từ MOCK_PRODUCTS dựa vào searchQuery
  const filteredProducts = MOCK_PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchRow}>
          <View style={{ flex: 1 }}>
            <CustomInput
              placeholder="Tìm kiếm sản phẩm..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={() => handleSearch(searchQuery)}
              containerStyle={{ marginBottom: 0 }}
              leftIcon={<Icon name="search-outline" size={20} color={Colors.gray500} />}
              rightIcon={
                searchQuery ? (
                  <TouchableOpacity onPress={() => setSearchQuery('')}>
                    <Icon name="close-circle" size={20} color={Colors.gray400} />
                  </TouchableOpacity>
                ) : (
                  <Icon name="mic-outline" size={20} color={Colors.primary} />
                )
              }
            />
          </View>
          
          <TouchableOpacity 
            style={styles.searchButton} 
            onPress={() => handleSearch(searchQuery)}
          >
            <Text style={styles.searchButtonText}>Tìm</Text>
          </TouchableOpacity>
        </View>
      </View>

      {!searchQuery ? (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {searchHistory.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Lịch sử tìm kiếm</Text>
                <TouchableOpacity onPress={() => setSearchHistory([])}>
                  <Text style={{ color: Colors.primary, fontWeight: '600' }}>Xóa tất cả</Text>
                </TouchableOpacity>
              </View>
              {searchHistory.map((item) => renderSearchItem(item))}
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tìm kiếm phổ biến</Text>
            {mockTrending.map((item) => renderSearchItem(item))}
          </View>
        </ScrollView>
      ) : (
        /* KẾT QUẢ TÌM KIẾM SẼ HIỂN THỊ Ở ĐÂY */
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsCount}>
            Tìm thấy {filteredProducts.length} kết quả cho "{searchQuery}"
          </Text>

          {filteredProducts.length > 0 ? (
            <FlatList
              data={filteredProducts}
              keyExtractor={(item) => item.id}
              numColumns={2}
              showsVerticalScrollIndicator={false}
              columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: Spacing.md }}
              contentContainerStyle={{ paddingBottom: Spacing.xxl }}
              renderItem={({ item }) => (
                <ProductCard
                  {...item}
                  style={{ flex: 0.48 }}
                  onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
                />
              )}
            />
          ) : (
            <View style={styles.emptyState}>
              <Icon name="search-outline" size={50} color={Colors.gray300} style={{ marginBottom: 15 }} />
              <Text style={styles.emptyStateText}>
                Không tìm thấy sản phẩm nào phù hợp với từ khóa "{searchQuery}"
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: Spacing.md,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  searchButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    height: 60,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 14,
  },
  content: {
    padding: Spacing.md,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.body1,
    fontWeight: '700',
    color: Colors.text,
  },
  searchItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
  },
  searchItemIcon: {
    fontSize: 16,
    marginRight: Spacing.md,
  },
  searchItemText: {
    ...Typography.body2,
    color: Colors.text,
  },
  // Các style mới cho phần hiển thị kết quả
  resultsContainer: {
    flex: 1,
    padding: Spacing.md,
  },
  resultsCount: {
    ...Typography.body2,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Spacing.xxl,
  },
  emptyStateText: {
    ...Typography.body1,
    color: Colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: Spacing.xl,
  },
});

export default SearchScreen;