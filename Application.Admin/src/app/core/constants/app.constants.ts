export const APP_CONSTANTS = {
  APP_NAME: 'MyBusiness',
  APP_VERSION: '1.0.0',

  // HTTP
  HTTP_TIMEOUT: 30000,
  MAX_RETRIES: 3,

  // Storage Keys
  STORAGE_KEYS: {
    AUTH_TOKEN: 'auth_token',
    REFRESH_TOKEN: 'refresh_token',
    USER_DATA: 'user_data',
    LANGUAGE: 'language',
  },

  // API Endpoints
  API_ENDPOINTS: {
    AUTH: '/auth',
    USERS: '/users',
    PRODUCTS: '/products',
  },

  // Validation
  VALIDATION: {
    PASSWORD_MIN_LENGTH: 8,
    USERNAME_MIN_LENGTH: 3,
    EMAIL_PATTERN: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  },

  // Pagination
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 10,
    MAX_PAGE_SIZE: 100,
  },

  // Date Format
  DATE_FORMAT: 'dd/MM/yyyy',
  TIME_FORMAT: 'HH:mm:ss',
  DATETIME_FORMAT: 'dd/MM/yyyy HH:mm:ss',
};
