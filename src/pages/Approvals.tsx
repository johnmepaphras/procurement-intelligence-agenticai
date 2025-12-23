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
  RefreshCw,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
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
  { max: 50000, label: 'Auto-Approved', level: 'auto', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
  { max: 250000, label: 'Buyer Approval', level: 'buyer', color: 'bg-primary/10 text-primary border-primary/20' },
  { max: Infinity, label: 'Manager Approval', level: 'manager', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' },
];

const getApprovalThreshold = (value: number) => {
  return APPROVAL_THRESHOLDS.find((t) => value <= t.max) || APPROVAL_THRESHOLDS[2];
};

// Mock approval queue data
const MOCK_APPROVALS = [
  {
    id: 'CG-2024-008',
    name: 'Industrial Valves Batch',
    totalValue: 325000,
    confidenceScore: 92,
    requestedBy: 'Emily Johnson',
    requestedAt: '2024-01-18',
    reason: 'Value exceeds $250K - requires manager approval',
    prCount: 8,
    plants: ['PLANT-A', 'PLANT-B', 'PLANT-C'],
    priority: 'high',
    requiredLevel: 'manager',
    lineItems: [
      { pr: 'PR-001', item: 'Ball Valve 4"', qty: 50, plant: 'PLANT-A', value: 75000 },
      { pr: 'PR-002', item: 'Gate Valve 6"', qty: 30, plant: 'PLANT-B', value: 90000 },
      { pr: 'PR-003', item: 'Check Valve 3"', qty: 100, plant: 'PLANT-C', value: 80000 },
      { pr: 'PR-004', item: 'Ball Valve 4"', qty: 40, plant: 'PLANT-A', value: 80000 },
    ],
  },
  {
    id: 'CG-2024-009',
    name: 'Raw Materials Q1',
    totalValue: 128000,
    confidenceScore: 87,
    requestedBy: 'Mike Chen',
    requestedAt: '2024-01-17',
    reason: 'Value exceeds $50K - requires buyer approval',
    prCount: 5,
    plants: ['PLANT-A', 'PLANT-B'],
    priority: 'medium',
    requiredLevel: 'buyer',
    lineItems: [
      { pr: 'PR-005', item: 'Steel Plates', qty: 200, plant: 'PLANT-A', value: 48000 },
      { pr: 'PR-006', item: 'Aluminum Rods', qty: 150, plant: 'PLANT-B', value: 42000 },
      { pr: 'PR-007', item: 'Copper Wire', qty: 500, plant: 'PLANT-A', value: 38000 },
    ],
  },
  {
    id: 'CG-2024-010',
    name: 'Chemical Supplies',
    totalValue: 89000,
    confidenceScore: 65,
    requestedBy: 'Sarah Williams',
    requestedAt: '2024-01-16',
    reason: 'Low AI confidence (65%) - manual review required',
    prCount: 4,
    plants: ['PLANT-B'],
    priority: 'medium',
    requiredLevel: 'buyer',
    lineItems: [
      { pr: 'PR-008', item: 'Solvent A', qty: 100, plant: 'PLANT-B', value: 35000 },
      { pr: 'PR-009', item: 'Catalyst B', qty: 50, plant: 'PLANT-B', value: 54000 },
    ],
  },
  {
    id: 'CG-2024-011',
    name: 'Office Equipment',
    totalValue: 42000,
    confidenceScore: 95,
    requestedBy: 'John Davis',
    requestedAt: '2024-01-15',
    reason: 'Under $50K - eligible for auto-approval',
    prCount: 3,
    plants: ['HQ'],
    priority: 'low',
    requiredLevel: 'auto',
    lineItems: [
      { pr: 'PR-010', item: 'Monitors', qty: 20, plant: 'HQ', value: 18000 },
      { pr: 'PR-011', item: 'Desks', qty: 15, plant: 'HQ', value: 24000 },
    ],
  },
  {
    id: 'CG-2024-012',
    name: 'Heavy Machinery Parts',
    totalValue: 485000,
    confidenceScore: 88,
    requestedBy: 'Lisa Anderson',
    requestedAt: '2024-01-14',
    reason: 'High value consolidation - requires manager approval',
    prCount: 12,
    plants: ['PLANT-A', 'PLANT-B', 'PLANT-C', 'PLANT-D'],
    priority: 'high',
    requiredLevel: 'manager',
    lineItems: [
      { pr: 'PR-012', item: 'Hydraulic Pump', qty: 10, plant: 'PLANT-A', value: 150000 },
      { pr: 'PR-013', item: 'Motor Assembly', qty: 5, plant: 'PLANT-B', value: 125000 },
      { pr: 'PR-014', item: 'Gearbox Unit', qty: 8, plant: 'PLANT-C', value: 120000 },
      { pr: 'PR-015', item: 'Control Panel', qty: 15, plant: 'PLANT-D', value: 90000 },
    ],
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

export default function Approvals() {
  const { user, canApprove, hasPermission } = useAuth();
  const [selectedApproval, setSelectedApproval] = useState<ApprovalItem | null>(null);
  const [actionType, setActionType] = useState<'approve' | 'reject' | 'override' | null>(null);
  const [comment, setComment] = useState('');
  const [approvals, setApprovals] = useState(MOCK_APPROVALS);
  const [auditTrail, setAuditTrail] = useState<AuditItem[]>(MOCK_AUDIT_TRAIL);

  const isAdmin = hasPermission(['admin']);
  const isManager = hasPermission(['admin', 'manager']);
  const isBuyer = hasPermission(['admin', 'manager', 'buyer']);
  const isViewer = user?.role === 'viewer';

  const canActOnApproval = (approval: ApprovalItem) => {
    if (isAdmin) return true; // Admin can override anything
    if (approval.requiredLevel === 'auto') return isBuyer;
    if (approval.requiredLevel === 'buyer') return isBuyer;
    if (approval.requiredLevel === 'manager') return isManager;
    return false;
  };

  const handleAction = (approval: ApprovalItem, action: 'approve' | 'reject' | 'override') => {
    setSelectedApproval(approval);
    setActionType(action);
    setComment('');
  };

  const confirmAction = () => {
    if (!selectedApproval || !actionType) return;

    const newAuditEntry: AuditItem = {
      id: `aud-${Date.now()}`,
      consolidationId: selectedApproval.id,
      action: actionType === 'override' ? 'override' : actionType === 'approve' ? 'approved' : 'rejected',
      actor: user?.name || 'Unknown',
      role: user?.role === 'admin' ? 'Admin' : user?.role === 'manager' ? 'Manager' : 'Buyer',
      timestamp: new Date(),
      value: selectedApproval.totalValue,
      comment: comment || `${actionType === 'approve' ? 'Approved' : actionType === 'reject' ? 'Rejected' : 'Override applied'} by ${user?.name}`,
    };

    setAuditTrail([newAuditEntry, ...auditTrail]);
    setApprovals(approvals.filter((a) => a.id !== selectedApproval.id));

    toast.success(
      actionType === 'approve'
        ? 'Consolidation approved'
        : actionType === 'reject'
        ? 'Consolidation rejected'
        : 'Admin override applied',
      {
        description: `${selectedApproval.id} has been ${actionType === 'approve' ? 'approved and queued for RFQ' : actionType === 'reject' ? 'rejected and returned' : 'overridden by admin'}`,
      }
    );

    setSelectedApproval(null);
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

  // Viewer restriction message
  if (isViewer) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Approval Workflow</h1>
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
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Approval Workflow</h1>
          <p className="text-muted-foreground">Review and approve consolidations based on value thresholds</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20">
            <Clock className="mr-1 h-3 w-3" />
            {approvals.length} Pending
          </Badge>
          {isAdmin && (
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
              <Shield className="mr-1 h-3 w-3" />
              Admin Override
            </Badge>
          )}
        </div>
      </div>

      {/* Threshold Rules Card */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Approval Thresholds
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {APPROVAL_THRESHOLDS.map((threshold, index) => (
              <div key={index} className="flex items-center gap-2">
                <Badge variant="outline" className={threshold.color}>
                  {threshold.label}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {index === 0
                    ? `< $${(threshold.max / 1000).toFixed(0)}K`
                    : index === 1
                    ? `$${(APPROVAL_THRESHOLDS[0].max / 1000).toFixed(0)}K – $${(threshold.max / 1000).toFixed(0)}K`
                    : `> $${(APPROVAL_THRESHOLDS[1].max / 1000).toFixed(0)}K`}
                </span>
                {index < APPROVAL_THRESHOLDS.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{approvals.length}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold">{approvals.filter((a) => a.requiredLevel === 'manager').length}</p>
                <p className="text-sm text-muted-foreground">Manager Required</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">${(approvals.reduce((sum, a) => sum + a.totalValue, 0) / 1000).toFixed(0)}K</p>
                <p className="text-sm text-muted-foreground">Total Value</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                <Zap className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{approvals.filter((a) => a.requiredLevel === 'auto').length}</p>
                <p className="text-sm text-muted-foreground">Auto-Eligible</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Approval Queue */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Approval Queue</CardTitle>
            <CardDescription>Consolidations awaiting review and approval</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px] pr-4">
              <div className="space-y-4">
                {approvals.map((approval) => {
                  const threshold = getApprovalThreshold(approval.totalValue);
                  const canAct = canActOnApproval(approval);

                  return (
                    <div
                      key={approval.id}
                      className={cn(
                        'rounded-lg border p-4 space-y-4 transition-colors',
                        approval.priority === 'high' && 'border-destructive/50 bg-destructive/5',
                        approval.requiredLevel === 'manager' && 'border-amber-500/30'
                      )}
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <Layers className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-semibold">{approval.name}</span>
                              <span className="font-mono text-sm text-muted-foreground">{approval.id}</span>
                              {approval.priority === 'high' && (
                                <Badge variant="destructive" className="text-xs">
                                  High Priority
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                              <span>{approval.prCount} PRs</span>
                              <span>{approval.plants.join(', ')}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right space-y-1">
                          <Badge variant="outline" className={threshold.color}>
                            {threshold.label}
                          </Badge>
                          <p className="font-mono text-lg font-semibold">${approval.totalValue.toLocaleString()}</p>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">Requested by:</span>
                          <span>{approval.requestedBy}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">Date:</span>
                          <span>{approval.requestedAt}</span>
                        </div>
                      </div>

                      {/* Reason */}
                      <div className="flex items-start gap-2 p-2 rounded-md bg-muted/50">
                        <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                        <span className="text-sm">{approval.reason}</span>
                      </div>

                      {/* Confidence */}
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">AI Confidence:</span>
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={cn(
                              'h-full rounded-full transition-all',
                              approval.confidenceScore >= 80
                                ? 'bg-emerald-500'
                                : approval.confidenceScore >= 60
                                ? 'bg-amber-500'
                                : 'bg-destructive'
                            )}
                            style={{ width: `${approval.confidenceScore}%` }}
                          />
                        </div>
                        <span className="text-sm font-mono font-medium">{approval.confidenceScore}%</span>
                      </div>

                      {/* Actions */}
                      <Separator />
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">
                          {canAct ? (
                            <span className="text-emerald-600 dark:text-emerald-400">You can approve this consolidation</span>
                          ) : (
                            <span>Requires {approval.requiredLevel === 'manager' ? 'Manager' : 'Buyer'} approval</span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          {canAct && (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-destructive hover:bg-destructive/10"
                                onClick={() => handleAction(approval, 'reject')}
                              >
                                <XCircle className="mr-1 h-4 w-4" />
                                Reject
                              </Button>
                              <Button size="sm" onClick={() => handleAction(approval, 'approve')}>
                                <CheckCircle className="mr-1 h-4 w-4" />
                                Approve
                              </Button>
                            </>
                          )}
                          {isAdmin && !canAct && (
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={() => handleAction(approval, 'override')}
                            >
                              <ShieldCheck className="mr-1 h-4 w-4" />
                              Admin Override
                            </Button>
                          )}
                          {isAdmin && canAct && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleAction(approval, 'override')}
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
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
          </CardContent>
        </Card>

        {/* Audit Trail */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5" />
              Audit Trail
            </CardTitle>
            <CardDescription>Recent approval decisions</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px] pr-4">
              <div className="space-y-4">
                {auditTrail.map((entry) => (
                  <div key={entry.id} className="rounded-lg border p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getActionIcon(entry.action)}
                        <span className="font-mono text-sm font-medium">{entry.consolidationId}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{formatTimeAgo(entry.timestamp)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3 text-muted-foreground" />
                        <span>{entry.actor}</span>
                        <Badge variant="secondary" className="text-xs ml-1">
                          {entry.role}
                        </Badge>
                      </div>
                      <span className="font-mono text-xs">${entry.value.toLocaleString()}</span>
                    </div>
                    {entry.comment && (
                      <div className="flex items-start gap-2 text-xs text-muted-foreground bg-muted/50 rounded p-2">
                        <MessageSquare className="h-3 w-3 mt-0.5 shrink-0" />
                        <span>{entry.comment}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Action Dialog */}
      <Dialog open={!!selectedApproval && !!actionType} onOpenChange={() => setSelectedApproval(null)}>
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
              {selectedApproval && (
                <>
                  <span className="font-mono">{selectedApproval.id}</span> • {selectedApproval.name} •{' '}
                  <span className="font-mono font-medium">${selectedApproval.totalValue.toLocaleString()}</span>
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
            <Button variant="outline" onClick={() => setSelectedApproval(null)}>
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
