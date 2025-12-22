// ============================================
// Services Barrel Export
// ============================================

// Configuration
export * from './config';

// Base API Client
export * from './apiClient';

// Entity Services
export * from './purchaseRequisitionService';
export * from './consolidationService';
export * from './approvalService';
export * from './feedbackService';
export * from './auditService';

// Re-export types for convenience
export type { ApiResponse, PaginatedResponse, ApiConfig, ApiError } from '@/types/api';
