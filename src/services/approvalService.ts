import { Approval } from '@/types/entities';
import { ApiResponse, PaginatedResponse, ApprovalFilters, ApprovalActionPayload } from '@/types/api';
import { mockApprovals, getApprovalById, getPendingApprovals } from '@/mock-data';
import { mockApiCall, paginateData, searchData, sortData } from './apiClient';

// ============================================
// Approval Service
// ============================================

// In-memory state for demo (would be database in real app)
let approvalsState = [...mockApprovals];

/**
 * Get all approvals with optional filters
 */
export async function getApprovals(
  filters?: ApprovalFilters
): Promise<ApiResponse<PaginatedResponse<Approval>>> {
  return mockApiCall(() => {
    let data = [...approvalsState];

    // Apply status filter
    if (filters?.status) {
      data = data.filter((a) => a.status === filters.status);
    }

    // Apply required level filter
    if (filters?.requiredLevel) {
      data = data.filter((a) => a.requiredLevel === filters.requiredLevel);
    }

    // Apply priority filter
    if (filters?.priority) {
      data = data.filter((a) => a.priority === filters.priority);
    }

    // Apply sorting
    if (filters?.sortBy) {
      data = sortData(data, filters.sortBy as keyof Approval, filters.sortOrder || 'desc');
    } else {
      // Default sort by requestedAt descending
      data = sortData(data, 'requestedAt', 'desc');
    }

    // Apply pagination
    const { items, pagination } = paginateData(data, filters?.page, filters?.pageSize);

    return { data: items, pagination };
  });
}

/**
 * Get pending approvals only
 */
export async function getPendingApprovalsAPI(): Promise<ApiResponse<Approval[]>> {
  return mockApiCall(() => {
    return approvalsState.filter((a) => a.status === 'pending');
  });
}

/**
 * Get a single approval by ID
 */
export async function getApproval(id: string): Promise<ApiResponse<Approval | null>> {
  return mockApiCall(() => {
    const approval = approvalsState.find((a) => a.id === id);
    if (!approval) {
      throw new Error(`Approval ${id} not found`);
    }
    return approval;
  });
}

/**
 * Approve an approval request
 */
export async function approveRequest(
  id: string,
  payload: ApprovalActionPayload
): Promise<ApiResponse<Approval>> {
  return mockApiCall(() => {
    const index = approvalsState.findIndex((a) => a.id === id);
    if (index === -1) {
      throw new Error(`Approval ${id} not found`);
    }

    const updated: Approval = {
      ...approvalsState[index],
      status: 'approved',
      approvedBy: payload.userId,
      approvedAt: new Date().toISOString(),
      comment: payload.comment,
    };

    approvalsState[index] = updated;
    return updated;
  });
}

/**
 * Reject an approval request
 */
export async function rejectRequest(
  id: string,
  payload: ApprovalActionPayload
): Promise<ApiResponse<Approval>> {
  return mockApiCall(() => {
    const index = approvalsState.findIndex((a) => a.id === id);
    if (index === -1) {
      throw new Error(`Approval ${id} not found`);
    }

    const updated: Approval = {
      ...approvalsState[index],
      status: 'rejected',
      rejectedBy: payload.userId,
      rejectedAt: new Date().toISOString(),
      comment: payload.comment,
    };

    approvalsState[index] = updated;
    return updated;
  });
}

/**
 * Admin override approval
 */
export async function overrideApproval(
  id: string,
  payload: ApprovalActionPayload
): Promise<ApiResponse<Approval>> {
  return mockApiCall(() => {
    const index = approvalsState.findIndex((a) => a.id === id);
    if (index === -1) {
      throw new Error(`Approval ${id} not found`);
    }

    const updated: Approval = {
      ...approvalsState[index],
      status: 'approved',
      approvedBy: `${payload.userId} (Override)`,
      approvedAt: new Date().toISOString(),
      comment: `[ADMIN OVERRIDE] ${payload.comment}`,
    };

    approvalsState[index] = updated;
    return updated;
  });
}

/**
 * Get approval statistics
 */
export async function getApprovalStatistics(): Promise<ApiResponse<{
  pending: number;
  approved: number;
  rejected: number;
  totalValue: number;
  byLevel: Record<string, number>;
}>> {
  return mockApiCall(() => {
    const stats = {
      pending: 0,
      approved: 0,
      rejected: 0,
      totalValue: 0,
      byLevel: {} as Record<string, number>,
    };

    approvalsState.forEach((a) => {
      if (a.status === 'pending') stats.pending++;
      if (a.status === 'approved') stats.approved++;
      if (a.status === 'rejected') stats.rejected++;
      if (a.status === 'pending') stats.totalValue += a.totalValue;
      stats.byLevel[a.requiredLevel] = (stats.byLevel[a.requiredLevel] || 0) + 1;
    });

    return stats;
  });
}

/**
 * Reset approvals state (for testing)
 */
export function resetApprovalsState(): void {
  approvalsState = [...mockApprovals];
}
