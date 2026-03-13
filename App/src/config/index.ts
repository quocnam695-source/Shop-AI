// Configuration file for the app

export const APP_CONFIG = {
  // API Configuration
  API_BASE_URL: 'https://api.example.com',
  API_TIMEOUT: 10000,

  // Feature Flags
  ENABLE_DARK_MODE: false,
  ENABLE_I18N: false,
  ENABLE_ANALYTICS: false,

  // App Settings
  APP_NAME: 'ShopAI',
  APP_VERSION: '1.0.0',
  CURRENCY: 'USD',
  CURRENCY_SYMBOL: '$',

  // Performance Settings
  IMAGES_CACHE_TIMEOUT: 24 * 60 * 60 * 1000, // 24 hours
  DATA_CACHE_TIMEOUT: 5 * 60 * 1000, // 5 minutes

  // Pagination
  ITEMS_PER_PAGE: 20,
  INITIAL_LOAD_LIMIT: 10,

  // Timeouts
  SEARCH_DEBOUNCE: 500,
  REQUEST_TIMEOUT: 30000,

  // Mock Data Mode
  USE_MOCK_DATA: true,

  // Analytics
  ANALYTICS_ENABLED: false,
  CRASH_REPORTING_ENABLED: false,

  // Notifications
  NOTIFICATIONS_ENABLED: true,
  PUSH_NOTIFICATIONS_ENABLED: false,

  // UI
  ENABLE_ANIMATIONS: true,
  ANIMATION_DURATION: 300,
  HAPTIC_FEEDBACK_ENABLED: true,

  // Security
  ENABLE_BIOMETRIC: false,
  SESSION_TIMEOUT: 30 * 60 * 1000, // 30 minutes
};

export const PAYMENT_CONFIG = {
  STRIPE_KEY: 'pk_test_xxx',
  PAYPAL_CLIENT_ID: 'xxx',
  SUPPORTED_PAYMENT_METHODS: [
    'credit_card',
    'debit_card',
    'paypal',
    'cash_on_delivery',
  ],
  PAYMENT_TIMEOUT: 60000,
};

export const SHIPPING_CONFIG = {
  STANDARD_SHIPPING_COST: 10,
  EXPRESS_SHIPPING_COST: 25,
  FREE_SHIPPING_THRESHOLD: 100,
  STANDARD_DELIVERY_DAYS: 5,
  EXPRESS_DELIVERY_DAYS: 2,
};

export const PROMO_CODES = {
  SAVE10: {
    discount: 10,
    minOrder: 50,
    maxUses: 100,
  },
  SAVE20: {
    discount: 20,
    minOrder: 100,
    maxUses: 50,
  },
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection failed. Please try again.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  SERVER_ERROR: 'Server error. Please try again later.',
  NOT_FOUND: 'Item not found.',
  UNAUTHORIZED: 'Please log in to continue.',
  FORBIDDEN: 'You do not have permission to access this.',
};

export const SUCCESS_MESSAGES = {
  ORDER_PLACED: 'Order placed successfully!',
  ITEM_ADDED: 'Item added to cart.',
  ITEM_REMOVED: 'Item removed from cart.',
  FAVORITES_UPDATED: 'Favorites updated.',
  PROFILE_UPDATED: 'Profile updated successfully.',
};
