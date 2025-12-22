// ============================================
// Entity Types - Extended for API Layer
// ============================================

import { UserRole } from './index';

// Approval Entity (extended)
export interface Approval {
  id: string;
  consolidationId: string;
  name: string;
  totalValue: number;
  confidenceScore: number;
  requestedBy: string;
  requestedAt: string;
  reason: string;
  prCount: number;
  plants: string[];
  priority: 'low' | 'medium' | 'high';
  requiredLevel: 'auto' | 'buyer' | 'manager';
  status: 'pending' | 'approved' | 'rejected';
  lineItems: ApprovalLineItem[];
  approvedBy?: string;
  approvedAt?: string;
  rejectedBy?: string;
  rejectedAt?: string;
  comment?: string;
}

export interface ApprovalLineItem {
  prId: string;
  item: string;
  quantity: number;
  plant: string;
  value: number;
  deliveryDate?: string;
}

// Audit Entry (extended for API)
export interface AuditEntry {
  id: string;
  timestamp: Date;
  userId: string;
  userName: string;
  userRole: UserRole | 'system';
  action: AuditAction;
  entityType: 'consolidation' | 'pr' | 'rfq' | 'approval';
  entityId: string;
  affectedPRs: string[];
  affectedRFQs: string[];
  details: string;
  aiScoreAtDecision: number;
  isManualOverride: boolean;
  value: number;
  ipAddress?: string;
  sessionId?: string;
}

export type AuditAction =
  | 'consolidation_created'
  | 'consolidation_approved'
  | 'consolidation_rejected'
  | 'auto_approved'
  | 'admin_override'
  | 'pr_excluded'
  | 'pr_included'
  | 'group_split'
  | 'group_merged'
  | 'feedback_submitted'
  | 'rfq_created';

// Feedback Entity (extended)
export interface Feedback {
  id: string;
  consolidationId: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  feedbackText: string;
  parsedRules: ParsedRule[];
  status: 'pending' | 'applied' | 'rejected';
  appliedBy?: string;
  appliedAt?: string;
  createdAt: Date;
}

export interface ParsedRule {
  id: string;
  type: 'constraint' | 'preference' | 'timing' | 'grouping';
  description: string;
  confidence: number;
  parameters?: Record<string, string | number>;
}

// Consolidation Group (extended for API)
export interface ConsolidationGroup {
  id: string;
  name: string;
  status: 'pending' | 'approved' | 'rejected' | 'draft';
  confidenceScore: number;
  prIds: string[];
  totalValue: number;
  currency: string;
  affectedPlants: string[];
  deliveryWindowStart: string;
  deliveryWindowEnd: string;
  rationale: ConsolidationRationale[];
  suggestedVendors: string[];
  createdAt: string;
  createdBy: string;
  approvalRequired: boolean;
  warnings: ConsolidationWarning[];
  estimatedSavings: number;
  savingsPercentage: number;
}

export interface ConsolidationRationale {
  id: string;
  type: 'vendor_overlap' | 'category_match' | 'historical_pattern' | 'delivery_alignment' | 'specification_similarity';
  description: string;
  confidence: number;
  details?: string;
}

export interface ConsolidationWarning {
  type: 'delivery_conflict' | 'high_value' | 'low_confidence' | 'vendor_risk';
  severity: 'info' | 'warning' | 'error';
  message: string;
}

// Purchase Requisition (extended for API)
export interface PurchaseRequisition {
  id: string;
  prNumber: string;
  item: string;
  description: string;
  quantity: number;
  unit: string;
  plant: string;
  plantName: string;
  category: string;
  deliveryDate: string;
  requestedBy: string;
  createdAt: string;
  status: 'new' | 'under_analysis' | 'consolidated' | 'excluded';
  estimatedValue: number;
  currency: string;
  specifications?: string;
  consolidationId?: string;
  vendor?: string;
}
