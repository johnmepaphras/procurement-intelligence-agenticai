import { useState } from 'react';
import {
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  DollarSign,
  Layers,
  User,
  Calendar,
  Shield,
  FileText,
  MessageSquare,
  History,
  Zap,
  ArrowRight,
  Eye,
  ShieldCheck,
  Sparkles,
  Package,
  Building2,
  CreditCard,
  Tag,
  Monitor,
  Server,
  Boxes,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

// Approval threshold rules
const APPROVAL_THRESHOLDS = [
  { max: 50000, label: 'AUTO (<50K)', level: 'auto', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
  { max: 250000, label: 'BUYER (50K-250K)', level: 'buyer', color: 'bg-primary/10 text-primary border-primary/20' },
  { max: Infinity, label: 'MANAGER (>250K)', level: 'manager', color: 'bg-rose-500/10 text-rose-500 border-rose-500/20' },
];

const getApprovalThreshold = (value: number) => {
  return APPROVAL_THRESHOLDS.find((t) => value <= t.max) || APPROVAL_THRESHOLDS[2];
};

// Mock approval queue data with enhanced details
const MOCK_APPROVALS = [
  {
    id: '#9921',
    name: 'Dell Technologies',
    totalValue: 285000,
    originalTotal: 297500,
    savings: 12500,
    savingsPercent: 4.2,
    confidenceScore: 98,
    requestedBy: 'System (AI)',
    requestedAt: 'Oct 24, 2023',
    reason: 'Value exceeds $250K - requires manager approval',
    prCount: 4,
    plants: ['Engineering', 'IT Ops', 'Design', 'Facilities'],
    priority: 'high',
    requiredLevel: 'manager',
    category: '4 items consolidated',
    vendor: 'Dell Technologies',
    paymentTerms: 'Net 60',
    deliveryDate: 'Nov 15, 2023',
    glAccount: '#40-2210-IT',
    aiInsight: 'AI has consolidated 4 requisitions from different departments for Dell Technologies. By grouping these orders, we qualify for the Q4 Enterprise Volume Discount, saving approximately $12,500 (4.2%). Risk score is low due to pre-vetted vendor status.',
    sourceRequisitions: [
      { id: 'Req #1002', item: '15x Latitude 7440', department: 'Engineering', value: 28500, icon: 'monitor' },
      { id: 'Req #1045', item: '2x PowerEdge Servers', department: 'IT Ops', value: 180000, icon: 'server' },
      { id: 'Req #1050', item: '50× 27" 4K Monitors', department: 'Design', value: 25000, icon: 'monitor' },
      { id: 'Req #1055', item: '50x WD19 Docks', department: 'Facilities', value: 11500, icon: 'boxes' },
    ],
    lineItems: [
      { pr: 'PR-001', item: 'Latitude 7440', qty: 15, plant: 'Engineering', value: 28500 },
      { pr: 'PR-002', item: 'PowerEdge Servers', qty: 2, plant: 'IT Ops', value: 180000 },
      { pr: 'PR-003', item: '27" 4K Monitors', qty: 50, plant: 'Design', value: 25000 },
      { pr: 'PR-004', item: 'WD19 Docks', qty: 50, plant: 'Facilities', value: 11500 },
    ],
    workflowStage: 'manager',
  },
  {
    id: '#9942',
    name: 'Salesforce Inc.',
    totalValue: 124500,
    originalTotal: 124500,
    savings: 0,
    savingsPercent: 0,
    confidenceScore: 92,
    requestedBy: 'Mike Chen',
    requestedAt: 'Oct 24, 2023',
    reason: 'Value exceeds $50K - requires buyer approval',
    prCount: 1,
    plants: ['Sales'],
    priority: 'medium',
    requiredLevel: 'buyer',
    category: 'Renewals',
    vendor: 'Salesforce Inc.',
    paymentTerms: 'Net 30',
    deliveryDate: 'Nov 1, 2023',
    glAccount: '#40-3100-SALES',
    aiInsight: 'Annual CRM license renewal for Sales department. Standard pricing applies with existing enterprise agreement.',
    sourceRequisitions: [
      { id: 'Req #1060', item: 'Salesforce Enterprise Licenses', department: 'Sales', value: 124500, icon: 'package' },
    ],
    lineItems: [
      { pr: 'PR-005', item: 'Salesforce Enterprise', qty: 150, plant: 'Sales', value: 124500 },
    ],
    workflowStage: 'buyer',
  },
  {
    id: '#9918',
    name: 'WeWork',
    totalValue: 85000,
    originalTotal: 85000,
    savings: 0,
    savingsPercent: 0,
    confidenceScore: 88,
    requestedBy: 'Sarah Williams',
    requestedAt: 'Oct 23, 2023',
    reason: 'Value exceeds $50K - requires buyer approval',
    prCount: 1,
    plants: ['Operations'],
    priority: 'medium',
    requiredLevel: 'buyer',
    category: 'Office Space',
    vendor: 'WeWork',
    paymentTerms: 'Monthly',
    deliveryDate: 'Nov 1, 2023',
    glAccount: '#40-5000-OPS',
    aiInsight: 'Quarterly office space expansion for Operations team. Verified against existing lease terms.',
    sourceRequisitions: [
      { id: 'Req #1062', item: 'Office Space Q4', department: 'Operations', value: 85000, icon: 'building' },
    ],
    lineItems: [
      { pr: 'PR-006', item: 'Office Space Q4', qty: 1, plant: 'Operations', value: 85000 },
    ],
    workflowStage: 'buyer',
  },
  {
    id: '#9855',
    name: 'Adobe Systems',
    totalValue: 42000,
    originalTotal: 42000,
    savings: 0,
    savingsPercent: 0,
    confidenceScore: 95,
    requestedBy: 'John Davis',
    requestedAt: 'Oct 20, 2023',
    reason: 'Under $50K - eligible for auto-approval',
    prCount: 1,
    plants: ['Marketing'],
    priority: 'low',
    requiredLevel: 'auto',
    category: 'Auto-Approved',
    vendor: 'Adobe Systems',
    paymentTerms: 'Annual',
    deliveryDate: 'Immediate',
    glAccount: '#40-4100-MKT',
    aiInsight: 'Creative Cloud license renewal. Auto-approved based on value threshold and existing vendor relationship.',
    sourceRequisitions: [
      { id: 'Req #1070', item: 'Adobe Creative Cloud', department: 'Marketing', value: 42000, icon: 'package' },
    ],
    lineItems: [
      { pr: 'PR-007', item: 'Adobe Creative Cloud', qty: 50, plant: 'Marketing', value: 42000 },
    ],
    workflowStage: 'approved',
  },
];

// Mock audit trail data
const MOCK_AUDIT_TRAIL = [
  {
    id: 'aud-001',
    consolidationId: 'CG-2024-007',
    action: 'approved',
    actor: 'Michael Torres',
    role: 'Manager',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    value: 156000,
    comment: 'Vendor pricing verified. Approved for RFQ.',
  },
  {
    id: 'aud-002',
    consolidationId: 'CG-2024-006',
    action: 'rejected',
    actor: 'Sarah Chen',
    role: 'Admin',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    value: 89000,
    comment: 'Requires additional compliance documentation.',
  },
  {
    id: 'aud-003',
    consolidationId: 'CG-2024-005',
    action: 'approved',
    actor: 'Emily Johnson',
    role: 'Buyer',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    value: 72000,
    comment: 'Standard procurement. Approved.',
  },
  {
    id: 'aud-004',
    consolidationId: 'CG-2024-004',
    action: 'override',
    actor: 'Sarah Chen',
    role: 'Admin',
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000),
    value: 315000,
    comment: 'Emergency procurement override - CEO approval obtained.',
  },
  {
    id: 'aud-005',
    consolidationId: 'CG-2024-003',
    action: 'auto-approved',
    actor: 'System',
    role: 'Auto',
    timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000),
    value: 28000,
    comment: 'Value under $50K threshold. Auto-approved.',
  },
];

type ApprovalItem = (typeof MOCK_APPROVALS)[0];
type AuditItem = (typeof MOCK_AUDIT_TRAIL)[0];

type FilterType = 'pending' | 'urgent' | 'high-value';

export default function Approvals() {
  const { user, canApprove, hasPermission } = useAuth();
  const [selectedApproval, setSelectedApproval] = useState<ApprovalItem | null>(MOCK_APPROVALS[0]);
  const [actionType, setActionType] = useState<'approve' | 'reject' | 'override' | null>(null);
  const [dialogApproval, setDialogApproval] = useState<ApprovalItem | null>(null);
  const [comment, setComment] = useState('');
  const [rationale, setRationale] = useState('');
  const [approvals, setApprovals] = useState(MOCK_APPROVALS);
  const [auditTrail, setAuditTrail] = useState<AuditItem[]>(MOCK_AUDIT_TRAIL);
  const [activeFilter, setActiveFilter] = useState<FilterType>('pending');

  const isAdmin = hasPermission(['admin']);
  const isManager = hasPermission(['admin', 'manager']);
  const isBuyer = hasPermission(['admin', 'manager', 'buyer']);
  const isViewer = user?.role === 'viewer';

  const pendingCount = approvals.filter(a => a.requiredLevel !== 'auto' || a.workflowStage !== 'approved').length;

  const canActOnApproval = (approval: ApprovalItem) => {
    if (isAdmin) return true;
    if (approval.requiredLevel === 'auto') return isBuyer;
    if (approval.requiredLevel === 'buyer') return isBuyer;
    if (approval.requiredLevel === 'manager') return isManager;
    return false;
  };

  const handleAction = (approval: ApprovalItem, action: 'approve' | 'reject' | 'override') => {
    setDialogApproval(approval);
    setActionType(action);
    setComment('');
  };

  const handleDirectAction = (action: 'approve' | 'reject') => {
    if (!selectedApproval) return;
    
    if (action === 'reject' && !rationale.trim()) {
      toast.error('Rationale required', { description: 'Please provide a reason for rejection.' });
      return;
    }

    const newAuditEntry: AuditItem = {
      id: `aud-${Date.now()}`,
      consolidationId: selectedApproval.id,
      action: action === 'approve' ? 'approved' : 'rejected',
      actor: user?.name || 'Unknown',
      role: user?.role === 'admin' ? 'Admin' : user?.role === 'manager' ? 'Manager' : 'Buyer',
      timestamp: new Date(),
      value: selectedApproval.totalValue,
      comment: rationale || `${action === 'approve' ? 'Approved' : 'Rejected'} by ${user?.name}`,
    };

    setAuditTrail([newAuditEntry, ...auditTrail]);
    setApprovals(approvals.filter((a) => a.id !== selectedApproval.id));
    
    const nextApproval = approvals.find(a => a.id !== selectedApproval.id);
    setSelectedApproval(nextApproval || null);
    setRationale('');

    toast.success(
      action === 'approve' ? 'Request approved' : 'Request rejected',
      { description: `Consolidation ${selectedApproval.id} has been ${action === 'approve' ? 'approved' : 'rejected'}` }
    );
  };

  const confirmAction = () => {
    if (!dialogApproval || !actionType) return;

    const newAuditEntry: AuditItem = {
      id: `aud-${Date.now()}`,
      consolidationId: dialogApproval.id,
      action: actionType === 'override' ? 'override' : actionType === 'approve' ? 'approved' : 'rejected',
      actor: user?.name || 'Unknown',
      role: user?.role === 'admin' ? 'Admin' : user?.role === 'manager' ? 'Manager' : 'Buyer',
      timestamp: new Date(),
      value: dialogApproval.totalValue,
      comment: comment || `${actionType === 'approve' ? 'Approved' : actionType === 'reject' ? 'Rejected' : 'Override applied'} by ${user?.name}`,
    };

    setAuditTrail([newAuditEntry, ...auditTrail]);
    setApprovals(approvals.filter((a) => a.id !== dialogApproval.id));

    if (selectedApproval?.id === dialogApproval.id) {
      const nextApproval = approvals.find(a => a.id !== dialogApproval.id);
      setSelectedApproval(nextApproval || null);
    }

    toast.success(
      actionType === 'approve'
        ? 'Consolidation approved'
        : actionType === 'reject'
        ? 'Consolidation rejected'
        : 'Admin override applied',
      {
        description: `${dialogApproval.id} has been ${actionType === 'approve' ? 'approved and queued for RFQ' : actionType === 'reject' ? 'rejected and returned' : 'overridden by admin'}`,
      }
    );

    setDialogApproval(null);
    setActionType(null);
    setComment('');
  };

  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'approved':
        return <CheckCircle className="h-4 w-4 text-emerald-500" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-destructive" />;
      case 'override':
        return <ShieldCheck className="h-4 w-4 text-primary" />;
      case 'auto-approved':
        return <Zap className="h-4 w-4 text-amber-500" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getRequisitionIcon = (icon: string) => {
    switch (icon) {
      case 'monitor':
        return <Monitor className="h-4 w-4" />;
      case 'server':
        return <Server className="h-4 w-4" />;
      case 'boxes':
        return <Boxes className="h-4 w-4" />;
      case 'building':
        return <Building2 className="h-4 w-4" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  const getWorkflowProgress = (stage: string) => {
    switch (stage) {
      case 'draft': return { step: 0, stages: ['DRAFT', 'BUYER', 'MANAGER', 'APPROVED'] };
      case 'buyer': return { step: 1, stages: ['DRAFT', 'BUYER', 'MANAGER', 'APPROVED'] };
      case 'manager': return { step: 2, stages: ['DRAFT', 'BUYER', 'MANAGER', 'APPROVED'] };
      case 'approved': return { step: 3, stages: ['DRAFT', 'BUYER', 'MANAGER', 'APPROVED'] };
      default: return { step: 0, stages: ['DRAFT', 'BUYER', 'MANAGER', 'APPROVED'] };
    }
  };

  // Viewer restriction message
  if (isViewer) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Approval Queue</h1>
          <p className="text-muted-foreground">View-only access to approval queue</p>
        </div>

        <Card className="border-amber-500/20 bg-amber-500/5">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10">
              <Eye className="h-6 w-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h3 className="font-semibold">View-Only Access</h3>
              <p className="text-sm text-muted-foreground">
                You can view the approval queue but cannot take actions. Contact a manager or admin for approval requests.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Read-only queue view */}
        <Card>
          <CardHeader>
            <CardTitle>Approval Queue</CardTitle>
            <CardDescription>Current consolidations pending approval</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {approvals.map((approval) => {
                const threshold = getApprovalThreshold(approval.totalValue);
                return (
                  <div key={approval.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-3">
                      <Layers className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{approval.name}</span>
                          <span className="font-mono text-xs text-muted-foreground">{approval.id}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{approval.prCount} PRs • {approval.plants.join(', ')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className={threshold.color}>
                        {threshold.label}
                      </Badge>
                      <span className="font-mono font-semibold">${approval.totalValue.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6">
      {/* Left Panel - Approval Queue List */}
      <div className="w-[420px] flex-shrink-0 flex flex-col">
        <div className="mb-4">
          <h1 className="text-xl font-bold tracking-tight">Approval Queue</h1>
          <p className="text-sm text-muted-foreground">Review consolidated requisitions.</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4">
          <Button
            size="sm"
            variant={activeFilter === 'pending' ? 'default' : 'outline'}
            onClick={() => setActiveFilter('pending')}
            className={cn(
              activeFilter === 'pending' && 'bg-primary text-primary-foreground'
            )}
          >
            Pending
            <Badge variant="secondary" className="ml-1.5 h-5 px-1.5 text-xs bg-white/20">
              {pendingCount}
            </Badge>
          </Button>
          <Button
            size="sm"
            variant={activeFilter === 'urgent' ? 'default' : 'outline'}
            onClick={() => setActiveFilter('urgent')}
          >
            Urgent (&gt;48h)
          </Button>
          <Button
            size="sm"
            variant={activeFilter === 'high-value' ? 'default' : 'outline'}
            onClick={() => setActiveFilter('high-value')}
          >
            High Value
          </Button>
        </div>

        {/* Approval Items List */}
        <ScrollArea className="flex-1">
          <div className="space-y-1 pr-4">
            {approvals.map((approval) => {
              const threshold = getApprovalThreshold(approval.totalValue);
              const isSelected = selectedApproval?.id === approval.id;

              return (
                <div
                  key={approval.id}
                  onClick={() => setSelectedApproval(approval)}
                  className={cn(
                    'p-4 rounded-lg cursor-pointer transition-all border',
                    isSelected
                      ? 'bg-card border-primary/50 shadow-sm'
                      : 'bg-card/50 border-transparent hover:bg-card hover:border-border'
                  )}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-mono">{approval.id}</span>
                      <span>•</span>
                      <span>{approval.requestedAt}</span>
                    </div>
                    <Badge variant="outline" className={cn('text-xs font-medium', threshold.color)}>
                      {threshold.label}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">{approval.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                        {approval.workflowStage === 'approved' ? (
                          <>
                            <CheckCircle className="h-3 w-3 text-emerald-500" />
                            <span className="text-emerald-600 dark:text-emerald-400">{approval.category}</span>
                          </>
                        ) : (
                          <>
                            <Package className="h-3 w-3" />
                            <span>{approval.category}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <span className="font-mono text-lg font-semibold">${approval.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              );
            })}

            {approvals.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle className="h-12 w-12 text-emerald-500 mb-4" />
                <h3 className="font-semibold text-lg">All Caught Up!</h3>
                <p className="text-muted-foreground">No pending approvals at this time.</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Right Panel - Detail View */}
      {selectedApproval ? (
        <div className="flex-1 flex flex-col overflow-hidden">
          <ScrollArea className="flex-1">
            <div className="pr-4 pb-4">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold">Consolidation {selectedApproval.id}</h2>
                    <Badge className={cn(
                      'font-medium',
                      selectedApproval.requiredLevel === 'manager' 
                        ? 'bg-rose-500 hover:bg-rose-600 text-white' 
                        : selectedApproval.requiredLevel === 'buyer'
                        ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                        : 'bg-emerald-500 hover:bg-emerald-600 text-white'
                    )}>
                      {selectedApproval.requiredLevel === 'manager' ? '💰 MANAGER APPROVAL' : 
                       selectedApproval.requiredLevel === 'buyer' ? 'BUYER APPROVAL' : 
                       '⚡ AUTO APPROVED'}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Vendor: <span className="text-foreground font-medium">{selectedApproval.vendor}</span>
                    <span className="mx-2">•</span>
                    Created by: <span className="text-foreground">{selectedApproval.requestedBy}</span>
                  </p>
                </div>
              </div>

              {/* Workflow Progress */}
              <div className="mb-6">
                {(() => {
                  const { step, stages } = getWorkflowProgress(selectedApproval.workflowStage);
                  return (
                    <div className="flex items-center justify-between">
                      {stages.map((stage, index) => (
                        <div key={stage} className="flex items-center">
                          <div className="flex flex-col items-center">
                            <div className={cn(
                              'w-3 h-3 rounded-full border-2',
                              index <= step 
                                ? 'bg-primary border-primary' 
                                : 'bg-muted border-muted-foreground/30'
                            )} />
                            <span className={cn(
                              'text-xs mt-1',
                              index === step ? 'text-primary font-medium' : 'text-muted-foreground'
                            )}>
                              {stage}
                            </span>
                          </div>
                          {index < stages.length - 1 && (
                            <div className={cn(
                              'h-0.5 w-16 mx-2 mt-[-12px]',
                              index < step ? 'bg-primary' : 'bg-muted'
                            )} />
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>

              {/* AI Insight Card */}
              <Card className="mb-6 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <Sparkles className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-foreground">ProcuraIQ Insight</span>
                        <Badge className="bg-emerald-500 text-white text-xs">
                          {selectedApproval.confidenceScore}% Confidence
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {selectedApproval.aiInsight.split('$').map((part, i) => 
                          i === 0 ? part : <span key={i}><span className="text-emerald-500 font-semibold">${part.split('.')[0]}</span>{part.includes('.') ? '.' + part.split('.').slice(1).join('.') : ''}</span>
                        )}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Source Requisitions & Consolidated PO */}
              <div className="grid grid-cols-5 gap-4 mb-6">
                {/* Source Requisitions */}
                <Card className="col-span-3">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium">
                        Source Requisitions ({selectedApproval.sourceRequisitions.length})
                      </CardTitle>
                      <Button variant="link" size="sm" className="text-primary h-auto p-0">
                        View All Details
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {selectedApproval.sourceRequisitions.map((req, index) => (
                      <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50">
                        <div className="flex h-8 w-8 items-center justify-center rounded bg-muted">
                          {getRequisitionIcon(req.icon)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{req.item}</p>
                          <p className="text-xs text-muted-foreground">{req.department} • {req.id}</p>
                        </div>
                        <span className="font-mono text-sm font-medium">${req.value.toLocaleString()}</span>
                      </div>
                    ))}
                    <Separator className="my-2" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Original Total</span>
                      <span className="font-mono font-medium">${selectedApproval.originalTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Consolidated Purchase Order */}
                <Card className="col-span-2 bg-gradient-to-br from-card to-muted/30">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-primary-foreground">
                        <CheckCircle className="h-3.5 w-3.5" />
                      </div>
                      <span className="font-semibold text-sm">Consolidated Purchase Order</span>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Payment Terms</span>
                        <span className="font-medium">{selectedApproval.paymentTerms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Delivery Date</span>
                        <span className="font-medium">{selectedApproval.deliveryDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">GL Account</span>
                        <span className="font-mono text-xs">{selectedApproval.glAccount}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-mono font-medium">${selectedApproval.originalTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </div>
                      {selectedApproval.savings > 0 && (
                        <div className="flex justify-between">
                          <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                            <Tag className="h-3.5 w-3.5" />
                            <span>Volume Discount</span>
                          </div>
                          <span className="font-mono font-medium text-emerald-600 dark:text-emerald-400">
                            -${selectedApproval.savings.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </span>
                        </div>
                      )}
                      <Separator />
                      <div className="flex justify-between items-end">
                        <span className="text-muted-foreground">Final Total</span>
                        <span className="font-mono text-2xl font-bold">${selectedApproval.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </ScrollArea>

          {/* Bottom Action Bar */}
          {canActOnApproval(selectedApproval) && selectedApproval.workflowStage !== 'approved' && (
            <div className="border-t pt-4 mt-auto">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <Textarea
                    placeholder="Add a rationale for your decision (Required for Rejection)..."
                    value={rationale}
                    onChange={(e) => setRationale(e.target.value)}
                    className="resize-none h-12 min-h-0"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Visible to Admins</p>
                </div>
                <div className="flex items-center gap-2">
                  {isAdmin && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleAction(selectedApproval, 'override')}
                    >
                      <Shield className="h-5 w-5" />
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => handleDirectAction('reject')}
                  >
                    <XCircle className="mr-2 h-4 w-4" />
                    Reject
                  </Button>
                  <Button
                    className="bg-emerald-600 hover:bg-emerald-700 text-white"
                    onClick={() => handleDirectAction('approve')}
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Approve Request
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Layers className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold">No Selection</h3>
            <p className="text-muted-foreground text-sm">Select an item from the queue to view details</p>
          </div>
        </div>
      )}

      {/* Action Dialog */}
      <Dialog open={!!dialogApproval && !!actionType} onOpenChange={() => setDialogApproval(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {actionType === 'approve' && <CheckCircle className="h-5 w-5 text-emerald-500" />}
              {actionType === 'reject' && <XCircle className="h-5 w-5 text-destructive" />}
              {actionType === 'override' && <ShieldCheck className="h-5 w-5 text-primary" />}
              {actionType === 'approve'
                ? 'Approve Consolidation'
                : actionType === 'reject'
                ? 'Reject Consolidation'
                : 'Admin Override'}
            </DialogTitle>
            <DialogDescription>
              {dialogApproval && (
                <>
                  <span className="font-mono">{dialogApproval.id}</span> • {dialogApproval.name} •{' '}
                  <span className="font-mono font-medium">${dialogApproval.totalValue.toLocaleString()}</span>
                </>
              )}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Comment (required for audit trail)</label>
              <Textarea
                placeholder={
                  actionType === 'approve'
                    ? 'Add approval notes...'
                    : actionType === 'reject'
                    ? 'Provide rejection reason...'
                    : 'Explain override justification...'
                }
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="min-h-[100px]"
              />
            </div>

            {actionType === 'override' && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20">
                <Shield className="h-4 w-4 text-primary mt-0.5" />
                <p className="text-sm">
                  Admin override will bypass standard approval thresholds. This action is logged and audited.
                </p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogApproval(null)}>
              Cancel
            </Button>
            <Button
              variant={actionType === 'reject' ? 'destructive' : 'default'}
              onClick={confirmAction}
              disabled={!comment.trim()}
            >
              {actionType === 'approve' && 'Confirm Approval'}
              {actionType === 'reject' && 'Confirm Rejection'}
              {actionType === 'override' && 'Apply Override'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
