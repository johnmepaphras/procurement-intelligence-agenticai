// ============================================
// ProcuraIQ Type Definitions
// ============================================

// User & Role Types
export type UserRole = 'admin' | 'manager' | 'buyer' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  plant?: string;
}

// Purchase Requisition Types
export type PRStatus = 'new' | 'under_analysis' | 'consolidated' | 'excluded';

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
  status: PRStatus;
  estimatedValue: number;
  currency: string;
  specifications?: string;
}

// Consolidation Types
export type ConsolidationStatus = 'pending' | 'approved' | 'rejected' | 'draft';

export interface ConsolidationRationale {
  id: string;
  type: 'vendor_overlap' | 'category_match' | 'historical_pattern' | 'delivery_alignment' | 'specification_similarity';
  description: string;
  confidence: number;
  details?: string;
}

export interface ConsolidationGroup {
  id: string;
  name: string;
  status: ConsolidationStatus;
  confidenceScore: number;
  prIds: string[];
  prs: PurchaseRequisition[];
  totalValue: number;
  currency: string;
  affectedPlants: string[];
  deliveryWindowStart: string;
  deliveryWindowEnd: string;
  rationale: ConsolidationRationale[];
  suggestedVendors?: string[];
  createdAt: string;
  createdBy: string;
  approvalRequired: boolean;
  approvedBy?: string;
  approvedAt?: string;
  rejectedBy?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  feedback?: ConsolidationFeedback[];
}

// Feedback Types
export interface ConsolidationFeedback {
  id: string;
  consolidationId: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  feedbackText: string;
  aiInterpretation?: string;
  createdAt: string;
}

// Audit Types
export type AuditAction = 
  | 'consolidation_created'
  | 'consolidation_approved'
  | 'consolidation_rejected'
  | 'pr_excluded'
  | 'pr_included'
  | 'group_split'
  | 'group_merged'
  | 'feedback_submitted'
  | 'rfq_created';

export interface AuditEntry {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: AuditAction;
  entityType: 'consolidation' | 'pr' | 'rfq';
  entityId: string;
  details: string;
  previousValue?: string;
  newValue?: string;
  confidenceAtTime?: number;
}

// Analytics Types
export interface ProcurementKPIs {
  totalPRs: number;
  totalConsolidations: number;
  acceptanceRate: number;
  estimatedSavings: number;
  avgConfidenceScore: number;
  pendingApprovals: number;
  rfqsCreated: number;
}

export interface TrendData {
  date: string;
  value: number;
}

// Approval Types
export interface ApprovalThreshold {
  id: string;
  minValue: number;
  maxValue: number;
  requiredRole: UserRole;
  autoApprove: boolean;
}

// Navigation Types
export interface NavItem {
  title: string;
  href: string;
  icon: string;
  roles: UserRole[];
  badge?: number;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
