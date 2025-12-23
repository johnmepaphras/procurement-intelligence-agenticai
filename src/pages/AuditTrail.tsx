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
  ShieldCheck,
  Clock,
  ArrowUpDown,
  FileSpreadsheet,
  Shield,
  Zap,
  Eye,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { useAuth, ROLE_LABELS } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { format, subDays, isWithinInterval, startOfDay, endOfDay } from 'date-fns';

// Extended mock audit data with more fields
const MOCK_AUDIT_ENTRIES = [
  {
    id: 'AUD-2024-001',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    userId: 'usr-002',
    userName: 'Michael Torres',
    userRole: 'manager',
    action: 'consolidation_approved',
    entityType: 'consolidation',
    entityId: 'CG-2024-007',
    affectedPRs: ['PR-001', 'PR-002', 'PR-003'],
    affectedRFQs: ['RFQ-2024-015'],
    details: 'Approved consolidation "Industrial Valves Batch" for RFQ creation',
    aiScoreAtDecision: 92,
    isManualOverride: false,
    value: 156000,
    ipAddress: '192.168.1.45',
  },
  {
    id: 'AUD-2024-002',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    userId: 'usr-001',
    userName: 'Sarah Chen',
    userRole: 'admin',
    action: 'consolidation_rejected',
    entityType: 'consolidation',
    entityId: 'CG-2024-006',
    affectedPRs: ['PR-008', 'PR-009'],
    affectedRFQs: [],
    details: 'Rejected consolidation - Requires additional compliance documentation',
    aiScoreAtDecision: 78,
    isManualOverride: true,
    value: 89000,
    ipAddress: '192.168.1.12',
  },
  {
    id: 'AUD-2024-003',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    userId: 'usr-003',
    userName: 'Emily Johnson',
    userRole: 'buyer',
    action: 'consolidation_approved',
    entityType: 'consolidation',
    entityId: 'CG-2024-005',
    affectedPRs: ['PR-010', 'PR-011', 'PR-012', 'PR-013'],
    affectedRFQs: ['RFQ-2024-014'],
    details: 'Approved consolidation "Raw Materials Q1" - Standard procurement',
    aiScoreAtDecision: 87,
    isManualOverride: false,
    value: 72000,
    ipAddress: '192.168.1.78',
  },
  {
    id: 'AUD-2024-004',
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000),
    userId: 'usr-001',
    userName: 'Sarah Chen',
    userRole: 'admin',
    action: 'admin_override',
    entityType: 'consolidation',
    entityId: 'CG-2024-004',
    affectedPRs: ['PR-014', 'PR-015', 'PR-016', 'PR-017', 'PR-018'],
    affectedRFQs: ['RFQ-2024-013'],
    details: 'Emergency procurement override - CEO approval obtained for expedited processing',
    aiScoreAtDecision: 65,
    isManualOverride: true,
    value: 315000,
    ipAddress: '192.168.1.12',
  },
  {
    id: 'AUD-2024-005',
    timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000),
    userId: 'system',
    userName: 'System',
    userRole: 'system',
    action: 'auto_approved',
    entityType: 'consolidation',
    entityId: 'CG-2024-003',
    affectedPRs: ['PR-019', 'PR-020'],
    affectedRFQs: ['RFQ-2024-012'],
    details: 'Auto-approved - Value under $50K threshold with high AI confidence',
    aiScoreAtDecision: 96,
    isManualOverride: false,
    value: 28000,
    ipAddress: 'N/A',
  },
  {
    id: 'AUD-2024-006',
    timestamp: new Date(Date.now() - 96 * 60 * 60 * 1000),
    userId: 'usr-003',
    userName: 'Emily Johnson',
    userRole: 'buyer',
    action: 'feedback_submitted',
    entityType: 'consolidation',
    entityId: 'CG-2024-002',
    affectedPRs: ['PR-021', 'PR-022', 'PR-023'],
    affectedRFQs: [],
    details: 'Feedback: "Only consolidate identical valve types - don\'t mix ball valves with gate valves"',
    aiScoreAtDecision: 84,
    isManualOverride: false,
    value: 0,
    ipAddress: '192.168.1.78',
  },
  {
    id: 'AUD-2024-007',
    timestamp: new Date(Date.now() - 120 * 60 * 60 * 1000),
    userId: 'usr-002',
    userName: 'Michael Torres',
    userRole: 'manager',
    action: 'pr_excluded',
    entityType: 'pr',
    entityId: 'PR-024',
    affectedPRs: ['PR-024'],
    affectedRFQs: [],
    details: 'Excluded PR from consolidation CG-2024-001 - Different delivery requirements',
    aiScoreAtDecision: 72,
    isManualOverride: true,
    value: 15000,
    ipAddress: '192.168.1.45',
  },
  {
    id: 'AUD-2024-008',
    timestamp: new Date(Date.now() - 144 * 60 * 60 * 1000),
    userId: 'usr-003',
    userName: 'Emily Johnson',
    userRole: 'buyer',
    action: 'group_merged',
    entityType: 'consolidation',
    entityId: 'CG-2024-001',
    affectedPRs: ['PR-025', 'PR-026', 'PR-027', 'PR-028'],
    affectedRFQs: [],
    details: 'Merged CG-2024-008 into CG-2024-001 - Similar vendor requirements identified',
    aiScoreAtDecision: 88,
    isManualOverride: false,
    value: 0,
    ipAddress: '192.168.1.78',
  },
  {
    id: 'AUD-2024-009',
    timestamp: new Date(Date.now() - 168 * 60 * 60 * 1000),
    userId: 'usr-001',
    userName: 'Sarah Chen',
    userRole: 'admin',
    action: 'rfq_created',
    entityType: 'rfq',
    entityId: 'RFQ-2024-011',
    affectedPRs: ['PR-029', 'PR-030', 'PR-031'],
    affectedRFQs: ['RFQ-2024-011'],
    details: 'Created RFQ from approved consolidation CG-2024-009',
    aiScoreAtDecision: 91,
    isManualOverride: false,
    value: 245000,
    ipAddress: '192.168.1.12',
  },
  {
    id: 'AUD-2024-010',
    timestamp: new Date(Date.now() - 192 * 60 * 60 * 1000),
    userId: 'usr-002',
    userName: 'Michael Torres',
    userRole: 'manager',
    action: 'consolidation_rejected',
    entityType: 'consolidation',
    entityId: 'CG-2024-010',
    affectedPRs: ['PR-032', 'PR-033'],
    affectedRFQs: [],
    details: 'Rejected - Vendor not approved for hazardous materials handling',
    aiScoreAtDecision: 58,
    isManualOverride: true,
    value: 67000,
    ipAddress: '192.168.1.45',
  },
];

const ACTION_CONFIG: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  consolidation_approved: { label: 'Approved', icon: CheckCircle, color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
  consolidation_rejected: { label: 'Rejected', icon: XCircle, color: 'bg-destructive/10 text-destructive border-destructive/20' },
  auto_approved: { label: 'Auto-Approved', icon: Zap, color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' },
  admin_override: { label: 'Admin Override', icon: ShieldCheck, color: 'bg-primary/10 text-primary border-primary/20' },
  pr_excluded: { label: 'PR Excluded', icon: FileText, color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' },
  pr_included: { label: 'PR Included', icon: FileText, color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
  group_merged: { label: 'Groups Merged', icon: GitMerge, color: 'bg-primary/10 text-primary border-primary/20' },
  group_split: { label: 'Group Split', icon: GitMerge, color: 'bg-secondary text-secondary-foreground' },
  feedback_submitted: { label: 'Feedback', icon: MessageSquare, color: 'bg-primary/10 text-primary border-primary/20' },
  rfq_created: { label: 'RFQ Created', icon: Layers, color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
};

const ROLE_CONFIG: Record<string, { label: string; color: string }> = {
  admin: { label: 'Administrator', color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20' },
  manager: { label: 'Manager', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' },
  buyer: { label: 'Buyer', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
  viewer: { label: 'Viewer', color: 'bg-muted text-muted-foreground' },
  system: { label: 'System', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' },
};

type AuditEntry = (typeof MOCK_AUDIT_ENTRIES)[0];
type DateRange = { from: Date | undefined; to: Date | undefined };

export default function AuditTrail() {
  const { canViewAudit } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState<string>('all');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<DateRange>({ from: undefined, to: undefined });
  const [sortField, setSortField] = useState<'timestamp' | 'value'>('timestamp');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  if (!canViewAudit) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <AlertTriangle className="h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Access Restricted</h2>
        <p className="text-muted-foreground text-center max-w-md">
          You do not have permission to view the audit trail. This page is only accessible to Managers and Administrators.
        </p>
      </div>
    );
  }

  const filteredEntries = MOCK_AUDIT_ENTRIES.filter((entry) => {
    const matchesSearch =
      entry.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.entityId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.affectedPRs.some((pr) => pr.toLowerCase().includes(searchQuery.toLowerCase())) ||
      entry.affectedRFQs.some((rfq) => rfq.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesAction = actionFilter === 'all' || entry.action === actionFilter;
    const matchesRole = roleFilter === 'all' || entry.userRole === roleFilter;
    const matchesDate =
      !dateRange.from ||
      !dateRange.to ||
      isWithinInterval(entry.timestamp, {
        start: startOfDay(dateRange.from),
        end: endOfDay(dateRange.to),
      });
    return matchesSearch && matchesAction && matchesRole && matchesDate;
  }).sort((a, b) => {
    const multiplier = sortDirection === 'asc' ? 1 : -1;
    if (sortField === 'timestamp') {
      return multiplier * (a.timestamp.getTime() - b.timestamp.getTime());
    }
    return multiplier * (a.value - b.value);
  });

  const handleExport = (format: 'csv' | 'json' | 'pdf') => {
    toast.success(`Export initiated`, {
      description: `Audit log will be downloaded as ${format.toUpperCase()} file`,
    });
  };

  const handleSort = (field: 'timestamp' | 'value') => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setActionFilter('all');
    setRoleFilter('all');
    setDateRange({ from: undefined, to: undefined });
  };

  const setQuickDateRange = (days: number) => {
    setDateRange({
      from: subDays(new Date(), days),
      to: new Date(),
    });
  };

  // Summary stats
  const totalActions = filteredEntries.length;
  const approvalCount = filteredEntries.filter((e) => e.action === 'consolidation_approved' || e.action === 'auto_approved').length;
  const rejectionCount = filteredEntries.filter((e) => e.action === 'consolidation_rejected').length;
  const overrideCount = filteredEntries.filter((e) => e.isManualOverride).length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Audit & Compliance Log</h1>
          <p className="text-muted-foreground">System-wide immutable history of procurement decisions, human interventions, and AI interactions.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <AlertTriangle className="mr-2 h-4 w-4" />
            Help Guide
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search Request ID, User, or Keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground">FILTER BY:</span>
              
              {/* Date Filter */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="h-9">
                    <Calendar className="mr-2 h-4 w-4" />
                    {dateRange.from ? format(dateRange.from, 'MMM d') + ' - ' + (dateRange.to ? format(dateRange.to, 'MMM d') : '') : 'Date: Last 24 Hours'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-popover" align="start">
                  <div className="p-3 border-b space-y-2">
                    <p className="text-sm font-medium">Quick select</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => setQuickDateRange(1)}>24h</Button>
                      <Button variant="outline" size="sm" onClick={() => setQuickDateRange(7)}>7d</Button>
                      <Button variant="outline" size="sm" onClick={() => setQuickDateRange(30)}>30d</Button>
                    </div>
                  </div>
                  <CalendarComponent
                    mode="range"
                    selected={{ from: dateRange.from, to: dateRange.to }}
                    onSelect={(range) => setDateRange({ from: range?.from, to: range?.to })}
                  />
                </PopoverContent>
              </Popover>

              {/* Role Filter */}
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-[130px] h-9">
                  <SelectValue placeholder="Role: All Roles" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="buyer">Buyer</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>

              {/* Action Filter */}
              <Select value={actionFilter} onValueChange={setActionFilter}>
                <SelectTrigger className="w-[140px] h-9">
                  <SelectValue placeholder="Action: All Types" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="consolidation_approved">Approved</SelectItem>
                  <SelectItem value="consolidation_rejected">Rejected</SelectItem>
                  <SelectItem value="auto_approved">Auto-Approved</SelectItem>
                  <SelectItem value="admin_override">Admin Override</SelectItem>
                </SelectContent>
              </Select>

              {/* Override Filter */}
              <Button 
                variant={overrideCount > 0 ? 'default' : 'outline'} 
                size="sm" 
                className="h-9 gap-1.5"
              >
                Override: Any
                <AlertTriangle className="h-3.5 w-3.5" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm" className="h-9">
                    <Download className="mr-2 h-4 w-4" />
                    Export Log
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-popover">
                  <DropdownMenuItem onClick={() => handleExport('csv')}>
                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                    Export as CSV
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleExport('json')}>
                    <FileText className="mr-2 h-4 w-4" />
                    Export as JSON
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleExport('pdf')}>
                    <ClipboardList className="mr-2 h-4 w-4" />
                    Export as PDF
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {(searchQuery || actionFilter !== 'all' || roleFilter !== 'all' || dateRange.from) && (
            <div className="mt-3 pt-3 border-t">
              <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
                <XCircle className="mr-1.5 h-3.5 w-3.5" />
                Reset
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <ClipboardList className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalActions}</p>
                <p className="text-sm text-muted-foreground">Total Actions</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{approvalCount}</p>
                <p className="text-sm text-muted-foreground">Approvals</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <XCircle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold">{rejectionCount}</p>
                <p className="text-sm text-muted-foreground">Rejections</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                <Shield className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{overrideCount}</p>
                <p className="text-sm text-muted-foreground">Manual Overrides</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by user, entity ID, PR, RFQ, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Date Range */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full lg:w-[240px] justify-start text-left font-normal">
                  <Calendar className="mr-2 h-4 w-4" />
                  {dateRange.from ? (
                    dateRange.to ? (
                      <>
                        {format(dateRange.from, 'MMM d')} - {format(dateRange.to, 'MMM d, yyyy')}
                      </>
                    ) : (
                      format(dateRange.from, 'MMM d, yyyy')
                    )
                  ) : (
                    'Select date range'
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-popover" align="start">
                <div className="p-3 border-b space-y-2">
                  <p className="text-sm font-medium">Quick select</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setQuickDateRange(7)}>
                      7 days
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setQuickDateRange(30)}>
                      30 days
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setQuickDateRange(90)}>
                      90 days
                    </Button>
                  </div>
                </div>
                <CalendarComponent
                  initialFocus
                  mode="range"
                  defaultMonth={dateRange.from}
                  selected={dateRange}
                  onSelect={(range) => setDateRange({ from: range?.from, to: range?.to })}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>

            {/* Action Filter */}
            <Select value={actionFilter} onValueChange={setActionFilter}>
              <SelectTrigger className="w-full lg:w-[180px]">
                <SelectValue placeholder="Action Type" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="consolidation_approved">Approved</SelectItem>
                <SelectItem value="consolidation_rejected">Rejected</SelectItem>
                <SelectItem value="auto_approved">Auto-Approved</SelectItem>
                <SelectItem value="admin_override">Admin Override</SelectItem>
                <SelectItem value="pr_excluded">PR Excluded</SelectItem>
                <SelectItem value="group_merged">Groups Merged</SelectItem>
                <SelectItem value="feedback_submitted">Feedback</SelectItem>
                <SelectItem value="rfq_created">RFQ Created</SelectItem>
              </SelectContent>
            </Select>

            {/* Role Filter */}
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-full lg:w-[150px]">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="manager">Manager</SelectItem>
                <SelectItem value="buyer">Buyer</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>

            {/* Clear Filters */}
            {(searchQuery || actionFilter !== 'all' || roleFilter !== 'all' || dateRange.from) && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear filters
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Audit Table */}
      <div className="overflow-x-auto border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[140px]">
                <Button
                  variant="ghost"
                  size="sm"
                  className="-ml-3 h-8 font-semibold text-xs"
                  onClick={() => handleSort('timestamp')}
                >
                  TIMESTAMP
                  <ArrowUpDown className="ml-2 h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead className="text-xs">ACTOR / ROLE</TableHead>
              <TableHead className="text-xs">ACTION TYPE</TableHead>
              <TableHead className="text-xs">ENTITY ID</TableHead>
              <TableHead className="text-xs">AI CONFIDENCE</TableHead>
              <TableHead className="text-xs text-center">OVERRIDE</TableHead>
              <TableHead className="text-xs text-center">DETAILS</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
                {filteredEntries.map((entry) => {
                  const actionConfig = ACTION_CONFIG[entry.action] || {
                    label: entry.action,
                    icon: ClipboardList,
                    color: 'bg-muted text-muted-foreground',
                  };
                  const ActionIcon = actionConfig.icon;
                  const roleConfig = ROLE_CONFIG[entry.userRole] || ROLE_CONFIG.viewer;

                  return (
                    <TableRow key={entry.id} className="group">
                      <TableCell className="font-mono text-sm">
                        <div className="space-y-1">
                          <p>{format(entry.timestamp, 'MMM d, yyyy')}</p>
                          <p className="text-xs text-muted-foreground">{format(entry.timestamp, 'HH:mm:ss')}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn('gap-1.5', actionConfig.color)}>
                          <ActionIcon className="h-3 w-3" />
                          {actionConfig.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted shrink-0">
                            {entry.userRole === 'system' ? (
                              <Zap className="h-4 w-4 text-amber-500" />
                            ) : (
                              <User className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-sm truncate">{entry.userName}</p>
                            <Badge variant="outline" className={cn('text-xs mt-0.5', roleConfig.color)}>
                              {roleConfig.label}
                            </Badge>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {entry.affectedPRs.length > 0 && (
                            <div className="flex items-center gap-1 flex-wrap">
                              <FileText className="h-3 w-3 text-muted-foreground shrink-0" />
                              <span className="text-xs font-mono">
                                {entry.affectedPRs.length <= 2
                                  ? entry.affectedPRs.join(', ')
                                  : `${entry.affectedPRs.slice(0, 2).join(', ')} +${entry.affectedPRs.length - 2}`}
                              </span>
                            </div>
                          )}
                          {entry.affectedRFQs.length > 0 && (
                            <div className="flex items-center gap-1">
                              <Layers className="h-3 w-3 text-muted-foreground shrink-0" />
                              <span className="text-xs font-mono">{entry.affectedRFQs.join(', ')}</span>
                            </div>
                          )}
                          {entry.affectedPRs.length === 0 && entry.affectedRFQs.length === 0 && (
                            <span className="text-xs text-muted-foreground">—</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge
                          variant="secondary"
                          className={cn(
                            'font-mono',
                            entry.aiScoreAtDecision >= 80
                              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                              : entry.aiScoreAtDecision >= 60
                              ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                              : 'bg-destructive/10 text-destructive'
                          )}
                        >
                          {entry.aiScoreAtDecision}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        {entry.isManualOverride ? (
                          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                            <Shield className="h-3 w-3 mr-1" />
                            Yes
                          </Badge>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell className="max-w-[300px]">
                        <p className="text-sm text-muted-foreground line-clamp-2">{entry.details}</p>
                        {entry.value > 0 && (
                          <p className="text-xs font-mono text-muted-foreground mt-1">
                            Value: ${entry.value.toLocaleString()}
                          </p>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}

                {filteredEntries.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="h-32 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <Eye className="h-8 w-8 text-muted-foreground" />
                        <p className="text-muted-foreground">No audit entries match your filters</p>
                        <Button variant="link" size="sm" onClick={clearFilters}>
                          Clear all filters
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
            <span>Rows per page: 10 • Showing 1-{filteredEntries.length} of 2,453</span>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon" className="h-8 w-8" disabled>
                <ArrowUpDown className="h-4 w-4 rotate-90" />
              </Button>
              <Button variant="default" size="icon" className="h-8 w-8">1</Button>
              <Button variant="outline" size="icon" className="h-8 w-8">2</Button>
              <Button variant="outline" size="icon" className="h-8 w-8">3</Button>
              <span className="px-2">...</span>
              <Button variant="outline" size="icon" className="h-8 w-8">12</Button>
              <Button variant="outline" size="icon" className="h-8 w-8">
                <ArrowUpDown className="h-4 w-4 -rotate-90" />
              </Button>
            </div>
          </div>
    </div>
  );
}
