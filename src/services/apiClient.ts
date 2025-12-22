import { ApiResponse, ApiError } from '@/types/api';
import { getApiConfig } from './config';

// ============================================
// Base API Client with Mock Support
// ============================================

/**
 * Simulate network delay
 */
const delay = (ms: number): Promise<void> => 
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Simulate random network jitter (±20%)
 */
const getJitteredDelay = (baseDelay: number): number => {
  const jitter = baseDelay * 0.2;
  return baseDelay + (Math.random() * jitter * 2 - jitter);
};

/**
 * Check if we should simulate an error
 */
const shouldSimulateError = (): boolean => {
  const config = getApiConfig();
  return config.enableMockErrors && Math.random() < config.mockErrorRate;
};

/**
 * Generate a mock error
 */
const generateMockError = (): ApiError => {
  const errors: ApiError[] = [
    { code: 'NETWORK_ERROR', message: 'Network request failed', timestamp: new Date().toISOString() },
    { code: 'TIMEOUT', message: 'Request timed out', timestamp: new Date().toISOString() },
    { code: 'SERVER_ERROR', message: 'Internal server error', timestamp: new Date().toISOString() },
    { code: 'UNAUTHORIZED', message: 'Authentication required', timestamp: new Date().toISOString() },
  ];
  return errors[Math.floor(Math.random() * errors.length)];
};

/**
 * Create a successful API response
 */
export const createSuccessResponse = <T>(data: T, message?: string): ApiResponse<T> => ({
  data,
  success: true,
  message,
  timestamp: new Date().toISOString(),
});

/**
 * Create an error API response
 */
export const createErrorResponse = <T>(error: string, data?: T): ApiResponse<T> => ({
  data: data as T,
  success: false,
  error,
  timestamp: new Date().toISOString(),
});

/**
 * Execute a mock API call with delay and optional error simulation
 */
export async function mockApiCall<T>(
  executor: () => T | Promise<T>,
  options?: {
    customDelay?: number;
    skipErrorSimulation?: boolean;
  }
): Promise<ApiResponse<T>> {
  const config = getApiConfig();
  const delayMs = options?.customDelay ?? getJitteredDelay(config.mockDelay);

  // Simulate network delay
  await delay(delayMs);

  // Check for simulated error
  if (!options?.skipErrorSimulation && shouldSimulateError()) {
    const error = generateMockError();
    throw new Error(error.message);
  }

  try {
    const data = await executor();
    return createSuccessResponse(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error occurred';
    return createErrorResponse(message);
  }
}

/**
 * Paginate an array of items
 */
export function paginateData<T>(
  data: T[],
  page: number = 1,
  pageSize: number = 10
): {
  items: T[];
  pagination: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
} {
  const total = data.length;
  const totalPages = Math.ceil(total / pageSize);
  const normalizedPage = Math.max(1, Math.min(page, totalPages || 1));
  const start = (normalizedPage - 1) * pageSize;
  const end = start + pageSize;

  return {
    items: data.slice(start, end),
    pagination: {
      total,
      page: normalizedPage,
      pageSize,
      totalPages,
      hasNext: normalizedPage < totalPages,
      hasPrev: normalizedPage > 1,
    },
  };
}

/**
 * Filter data based on search query across multiple fields
 */
export function searchData<T>(
  data: T[],
  query: string,
  fields: (keyof T)[]
): T[] {
  if (!query.trim()) return data;
  
  const lowerQuery = query.toLowerCase();
  return data.filter((item) =>
    fields.some((field) => {
      const value = item[field];
      if (typeof value === 'string') {
        return value.toLowerCase().includes(lowerQuery);
      }
      if (Array.isArray(value)) {
        return value.some((v) => 
          typeof v === 'string' && v.toLowerCase().includes(lowerQuery)
        );
      }
      return false;
    })
  );
}

/**
 * Sort data by a field
 */
export function sortData<T>(
  data: T[],
  field: keyof T,
  order: 'asc' | 'desc' = 'desc'
): T[] {
  return [...data].sort((a, b) => {
    const aVal = a[field];
    const bVal = b[field];
    
    if (aVal === bVal) return 0;
    
    let comparison = 0;
    if (aVal instanceof Date && bVal instanceof Date) {
      comparison = aVal.getTime() - bVal.getTime();
    } else if (typeof aVal === 'number' && typeof bVal === 'number') {
      comparison = aVal - bVal;
    } else if (typeof aVal === 'string' && typeof bVal === 'string') {
      comparison = aVal.localeCompare(bVal);
    } else {
      comparison = String(aVal).localeCompare(String(bVal));
    }
    
    return order === 'asc' ? comparison : -comparison;
  });
}
