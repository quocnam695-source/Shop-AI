// Main export file for easy imports across the app

// Screens
export { 
  HomeScreen,
  SearchScreen,
  ProductsScreen,
  ProductDetailScreen,
  CartScreen,
  CheckoutScreen,
  OrderConfirmationScreen,
  FavoritesScreen,
  OrderHistoryScreen,
  OrderTrackingScreen,
  OrderDetailScreen,
  ProfileScreenUpdated as ProfileScreen,
  SettingsDetailScreen,
} from './screens';

// Components
export {
  CustomButton,
  CustomInput,
  CustomModal,
  CustomCard,
  CustomBadge,
  CustomAvatar,
  ErrorBoundary,
  LoadingSpinner,
  EmptyState,
  ProductCard,
} from './components';

// Navigation
export { RootNavigator } from './navigation';

// Store
export { store } from './store';
export type { RootState } from './store';
export {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} from './store/cartSlice';
export {
  addToFavorites,
  removeFromFavorites,
  toggleFavorite,
} from './store/favoritesSlice';
export { setUser, updateUser, logout } from './store/userSlice';

// Constants
export * from './constants';

// Utils
export * from './utils';

// Config
export { APP_CONFIG, PAYMENT_CONFIG, SHIPPING_CONFIG } from './config';
