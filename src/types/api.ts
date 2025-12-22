// ============================================
// API Types - Request/Response structures
// ============================================

import { UserRole } from './index';

// Generic API Response
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
  timestamp: string;
}

// Paginated Response
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Query Parameters
export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export interface SortParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface DateRangeParams {
  startDate?: string;
  endDate?: string;
}

// Purchase Requisition Filters
export interface PRFilters extends PaginationParams, SortParams {
  status?: string;
  plant?: string;
  category?: string;
  search?: string;
}

// Consolidation Filters
export interface ConsolidationFilters extends PaginationParams, SortParams {
  status?: string;
  minConfidence?: number;
  maxConfidence?: number;
  search?: string;
}

// Approval Filters
export interface ApprovalFilters extends PaginationParams, SortParams, DateRangeParams {
  status?: 'pending' | 'approved' | 'rejected';
  requiredLevel?: 'auto' | 'buyer' | 'manager';
  priority?: 'low' | 'medium' | 'high';
}

// Audit Filters
export interface AuditFilters extends PaginationParams, SortParams, DateRangeParams {
  action?: string;
  userRole?: UserRole | 'system';
  entityType?: string;
  search?: string;
}

// Feedback Filters
export interface FeedbackFilters extends PaginationParams, DateRangeParams {
  consolidationId?: string;
  status?: 'pending' | 'applied' | 'rejected';
}

// Action Payloads
export interface ApprovalActionPayload {
  action: 'approve' | 'reject' | 'override';
  comment: string;
  userId: string;
}

export interface FeedbackSubmitPayload {
  consolidationId: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  feedbackText: string;
}

export interface ConsolidationActionPayload {
  action: 'approve' | 'reject' | 'modify';
  comment?: string;
  userId: string;
  modifiedPrIds?: string[];
}

// API Configuration
export interface ApiConfig {
  baseUrl: string;
  timeout: number;
  mockDelay: number;
  enableMockErrors: boolean;
  mockErrorRate: number; // 0-1, probability of error
}

// Error Types
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  timestamp: string;
}
