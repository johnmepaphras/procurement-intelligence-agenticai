import {
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  DollarSign,
  Layers,
  User,
  Calendar,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

// Mock approval data
const MOCK_APPROVALS = [
  {
    id: 'CG-002',
    name: 'Raw Materials Q1',
    totalValue: 128000,
    confidenceScore: 87,
    requestedBy: 'Emily Johnson',
    requestedAt: '2024-01-14',
    reason: 'Value exceeds $100,000 threshold',
    prCount: 3,
    plants: ['PLANT-A', 'PLANT-B', 'PLANT-C'],
    priority: 'high',
  },
  {
    id: 'CG-005',
    name: 'Industrial Equipment',
    totalValue: 89000,
    confidenceScore: 65,
    requestedBy: 'Mike Chen',
    requestedAt: '2024-01-15',
    reason: 'Low AI confidence score (65%)',
    prCount: 4,
    plants: ['PLANT-A'],
    priority: 'medium',
  },
  {
    id: 'CG-006',
    name: 'Chemical Supplies',
    totalValue: 156000,
    confidenceScore: 91,
    requestedBy: 'Sarah Williams',
    requestedAt: '2024-01-16',
    reason: 'Value exceeds $100,000 threshold',
    prCount: 6,
    plants: ['PLANT-B', 'PLANT-C'],
    priority: 'high',
  },
];

const MOCK_HISTORY = [
  {
    id: 'CG-003',
    name: 'Packaging Supplies',
    totalValue: 22000,
    status: 'approved',
    actionBy: 'Michael Torres',
    actionAt: '2024-01-14',
  },
  {
    id: 'CG-004',
    name: 'Office Supplies',
    totalValue: 8500,
    status: 'approved',
    actionBy: 'Michael Torres',
    actionAt: '2024-01-13',
  },
  {
    id: 'CG-007',
    name: 'Hazardous Materials',
    totalValue: 45000,
    status: 'rejected',
    actionBy: 'Michael Torres',
    actionAt: '2024-01-12',
    rejectionReason: 'Requires safety compliance review',
  },
];

export default function Approvals() {
  const { user, canApprove } = useAuth();

  if (!canApprove) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <AlertTriangle className="h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Access Restricted</h2>
        <p className="text-muted-foreground text-center max-w-md">
          You don't have permission to view the approvals page. 
          This page is only accessible to Managers and Administrators.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Pending Approvals</h1>
          <p className="text-muted-foreground">
            Review and approve high-value consolidations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-status-pending">
            <Clock className="mr-1 h-3 w-3" />
            {MOCK_APPROVALS.length} Pending
          </Badge>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-status-pending/10">
                <Clock className="h-5 w-5 text-status-pending" />
              </div>
              <div>
                <p className="text-2xl font-bold">{MOCK_APPROVALS.length}</p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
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
                <p className="text-2xl font-bold">
                  {MOCK_APPROVALS.filter((a) => a.priority === 'high').length}
                </p>
                <p className="text-sm text-muted-foreground">High Priority</p>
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
                <p className="text-2xl font-bold">
                  ${(MOCK_APPROVALS.reduce((sum, a) => sum + a.totalValue, 0) / 1000).toFixed(0)}K
                </p>
                <p className="text-sm text-muted-foreground">Total Value</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Approvals */}
      <Card>
        <CardHeader>
          <CardTitle>Awaiting Your Approval</CardTitle>
          <CardDescription>
            These consolidations require manager approval before RFQ creation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {MOCK_APPROVALS.map((approval) => (
            <div
              key={approval.id}
              className={cn(
                'rounded-lg border p-4 space-y-4',
                approval.priority === 'high' && 'border-destructive/50 bg-destructive/5'
              )}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Layers className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{approval.name}</span>
                      <span className="font-mono text-sm text-muted-foreground">
                        {approval.id}
                      </span>
                      {approval.priority === 'high' && (
                        <Badge variant="destructive" className="text-xs">
                          High Priority
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                      <span>{approval.prCount} PRs</span>
                      <span className="font-mono font-medium text-foreground">
                        ${approval.totalValue.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {approval.requestedBy}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge
                    variant="outline"
                    className={cn(
                      'font-mono',
                      approval.confidenceScore >= 80
                        ? 'text-success'
                        : approval.confidenceScore >= 60
                        ? 'text-warning'
                        : 'text-destructive'
                    )}
                  >
                    {approval.confidenceScore}% confidence
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <AlertTriangle className="h-4 w-4 text-warning" />
                <span className="text-muted-foreground">Reason:</span>
                <span>{approval.reason}</span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    Requested: {approval.requestedAt}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10">
                    <XCircle className="mr-2 h-4 w-4" />
                    Reject
                  </Button>
                  <Button size="sm">
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Approve
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Approval History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Decisions</CardTitle>
          <CardDescription>Your recent approval actions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MOCK_HISTORY.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="flex items-center gap-3">
                  {item.status === 'approved' ? (
                    <CheckCircle className="h-5 w-5 text-success" />
                  ) : (
                    <XCircle className="h-5 w-5 text-destructive" />
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{item.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {item.id}
                      </span>
                    </div>
                    {item.rejectionReason && (
                      <p className="text-sm text-muted-foreground">
                        {item.rejectionReason}
                      </p>
                    )}
                  </div>
                </div>
                <div className="text-right text-sm">
                  <p className="font-mono">${item.totalValue.toLocaleString()}</p>
                  <p className="text-muted-foreground">{item.actionAt}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
