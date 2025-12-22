import { ApiConfig } from '@/types/api';

// ============================================
// API Configuration
// ============================================

// Default configuration - can be overridden
export const defaultApiConfig: ApiConfig = {
  baseUrl: '/api', // Will be replaced with real API URL
  timeout: 30000,
  mockDelay: 500, // Simulate network latency (ms)
  enableMockErrors: false, // Toggle to simulate API errors
  mockErrorRate: 0.1, // 10% chance of error when enabled
};

// Runtime configuration that can be modified
let currentConfig: ApiConfig = { ...defaultApiConfig };

/**
 * Get the current API configuration
 */
export const getApiConfig = (): ApiConfig => ({ ...currentConfig });

/**
 * Update API configuration
 */
export const setApiConfig = (config: Partial<ApiConfig>): void => {
  currentConfig = { ...currentConfig, ...config };
};

/**
 * Reset to default configuration
 */
export const resetApiConfig = (): void => {
  currentConfig = { ...defaultApiConfig };
};

/**
 * Enable/disable mock error simulation
 */
export const setMockErrorsEnabled = (enabled: boolean): void => {
  currentConfig.enableMockErrors = enabled;
};

/**
 * Set mock delay for simulating network latency
 */
export const setMockDelay = (delayMs: number): void => {
  currentConfig.mockDelay = Math.max(0, delayMs);
};

/**
 * Set mock error rate (0-1)
 */
export const setMockErrorRate = (rate: number): void => {
  currentConfig.mockErrorRate = Math.max(0, Math.min(1, rate));
};
