import { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  ClipboardList,
  User,
  Calendar,
  Layers,
  FileText,
  CheckCircle,
  XCircle,
  MessageSquare,
  GitMerge,
  AlertTriangle,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAuth, ROLE_LABELS } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

// Mock audit data
const MOCK_AUDIT_ENTRIES = [
  {
    id: 'AUD-001',
    timestamp: '2024-01-16 14:32:15',
    userId: 'usr-003',
    userName: 'Emily Johnson',
    userRole: 'buyer',
    action: 'consolidation_approved',
    entityType: 'consolidation',
    entityId: 'CG-003',
    details: 'Approved consolidation "Packaging Supplies" for RFQ creation',
    confidenceAtTime: 78,
  },
  {
    id: 'AUD-002',
    timestamp: '2024-01-16 13:45:22',
    userId: 'usr-003',
    userName: 'Emily Johnson',
    userRole: 'buyer',
    action: 'feedback_submitted',
    entityType: 'consolidation',
    entityId: 'CG-002',
    details: 'Submitted feedback: "Consider adding PR-2024-010 to this group based on vendor history"',
    confidenceAtTime: 87,
  },
  {
    id: 'AUD-003',
    timestamp: '2024-01-16 11:20:45',
    userId: 'usr-002',
    userName: 'Michael Torres',
    userRole: 'manager',
    action: 'consolidation_rejected',
    entityType: 'consolidation',
    entityId: 'CG-007',
    details: 'Rejected consolidation "Hazardous Materials" - Requires safety compliance review',
    confidenceAtTime: 72,
  },
  {
    id: 'AUD-004',
    timestamp: '2024-01-16 10:15:33',
    userId: 'usr-003',
    userName: 'Emily Johnson',
    userRole: 'buyer',
    action: 'pr_excluded',
    entityType: 'pr',
    entityId: 'PR-2024-015',
    details: 'Excluded PR from consolidation CG-001 - Different delivery requirements',
    confidenceAtTime: 92,
  },
  {
    id: 'AUD-005',
    timestamp: '2024-01-15 16:42:18',
    userId: 'usr-002',
    userName: 'Michael Torres',
    userRole: 'manager',
    action: 'consolidation_approved',
    entityType: 'consolidation',
    entityId: 'CG-004',
    details: 'Approved consolidation "Office Supplies" for RFQ creation',
    confidenceAtTime: 91,
  },
  {
    id: 'AUD-006',
    timestamp: '2024-01-15 14:28:55',
    userId: 'usr-003',
    userName: 'Emily Johnson',
    userRole: 'buyer',
    action: 'group_merged',
    entityType: 'consolidation',
    entityId: 'CG-001',
    details: 'Merged CG-008 into CG-001 - Similar vendor requirements',
    confidenceAtTime: 88,
  },
  {
    id: 'AUD-007',
    timestamp: '2024-01-15 11:55:12',
    userId: 'usr-001',
    userName: 'Sarah Chen',
    userRole: 'admin',
    action: 'rfq_created',
    entityType: 'rfq',
    entityId: 'RFQ-2024-012',
    details: 'Created RFQ from consolidation CG-002',
    confidenceAtTime: 87,
  },
];

const ACTION_CONFIG: Record<string, { label: string; icon: React.ElementType; class: string }> = {
  consolidation_created: { label: 'Created', icon: Layers, class: 'text-info' },
  consolidation_approved: { label: 'Approved', icon: CheckCircle, class: 'text-success' },
  consolidation_rejected: { label: 'Rejected', icon: XCircle, class: 'text-destructive' },
  pr_excluded: { label: 'PR Excluded', icon: FileText, class: 'text-warning' },
  pr_included: { label: 'PR Included', icon: FileText, class: 'text-success' },
  group_split: { label: 'Group Split', icon: GitMerge, class: 'text-info' },
  group_merged: { label: 'Group Merged', icon: GitMerge, class: 'text-primary' },
  feedback_submitted: { label: 'Feedback', icon: MessageSquare, class: 'text-primary' },
  rfq_created: { label: 'RFQ Created', icon: CheckCircle, class: 'text-success' },
};

export default function AuditTrail() {
  const { canViewAudit } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState<string>('all');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  if (!canViewAudit) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <AlertTriangle className="h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Access Restricted</h2>
        <p className="text-muted-foreground text-center max-w-md">
          You don't have permission to view the audit trail. 
          This page is only accessible to Managers and Administrators.
        </p>
      </div>
    );
  }

  const filteredEntries = MOCK_AUDIT_ENTRIES.filter((entry) => {
    const matchesSearch =
      entry.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.entityId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAction = actionFilter === 'all' || entry.action === actionFilter;
    const matchesRole = roleFilter === 'all' || entry.userRole === roleFilter;
    return matchesSearch && matchesAction && matchesRole;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Audit Trail</h1>
          <p className="text-muted-foreground">
            Complete history of all procurement decisions and actions
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Audit Log
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by user, entity ID, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={actionFilter} onValueChange={setActionFilter}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Action Type" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  <SelectItem value="all">All Actions</SelectItem>
                  <SelectItem value="consolidation_approved">Approved</SelectItem>
                  <SelectItem value="consolidation_rejected">Rejected</SelectItem>
                  <SelectItem value="pr_excluded">PR Excluded</SelectItem>
                  <SelectItem value="feedback_submitted">Feedback</SelectItem>
                  <SelectItem value="rfq_created">RFQ Created</SelectItem>
                </SelectContent>
              </Select>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-[150px]">
                  <User className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="buyer">Buyer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" />
            Audit Entries
          </CardTitle>
          <CardDescription>
            Showing {filteredEntries.length} of {MOCK_AUDIT_ENTRIES.length} entries
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Entity</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead className="text-right">AI Confidence</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEntries.map((entry) => {
                  const actionConfig = ACTION_CONFIG[entry.action] || {
                    label: entry.action,
                    icon: ClipboardList,
                    class: 'text-muted-foreground',
                  };
                  const ActionIcon = actionConfig.icon;

                  return (
                    <TableRow key={entry.id}>
                      <TableCell className="font-mono text-sm whitespace-nowrap">
                        {entry.timestamp}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                            <User className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{entry.userName}</p>
                            <p className="text-xs text-muted-foreground">
                              {ROLE_LABELS[entry.userRole as keyof typeof ROLE_LABELS]}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn('gap-1', actionConfig.class)}
                        >
                          <ActionIcon className="h-3 w-3" />
                          {actionConfig.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="font-mono text-sm">{entry.entityId}</span>
                      </TableCell>
                      <TableCell className="max-w-md">
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {entry.details}
                        </p>
                      </TableCell>
                      <TableCell className="text-right">
                        {entry.confidenceAtTime && (
                          <Badge
                            variant="secondary"
                            className={cn(
                              'font-mono',
                              entry.confidenceAtTime >= 80
                                ? 'text-success'
                                : entry.confidenceAtTime >= 60
                                ? 'text-warning'
                                : 'text-destructive'
                            )}
                          >
                            {entry.confidenceAtTime}%
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
