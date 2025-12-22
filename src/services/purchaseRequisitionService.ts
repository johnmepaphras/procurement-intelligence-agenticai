import { PurchaseRequisition } from '@/types/entities';
import { ApiResponse, PaginatedResponse, PRFilters } from '@/types/api';
import { mockPurchaseRequisitions, getPurchaseRequisitionById, getPurchaseRequisitionsByIds } from '@/mock-data';
import { mockApiCall, paginateData, searchData, sortData } from './apiClient';

// ============================================
// Purchase Requisition Service
// ============================================

/**
 * Get all purchase requisitions with optional filters
 */
export async function getPurchaseRequisitions(
  filters?: PRFilters
): Promise<ApiResponse<PaginatedResponse<PurchaseRequisition>>> {
  return mockApiCall(() => {
    let data = [...mockPurchaseRequisitions];

    // Apply search filter
    if (filters?.search) {
      data = searchData(data, filters.search, ['prNumber', 'item', 'description', 'plant', 'category', 'requestedBy']);
    }

    // Apply status filter
    if (filters?.status && filters.status !== 'all') {
      data = data.filter((pr) => pr.status === filters.status);
    }

    // Apply plant filter
    if (filters?.plant && filters.plant !== 'all') {
      data = data.filter((pr) => pr.plant === filters.plant);
    }

    // Apply category filter
    if (filters?.category && filters.category !== 'all') {
      data = data.filter((pr) => pr.category === filters.category);
    }

    // Apply sorting
    if (filters?.sortBy) {
      data = sortData(data, filters.sortBy as keyof PurchaseRequisition, filters.sortOrder || 'desc');
    }

    // Apply pagination
    const { items, pagination } = paginateData(data, filters?.page, filters?.pageSize);

    return { data: items, pagination };
  });
}

/**
 * Get a single purchase requisition by ID
 */
export async function getPurchaseRequisition(
  id: string
): Promise<ApiResponse<PurchaseRequisition | null>> {
  return mockApiCall(() => {
    const pr = getPurchaseRequisitionById(id);
    if (!pr) {
      throw new Error(`Purchase requisition ${id} not found`);
    }
    return pr;
  });
}

/**
 * Get multiple purchase requisitions by IDs
 */
export async function getPurchaseRequisitionsBatch(
  ids: string[]
): Promise<ApiResponse<PurchaseRequisition[]>> {
  return mockApiCall(() => {
    return getPurchaseRequisitionsByIds(ids);
  });
}

/**
 * Update a purchase requisition status
 */
export async function updatePurchaseRequisitionStatus(
  id: string,
  status: PurchaseRequisition['status'],
  consolidationId?: string
): Promise<ApiResponse<PurchaseRequisition>> {
  return mockApiCall(() => {
    const index = mockPurchaseRequisitions.findIndex((pr) => pr.id === id);
    if (index === -1) {
      throw new Error(`Purchase requisition ${id} not found`);
    }
    
    // In real API, this would update the database
    const updated: PurchaseRequisition = {
      ...mockPurchaseRequisitions[index],
      status,
      consolidationId,
    };
    
    return updated;
  });
}

/**
 * Get unique plants from all PRs
 */
export async function getPlants(): Promise<ApiResponse<string[]>> {
  return mockApiCall(() => {
    const plants = [...new Set(mockPurchaseRequisitions.map((pr) => pr.plant))];
    return plants.sort();
  });
}

/**
 * Get unique categories from all PRs
 */
export async function getCategories(): Promise<ApiResponse<string[]>> {
  return mockApiCall(() => {
    const categories = [...new Set(mockPurchaseRequisitions.map((pr) => pr.category))];
    return categories.sort();
  });
}

/**
 * Get PR statistics
 */
export async function getPRStatistics(): Promise<ApiResponse<{
  total: number;
  byStatus: Record<string, number>;
  byPlant: Record<string, number>;
  totalValue: number;
}>> {
  return mockApiCall(() => {
    const byStatus: Record<string, number> = {};
    const byPlant: Record<string, number> = {};
    let totalValue = 0;

    mockPurchaseRequisitions.forEach((pr) => {
      byStatus[pr.status] = (byStatus[pr.status] || 0) + 1;
      byPlant[pr.plant] = (byPlant[pr.plant] || 0) + 1;
      totalValue += pr.estimatedValue;
    });

    return {
      total: mockPurchaseRequisitions.length,
      byStatus,
      byPlant,
      totalValue,
    };
  });
}
