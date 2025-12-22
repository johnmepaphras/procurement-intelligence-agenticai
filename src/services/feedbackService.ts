import { Feedback, ParsedRule } from '@/types/entities';
import { ApiResponse, PaginatedResponse, FeedbackFilters, FeedbackSubmitPayload } from '@/types/api';
import { mockFeedback, getFeedbackById, getFeedbackByConsolidation } from '@/mock-data';
import { mockApiCall, paginateData, sortData } from './apiClient';

// ============================================
// Feedback Service
// ============================================

// In-memory state for demo
let feedbackState = [...mockFeedback];

/**
 * Simulate AI parsing of feedback text
 */
const simulateParsing = (input: string): ParsedRule[] => {
  const rules: ParsedRule[] = [];
  const lowerInput = input.toLowerCase();

  if (lowerInput.includes('identical') || lowerInput.includes('same type') || lowerInput.includes('match')) {
    rules.push({
      id: `rule-${Date.now()}-1`,
      type: 'constraint',
      description: 'Enforce exact category matching for consolidation',
      confidence: Math.floor(Math.random() * 10) + 88,
      parameters: { match_type: 'exact', category: 'detected' },
    });
  }

  if (lowerInput.includes('day') || lowerInput.includes('wait') || lowerInput.includes('window')) {
    const dayMatch = lowerInput.match(/(\d+)\s*day/);
    rules.push({
      id: `rule-${Date.now()}-2`,
      type: 'timing',
      description: 'Set consolidation time window constraint',
      confidence: Math.floor(Math.random() * 8) + 90,
      parameters: { max_days: dayMatch ? parseInt(dayMatch[1]) : 7, unit: 'days' },
    });
  }

  if (lowerInput.includes('prefer') || lowerInput.includes('priority') || lowerInput.includes('first')) {
    rules.push({
      id: `rule-${Date.now()}-3`,
      type: 'preference',
      description: 'Apply vendor/supplier preference rule',
      confidence: Math.floor(Math.random() * 12) + 82,
      parameters: { priority_type: 'preference' },
    });
  }

  if (lowerInput.includes('group') || lowerInput.includes('cluster') || lowerInput.includes('region')) {
    rules.push({
      id: `rule-${Date.now()}-4`,
      type: 'grouping',
      description: 'Enable logical grouping optimization',
      confidence: Math.floor(Math.random() * 10) + 85,
      parameters: { strategy: 'cluster' },
    });
  }

  // Default rule if nothing specific detected
  if (rules.length === 0) {
    rules.push({
      id: `rule-${Date.now()}-5`,
      type: 'preference',
      description: 'General procurement preference noted',
      confidence: Math.floor(Math.random() * 15) + 70,
      parameters: { type: 'general' },
    });
  }

  return rules;
};

/**
 * Get all feedback with optional filters
 */
export async function getFeedbackList(
  filters?: FeedbackFilters
): Promise<ApiResponse<PaginatedResponse<Feedback>>> {
  return mockApiCall(() => {
    let data = [...feedbackState];

    // Apply consolidation filter
    if (filters?.consolidationId) {
      data = data.filter((f) => f.consolidationId === filters.consolidationId);
    }

    // Apply status filter
    if (filters?.status) {
      data = data.filter((f) => f.status === filters.status);
    }

    // Sort by createdAt descending
    data = sortData(data, 'createdAt', 'desc');

    // Apply pagination
    const { items, pagination } = paginateData(data, filters?.page, filters?.pageSize);

    return { data: items, pagination };
  });
}

/**
 * Get feedback for a specific consolidation
 */
export async function getConsolidationFeedback(
  consolidationId: string
): Promise<ApiResponse<Feedback[]>> {
  return mockApiCall(() => {
    return feedbackState.filter((f) => f.consolidationId === consolidationId);
  });
}

/**
 * Get a single feedback entry by ID
 */
export async function getFeedback(id: string): Promise<ApiResponse<Feedback | null>> {
  return mockApiCall(() => {
    const feedback = feedbackState.find((f) => f.id === id);
    if (!feedback) {
      throw new Error(`Feedback ${id} not found`);
    }
    return feedback;
  });
}

/**
 * Submit new feedback
 */
export async function submitFeedback(
  payload: FeedbackSubmitPayload
): Promise<ApiResponse<Feedback>> {
  return mockApiCall(() => {
    const parsedRules = simulateParsing(payload.feedbackText);

    const newFeedback: Feedback = {
      id: `fb-${Date.now()}`,
      consolidationId: payload.consolidationId,
      userId: payload.userId,
      userName: payload.userName,
      userRole: payload.userRole,
      feedbackText: payload.feedbackText,
      parsedRules,
      status: 'pending',
      createdAt: new Date(),
    };

    feedbackState.unshift(newFeedback);
    return newFeedback;
  });
}

/**
 * Apply a feedback rule
 */
export async function applyFeedback(
  id: string,
  appliedBy: string
): Promise<ApiResponse<Feedback>> {
  return mockApiCall(() => {
    const index = feedbackState.findIndex((f) => f.id === id);
    if (index === -1) {
      throw new Error(`Feedback ${id} not found`);
    }

    const updated: Feedback = {
      ...feedbackState[index],
      status: 'applied',
      appliedBy,
      appliedAt: new Date().toISOString(),
    };

    feedbackState[index] = updated;
    return updated;
  });
}

/**
 * Reject a feedback rule
 */
export async function rejectFeedback(id: string): Promise<ApiResponse<Feedback>> {
  return mockApiCall(() => {
    const index = feedbackState.findIndex((f) => f.id === id);
    if (index === -1) {
      throw new Error(`Feedback ${id} not found`);
    }

    const updated: Feedback = {
      ...feedbackState[index],
      status: 'rejected',
    };

    feedbackState[index] = updated;
    return updated;
  });
}

/**
 * Get feedback statistics
 */
export async function getFeedbackStatistics(): Promise<ApiResponse<{
  total: number;
  pending: number;
  applied: number;
  rejected: number;
  byRuleType: Record<string, number>;
}>> {
  return mockApiCall(() => {
    const stats = {
      total: feedbackState.length,
      pending: 0,
      applied: 0,
      rejected: 0,
      byRuleType: {} as Record<string, number>,
    };

    feedbackState.forEach((f) => {
      if (f.status === 'pending') stats.pending++;
      if (f.status === 'applied') stats.applied++;
      if (f.status === 'rejected') stats.rejected++;
      
      f.parsedRules.forEach((rule) => {
        stats.byRuleType[rule.type] = (stats.byRuleType[rule.type] || 0) + 1;
      });
    });

    return stats;
  });
}

/**
 * Reset feedback state (for testing)
 */
export function resetFeedbackState(): void {
  feedbackState = [...mockFeedback];
}
