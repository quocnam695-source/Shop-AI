import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing, Typography, ORDER_STATUSES } from '../constants';
import { CustomButton, CustomCard, CustomBadge, EmptyState } from '../components';

// --- ĐỊNH NGHĨA DỮ LIỆU MẪU (ĐÃ ĐỒNG BỘ TRẠNG THÁI TIẾNG VIỆT) ---
const mockOrders: any[] = [
  {
    id: '1',
    orderNumber: '#ORD-001',
    date: '2026-01-20',
    status: 'Đã giao', // Khớp với ORDER_STATUSES.label
    total: 599.99,
    itemsCount: 3,
  },
  {
    id: '2',
    orderNumber: '#ORD-002',
    date: '2026-01-18',
    status: 'Đang giao hàng',
    total: 149.99,
    itemsCount: 1,
  },
  {
    id: '3',
    orderNumber: '#ORD-003',
    date: '2026-01-15',
    status: 'Đang xử lý',
    total: 399.99,
    itemsCount: 2,
  },
];

const OrderHistoryScreen = () => {
  const navigation = useNavigation<any>();
  
  // 1. KHAI BÁO HOOK (PHẢI Ở ĐẦU HÀM ĐỂ TRÁNH LỖI RENDER)
  const [filterStatus, setFilterStatus] = useState<string | null>(null);

  // 2. LOGIC LỌC ĐƠN HÀNG
  const filteredOrders = useMemo(() => {
    if (!filterStatus || filterStatus === 'Tất cả') return mockOrders;
    return mockOrders.filter((order) => order.status === filterStatus);
  }, [filterStatus]);

  // 3. HÀM LẤY MÀU CHO BADGE
  const getBadgeVariant = (status: string) => {
    switch (status) {
      case 'Đã giao': return 'success';
      case 'Đã hủy': return 'error';
      default: return 'warning';
    }
  };

  const renderOrderItem = ({ item }: { item: any }) => (
    <CustomCard style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderNumber}>{item.orderNumber}</Text>
          <Text style={styles.orderDate}>{item.date}</Text>
        </View>
        <CustomBadge
          label={item.status}
          variant={getBadgeVariant(item.status)}
        />
      </View>

      <View style={styles.orderDetails}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Số lượng món:</Text>
          <Text style={styles.detailValue}>{item.itemsCount} sản phẩm</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Tổng tiền:</Text>
          <Text style={styles.totalValue}>
            {Math.round(item.total * 25000).toLocaleString('vi-VN')}₫
          </Text>
        </View>
      </View>

      {/* --- CẢI TIẾN NÚT NHẤN: CHIA ĐỀU 50-50 ĐỂ KHÔNG BỊ TRÀN --- */}
      <View style={styles.actionButtons}>
        <View style={styles.btnWrapper}>
          <CustomButton
            title="Chi tiết"
            onPress={() => navigation.navigate('OrderDetail', { orderId: item.id })}
            variant="outline"
            size="small"
            fullWidth
          />
        </View>
        <View style={styles.btnWrapper}>
          <CustomButton
            title="Theo dõi"
            onPress={() => navigation.navigate('OrderTracking', { orderId: item.id })}
            variant="primary"
            size="small"
            fullWidth
          />
        </View>
      </View>
    </CustomCard>
  );

  return (
    <View style={styles.container}>
      {/* THANH LỌC TRẠNG THÁI */}
      <View style={styles.filterContainer}>
        <Text style={styles.filterTitle}>Lọc theo trạng thái đơn hàng</Text>
        <FlatList
          data={['Tất cả', ...ORDER_STATUSES.map((s) => s.label)]}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterButton,
                filterStatus === item || (item === 'Tất cả' && !filterStatus)
                  ? styles.filterButtonActive
                  : styles.filterButtonInactive,
              ]}
              onPress={() => setFilterStatus(item === 'Tất cả' ? null : item)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  filterStatus === item || (item === 'Tất cả' && !filterStatus)
                    ? styles.filterButtonTextActive
                    : styles.filterButtonTextInactive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* DANH SÁCH ĐƠN HÀNG */}
      {filteredOrders.length === 0 ? (
        <EmptyState
          title="Không có đơn hàng"
          description={filterStatus ? `Chưa có đơn hàng nào ở trạng thái "${filterStatus}"` : 'Bạn chưa thực hiện đơn hàng nào'}
          buttonText="Mua sắm ngay"
          onButtonPress={() => navigation.navigate('Home')}
        />
      ) : (
        <FlatList
          data={filteredOrders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={renderOrderItem}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  filterContainer: { padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.divider, backgroundColor: Colors.white },
  filterTitle: { ...Typography.body2, fontWeight: 'bold', color: Colors.text, marginBottom: Spacing.sm },
  filterButton: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, marginRight: 8 },
  filterButtonActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  filterButtonInactive: { backgroundColor: Colors.gray100, borderColor: Colors.border },
  filterButtonText: { fontSize: 12, fontWeight: '600' },
  filterButtonTextActive: { color: Colors.white },
  filterButtonTextInactive: { color: Colors.text },
  listContent: { padding: Spacing.md },
  orderCard: { marginBottom: Spacing.md, padding: Spacing.md },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  orderNumber: { fontSize: 16, fontWeight: 'bold', color: Colors.text },
  orderDate: { fontSize: 12, color: Colors.textSecondary },
  orderDetails: { marginBottom: Spacing.md },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  detailLabel: { color: Colors.textSecondary, fontSize: 14 },
  detailValue: { color: Colors.text, fontWeight: '500' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  totalLabel: { fontWeight: 'bold', fontSize: 15 },
  totalValue: { fontWeight: 'bold', fontSize: 18, color: Colors.primary },
  // FIX NÚT BẤM CÂN ĐỐI
  actionButtons: { flexDirection: 'row', gap: 10, marginTop: 10 },
  btnWrapper: { flex: 1 }, // Ép 2 nút chia đôi màn hình
});

export default OrderHistoryScreen;