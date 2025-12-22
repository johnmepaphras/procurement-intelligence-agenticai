import { AuditEntry, AuditAction } from '@/types/entities';
import { ApiResponse, PaginatedResponse, AuditFilters } from '@/types/api';
import { mockAuditEntries, getAuditEntryById, getAuditEntriesByEntity } from '@/mock-data';
import { mockApiCall, paginateData, searchData, sortData } from './apiClient';
import { isWithinInterval, startOfDay, endOfDay, parseISO } from 'date-fns';

// ============================================
// Audit Log Service
// ============================================

// In-memory state for demo
let auditState = [...mockAuditEntries];

/**
 * Get all audit entries with optional filters
 */
export async function getAuditEntries(
  filters?: AuditFilters
): Promise<ApiResponse<PaginatedResponse<AuditEntry>>> {
  return mockApiCall(() => {
    let data = [...auditState];

    // Apply search filter
    if (filters?.search) {
      data = searchData(data, filters.search, ['userName', 'entityId', 'details', 'affectedPRs', 'affectedRFQs']);
    }

    // Apply action filter
    if (filters?.action && filters.action !== 'all') {
      data = data.filter((e) => e.action === filters.action);
    }

    // Apply user role filter
    if (filters?.userRole) {
      data = data.filter((e) => e.userRole === filters.userRole);
    }

    // Apply entity type filter
    if (filters?.entityType && filters.entityType !== 'all') {
      data = data.filter((e) => e.entityType === filters.entityType);
    }

    // Apply date range filter
    if (filters?.startDate && filters?.endDate) {
      const start = startOfDay(parseISO(filters.startDate));
      const end = endOfDay(parseISO(filters.endDate));
      data = data.filter((e) => 
        isWithinInterval(e.timestamp, { start, end })
      );
    }

    // Apply sorting
    if (filters?.sortBy) {
      data = sortData(data, filters.sortBy as keyof AuditEntry, filters.sortOrder || 'desc');
    } else {
      // Default sort by timestamp descending
      data = sortData(data, 'timestamp', 'desc');
    }

    // Apply pagination
    const { items, pagination } = paginateData(data, filters?.page, filters?.pageSize);

    return { data: items, pagination };
  });
}

/**
 * Get a single audit entry by ID
 */
export async function getAuditEntry(id: string): Promise<ApiResponse<AuditEntry | null>> {
  return mockApiCall(() => {
    const entry = auditState.find((e) => e.id === id);
    if (!entry) {
      throw new Error(`Audit entry ${id} not found`);
    }
    return entry;
  });
}

/**
 * Get audit entries for a specific entity
 */
export async function getEntityAuditTrail(entityId: string): Promise<ApiResponse<AuditEntry[]>> {
  return mockApiCall(() => {
    return auditState.filter((e) => e.entityId === entityId);
  });
}

/**
 * Create a new audit entry
 */
export async function createAuditEntry(
  entry: Omit<AuditEntry, 'id' | 'timestamp'>
): Promise<ApiResponse<AuditEntry>> {
  return mockApiCall(() => {
    const newEntry: AuditEntry = {
      ...entry,
      id: `aud-${Date.now()}`,
      timestamp: new Date(),
    };

    auditState.unshift(newEntry);
    return newEntry;
  });
}

/**
 * Get audit statistics
 */
export async function getAuditStatistics(): Promise<ApiResponse<{
  total: number;
  byAction: Record<string, number>;
  byRole: Record<string, number>;
  overrideCount: number;
  recentActivity: number;
}>> {
  return mockApiCall(() => {
    const now = new Date();
    const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const stats = {
      total: auditState.length,
      byAction: {} as Record<string, number>,
      byRole: {} as Record<string, number>,
      overrideCount: 0,
      recentActivity: 0,
    };

    auditState.forEach((e) => {
      stats.byAction[e.action] = (stats.byAction[e.action] || 0) + 1;
      stats.byRole[e.userRole] = (stats.byRole[e.userRole] || 0) + 1;
      if (e.isManualOverride) stats.overrideCount++;
      if (e.timestamp >= dayAgo) stats.recentActivity++;
    });

    return stats;
  });
}

/**
 * Export audit log (returns formatted data)
 */
export async function exportAuditLog(
  format: 'csv' | 'json',
  filters?: AuditFilters
): Promise<ApiResponse<string>> {
  return mockApiCall(() => {
    // Get filtered data
    let data = [...auditState];

    if (filters?.action && filters.action !== 'all') {
      data = data.filter((e) => e.action === filters.action);
    }
    if (filters?.userRole) {
      data = data.filter((e) => e.userRole === filters.userRole);
    }

    if (format === 'json') {
      return JSON.stringify(data, null, 2);
    }

    // CSV format
    const headers = ['ID', 'Timestamp', 'User', 'Role', 'Action', 'Entity', 'Details', 'AI Score', 'Override', 'Value'];
    const rows = data.map((e) => [
      e.id,
      e.timestamp.toISOString(),
      e.userName,
      e.userRole,
      e.action,
      e.entityId,
      `"${e.details.replace(/"/g, '""')}"`,
      e.aiScoreAtDecision,
      e.isManualOverride ? 'Yes' : 'No',
      e.value,
    ]);

    return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  }, { customDelay: 1000 }); // Longer delay for export
}

/**
 * Reset audit state (for testing)
 */
export function resetAuditState(): void {
  auditState = [...mockAuditEntries];
}
