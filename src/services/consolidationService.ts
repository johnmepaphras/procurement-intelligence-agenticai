import { ConsolidationGroup } from '@/types/entities';
import { ApiResponse, PaginatedResponse, ConsolidationFilters, ConsolidationActionPayload } from '@/types/api';
import { mockConsolidations, getConsolidationById } from '@/mock-data';
import { mockApiCall, paginateData, searchData, sortData } from './apiClient';

// ============================================
// Consolidation Service
// ============================================

/**
 * Get all consolidation groups with optional filters
 */
export async function getConsolidations(
  filters?: ConsolidationFilters
): Promise<ApiResponse<PaginatedResponse<ConsolidationGroup>>> {
  return mockApiCall(() => {
    let data = [...mockConsolidations];

    // Apply search filter
    if (filters?.search) {
      data = searchData(data, filters.search, ['id', 'name', 'affectedPlants']);
    }

    // Apply status filter
    if (filters?.status && filters.status !== 'all') {
      data = data.filter((cg) => cg.status === filters.status);
    }

    // Apply confidence filter
    if (filters?.minConfidence !== undefined) {
      data = data.filter((cg) => cg.confidenceScore >= filters.minConfidence!);
    }
    if (filters?.maxConfidence !== undefined) {
      data = data.filter((cg) => cg.confidenceScore <= filters.maxConfidence!);
    }

    // Apply sorting
    if (filters?.sortBy) {
      data = sortData(data, filters.sortBy as keyof ConsolidationGroup, filters.sortOrder || 'desc');
    } else {
      // Default sort by createdAt descending
      data = sortData(data, 'createdAt', 'desc');
    }

    // Apply pagination
    const { items, pagination } = paginateData(data, filters?.page, filters?.pageSize);

    return { data: items, pagination };
  });
}

/**
 * Get a single consolidation group by ID
 */
export async function getConsolidation(
  id: string
): Promise<ApiResponse<ConsolidationGroup | null>> {
  return mockApiCall(() => {
    const consolidation = getConsolidationById(id);
    if (!consolidation) {
      throw new Error(`Consolidation group ${id} not found`);
    }
    return consolidation;
  });
}

/**
 * Approve a consolidation group
 */
export async function approveConsolidation(
  id: string,
  payload: ConsolidationActionPayload
): Promise<ApiResponse<ConsolidationGroup>> {
  return mockApiCall(() => {
    const consolidation = getConsolidationById(id);
    if (!consolidation) {
      throw new Error(`Consolidation group ${id} not found`);
    }

    const updated: ConsolidationGroup = {
      ...consolidation,
      status: 'approved',
    };

    return updated;
  });
}

/**
 * Reject a consolidation group
 */
export async function rejectConsolidation(
  id: string,
  payload: ConsolidationActionPayload
): Promise<ApiResponse<ConsolidationGroup>> {
  return mockApiCall(() => {
    const consolidation = getConsolidationById(id);
    if (!consolidation) {
      throw new Error(`Consolidation group ${id} not found`);
    }

    const updated: ConsolidationGroup = {
      ...consolidation,
      status: 'rejected',
    };

    return updated;
  });
}

/**
 * Modify a consolidation group (add/remove PRs)
 */
export async function modifyConsolidation(
  id: string,
  prIds: string[]
): Promise<ApiResponse<ConsolidationGroup>> {
  return mockApiCall(() => {
    const consolidation = getConsolidationById(id);
    if (!consolidation) {
      throw new Error(`Consolidation group ${id} not found`);
    }

    const updated: ConsolidationGroup = {
      ...consolidation,
      prIds,
    };

    return updated;
  });
}

/**
 * Get consolidation statistics
 */
export async function getConsolidationStatistics(): Promise<ApiResponse<{
  total: number;
  byStatus: Record<string, number>;
  avgConfidence: number;
  totalValue: number;
  totalSavings: number;
}>> {
  return mockApiCall(() => {
    const byStatus: Record<string, number> = {};
    let totalConfidence = 0;
    let totalValue = 0;
    let totalSavings = 0;

    mockConsolidations.forEach((cg) => {
      byStatus[cg.status] = (byStatus[cg.status] || 0) + 1;
      totalConfidence += cg.confidenceScore;
      totalValue += cg.totalValue;
      totalSavings += cg.estimatedSavings;
    });

    return {
      total: mockConsolidations.length,
      byStatus,
      avgConfidence: totalConfidence / mockConsolidations.length,
      totalValue,
      totalSavings,
    };
  });
}

/**
 * Get pending consolidations requiring approval
 */
export async function getPendingConsolidations(): Promise<ApiResponse<ConsolidationGroup[]>> {
  return mockApiCall(() => {
    return mockConsolidations.filter((cg) => cg.status === 'pending' && cg.approvalRequired);
  });
}
