/**
 * Application-wide configuration
 * All env variables should be accessed only through this file.
 */
const config = {
  app: {
    name: 'AadhaarConnect',
    version: import.meta.env.VITE_APP_VERSION || '1.0.0',
    env: import.meta.env.MODE, // 'development' | 'production' | 'test'
  },
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
    timeout: 15000, // ms
  },
};

export default config;
