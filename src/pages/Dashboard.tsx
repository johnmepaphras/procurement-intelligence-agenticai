import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp,
  TrendingDown,
  FileText,
  Layers,
  CheckCircle,
  DollarSign,
  Clock,
  AlertTriangle,
  Brain,
  ArrowRight,
  BarChart3,
  PieChart,
  Activity,
  Download,
  Sparkles,
  Zap,
  Eye,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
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
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPie,
  Pie,
  Cell,
} from 'recharts';

// ============ Mock Data ============

const MOCK_KPIS = {
  totalPRs: 1247,
  prsChange: 8.2,
  pendingConsolidation: 156,
  pendingChange: -12.4,
  awaitingReview: 23,
  reviewChange: 5.1,
  approvedRFQs: 89,
  rfqChange: 15.3,
  estimatedSavings: 2450000,
  savingsChange: 22.7,
};

const MOCK_PR_VOLUME = [
  { month: 'Jul', PRs: 145, consolidated: 98 },
  { month: 'Aug', PRs: 178, consolidated: 134 },
  { month: 'Sep', PRs: 156, consolidated: 112 },
  { month: 'Oct', PRs: 201, consolidated: 167 },
  { month: 'Nov', PRs: 189, consolidated: 145 },
  { month: 'Dec', PRs: 234, consolidated: 198 },
  { month: 'Jan', PRs: 156, consolidated: 134 },
];

const MOCK_ACCEPTANCE_RATE = [
  { week: 'W1', accepted: 78, modified: 15, rejected: 7 },
  { week: 'W2', accepted: 82, modified: 12, rejected: 6 },
  { week: 'W3', accepted: 85, modified: 10, rejected: 5 },
  { week: 'W4', accepted: 88, modified: 8, rejected: 4 },
];

const MOCK_SAVINGS_TREND = [
  { month: 'Jul', savings: 180000, target: 200000 },
  { month: 'Aug', savings: 245000, target: 220000 },
  { month: 'Sep', savings: 198000, target: 240000 },
  { month: 'Oct', savings: 312000, target: 260000 },
  { month: 'Nov', savings: 287000, target: 280000 },
  { month: 'Dec', savings: 425000, target: 300000 },
  { month: 'Jan', savings: 356000, target: 320000 },
];

const MOCK_CONSOLIDATION_STATUS = [
  { name: 'Approved', value: 89, color: 'hsl(var(--success))' },
  { name: 'Pending Review', value: 23, color: 'hsl(var(--warning))' },
  { name: 'In Progress', value: 34, color: 'hsl(var(--info))' },
  { name: 'Rejected', value: 8, color: 'hsl(var(--destructive))' },
];

const MOCK_RECENT_CONSOLIDATIONS = [
  { id: 'CG-2024-001', name: 'Electrical Components Q1', confidence: 94, prCount: 12, value: 156000, status: 'pending' },
  { id: 'CG-2024-002', name: 'Raw Materials Batch', confidence: 87, prCount: 8, value: 234000, status: 'pending' },
  { id: 'CG-2024-003', name: 'Packaging Supplies', confidence: 91, prCount: 5, value: 45000, status: 'approved' },
  { id: 'CG-2024-004', name: 'Industrial Equipment', confidence: 72, prCount: 4, value: 189000, status: 'pending' },
];

const MOCK_PENDING_ACTIONS = [
  { id: '1', type: 'approval', title: 'High-value RFQ approval', description: 'CG-2024-002 ($234K) requires manager sign-off', priority: 'high' },
  { id: '2', type: 'review', title: 'Low confidence alert', description: 'CG-2024-004 at 72% - manual review recommended', priority: 'medium' },
  { id: '3', type: 'feedback', title: 'AI learning opportunity', description: 'Recent pattern detected - feedback requested', priority: 'low' },
];

const MOCK_RECENT_ACTIVITY = [
  { id: '1', eventType: 'Auto-Consolidation', description: 'Grouped 14 PRs for "Office Monitors"', user: 'System (AI)', time: '12 min ago', status: 'Review' },
  { id: '2', eventType: 'Manager Approval', description: 'Approved CG-2024-007 for RFQ creation', user: 'Michael Torres', time: '28 min ago', status: 'Completed' },
  { id: '3', eventType: 'Feedback Submitted', description: 'Buyer modified consolidation grouping', user: 'Emily Johnson', time: '1 hour ago', status: 'Applied' },
  { id: '4', eventType: 'High Value Alert', description: 'CG-2024-012 exceeds $250K threshold', user: 'System (AI)', time: '2 hours ago', status: 'Pending' },
];

// ============ Components ============

function KPICard({
  title,
  value,
  change,
  icon: Icon,
  format = 'number',
  subtitle,
}: {
  title: string;
  value: number;
  change: number;
  icon: React.ElementType;
  format?: 'number' | 'currency' | 'percent';
  subtitle?: string;
}) {
  const isPositive = change >= 0;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  const formatValue = (val: number) => {
    switch (format) {
      case 'currency':
        if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
        return `$${(val / 1000).toFixed(0)}K`;
      case 'percent':
        return `${val}%`;
      default:
        return val.toLocaleString();
    }
  };

  return (
    <Card className="relative overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold tracking-tight">{formatValue(value)}</p>
            {subtitle && (
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            )}
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1.5">
          <div
            className={cn(
              'flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-medium',
              isPositive ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
            )}
          >
            <TrendIcon className="h-3 w-3" />
            {Math.abs(change).toFixed(1)}%
          </div>
          <span className="text-xs text-muted-foreground">vs last period</span>
        </div>
      </CardContent>
    </Card>
  );
}

function ConfidenceBadge({ score }: { score: number }) {
  const level = score >= 80 
    ? { class: 'bg-success/10 text-success border-success/20' }
    : score >= 60 
    ? { class: 'bg-warning/10 text-warning border-warning/20' }
    : { class: 'bg-destructive/10 text-destructive border-destructive/20' };

  return (
    <Badge variant="outline" className={cn('font-mono text-xs', level.class)}>
      {score}%
    </Badge>
  );
}

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; class: string }> = {
    pending: { label: 'Pending', class: 'bg-warning/10 text-warning' },
    approved: { label: 'Approved', class: 'bg-success/10 text-success' },
    rejected: { label: 'Rejected', class: 'bg-destructive/10 text-destructive' },
  };
  const c = config[status] || config.pending;
  return <Badge variant="secondary" className={c.class}>{c.label}</Badge>;
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border bg-background p-3 shadow-lg">
      <p className="mb-1 text-sm font-medium">{label}</p>
      {payload.map((entry: any, index: number) => (
        <p key={index} className="text-xs" style={{ color: entry.color }}>
          {entry.name}: {typeof entry.value === 'number' && entry.value > 999 
            ? `$${(entry.value / 1000).toFixed(0)}K` 
            : entry.value}
        </p>
      ))}
    </div>
  );
}

// ============ Dashboard ============

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, canApprove, hasPermission } = useAuth();
  const isViewer = user?.role === 'viewer';
  const [dateRange, setDateRange] = useState('30d');
  const [department, setDepartment] = useState('all');
  const [criticality, setCriticality] = useState('high');

  const handleExport = () => {
    toast.success('Export initiated', { description: 'Report will be downloaded shortly' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground">Real-time insights and AI decision support.</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1.5 border-success/30 bg-success/5 text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            System Operational
          </Badge>
          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3">
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-[140px] bg-primary text-primary-foreground">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 Days</SelectItem>
            <SelectItem value="30d">Last 30 Days</SelectItem>
            <SelectItem value="90d">Last 90 Days</SelectItem>
            <SelectItem value="1y">Last Year</SelectItem>
          </SelectContent>
        </Select>
        <Select value={department} onValueChange={setDepartment}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="All Departments" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="engineering">Engineering</SelectItem>
            <SelectItem value="it">IT Operations</SelectItem>
            <SelectItem value="manufacturing">Manufacturing</SelectItem>
            <SelectItem value="facilities">Facilities</SelectItem>
          </SelectContent>
        </Select>
        <Select value={criticality} onValueChange={setCriticality}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Criticality" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="high">Criticality: High</SelectItem>
            <SelectItem value="medium">Criticality: Medium</SelectItem>
            <SelectItem value="low">Criticality: Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <KPICard
          title="Total PRs Ingested"
          value={MOCK_KPIS.totalPRs}
          change={MOCK_KPIS.prsChange}
          icon={FileText}
          subtitle="This quarter"
        />
        <KPICard
          title="Pending Consolidation"
          value={MOCK_KPIS.pendingConsolidation}
          change={MOCK_KPIS.pendingChange}
          icon={Layers}
          subtitle="Awaiting AI grouping"
        />
        <KPICard
          title="Awaiting Review"
          value={MOCK_KPIS.awaitingReview}
          change={MOCK_KPIS.reviewChange}
          icon={Clock}
          subtitle="Buyer action needed"
        />
        <KPICard
          title="Approved RFQs"
          value={MOCK_KPIS.approvedRFQs}
          change={MOCK_KPIS.rfqChange}
          icon={CheckCircle}
          subtitle="Ready for sourcing"
        />
        <KPICard
          title="Estimated Savings"
          value={MOCK_KPIS.estimatedSavings}
          change={MOCK_KPIS.savingsChange}
          icon={DollarSign}
          format="currency"
          subtitle="From consolidation"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* PR Volume Over Time */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                  PR Volume Over Time
                </CardTitle>
                <CardDescription>Monthly ingestion vs consolidation</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_PR_VOLUME} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} width={40} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="PRs" name="Ingested" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="consolidated" name="Consolidated" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex items-center justify-center gap-6 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-primary" /> Ingested PRs
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-success" /> Consolidated
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Savings Trend */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Activity className="h-4 w-4 text-muted-foreground" />
                  Savings Trend
                </CardTitle>
                <CardDescription>Actual vs target savings</CardDescription>
              </div>
              <Badge variant="secondary" className="bg-success/10 text-success">
                +22.7% YoY
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_SAVINGS_TREND}>
                  <defs>
                    <linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--success))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                  <YAxis 
                    tick={{ fontSize: 12 }} 
                    tickLine={false} 
                    axisLine={false} 
                    width={50}
                    tickFormatter={(v) => `$${v/1000}K`}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="savings" 
                    name="Actual" 
                    stroke="hsl(var(--success))" 
                    fill="url(#savingsGradient)" 
                    strokeWidth={2}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="target" 
                    name="Target" 
                    stroke="hsl(var(--muted-foreground))" 
                    strokeDasharray="5 5"
                    strokeWidth={1.5}
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex items-center justify-center gap-6 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-success" /> Actual Savings
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-0.5 w-4 border-t-2 border-dashed border-muted-foreground" /> Target
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Middle Section - Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* PR Volume & Consolidation */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  PR Volume & Consolidation
                </CardTitle>
                <CardDescription>Incoming requisitions vs. consolidated groups over time</CardDescription>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-muted-foreground/40" /> Incoming
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-primary" /> Consolidated
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_PR_VOLUME} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} width={40} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="PRs" name="Incoming" fill="hsl(var(--muted-foreground) / 0.4)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="consolidated" name="Consolidated" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* AI Acceptance Rate - Donut */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">AI Acceptance Rate</CardTitle>
            <CardDescription>Consolidations accepted by buyers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <div className="relative h-[180px] w-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPie>
                    <Pie
                      data={[
                        { name: 'Accepted', value: 88, fill: 'hsl(var(--primary))' },
                        { name: 'Modified', value: 12, fill: 'hsl(var(--muted))' },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      paddingAngle={2}
                      dataKey="value"
                    >
                    </Pie>
                  </RechartsPie>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold">88%</span>
                  <span className="text-xs text-muted-foreground">High Confidence</span>
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Accepted without changes
                </span>
                <span className="font-mono font-medium">1,204</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-muted" />
                  Modified by Human
                </span>
                <span className="font-mono font-medium">164</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Cumulative Savings Trend */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Cumulative Savings Trend</CardTitle>
              <Button variant="link" size="sm" className="text-primary h-auto p-0">
                View Report
              </Button>
            </div>
            <CardDescription>Estimated savings from consolidation volume discounts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_SAVINGS_TREND}>
                  <defs>
                    <linearGradient id="savingsGradient2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--success))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="savings" 
                    stroke="hsl(var(--success))" 
                    fill="url(#savingsGradient2)" 
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent System Activity */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Recent System Activity</CardTitle>
            <Button variant="link" size="sm" className="text-primary h-auto p-0" onClick={() => navigate('/audit')}>
              View Audit Log <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">EVENT TYPE</TableHead>
                  <TableHead className="text-xs">DESCRIPTION</TableHead>
                  <TableHead className="text-xs">USER/SYSTEM</TableHead>
                  <TableHead className="text-xs">TIME</TableHead>
                  <TableHead className="text-xs">STATUS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_RECENT_ACTIVITY.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        <span className="text-sm">{activity.eventType}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">
                      {activity.description}
                    </TableCell>
                    <TableCell className="text-sm">{activity.user}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{activity.time}</TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          'text-xs',
                          activity.status === 'Review' && 'bg-primary/10 text-primary',
                          activity.status === 'Completed' && 'bg-success/10 text-success',
                          activity.status === 'Applied' && 'bg-emerald-500/10 text-emerald-600',
                          activity.status === 'Pending' && 'bg-amber-500/10 text-amber-600'
                        )}
                      >
                        {activity.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Pending Actions (Manager/Admin only) */}
      {canApprove && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertTriangle className="h-4 w-4 text-warning" />
              Action Items
            </CardTitle>
            <CardDescription>Requires your attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-3">
              {MOCK_PENDING_ACTIONS.map((action) => {
                const priorityConfig = {
                  high: { icon: AlertTriangle, class: 'text-destructive bg-destructive/10 border-destructive/20' },
                  medium: { icon: Clock, class: 'text-warning bg-warning/10 border-warning/20' },
                  low: { icon: Brain, class: 'text-info bg-info/10 border-info/20' },
                };
                const config = priorityConfig[action.priority as keyof typeof priorityConfig];
                const PriorityIcon = config.icon;

                return (
                  <div key={action.id} className={cn('rounded-lg border p-4', config.class)}>
                    <div className="flex items-start gap-3">
                      <PriorityIcon className="mt-0.5 h-4 w-4 shrink-0" />
                      <div className="space-y-1">
                        <p className="text-sm font-medium">{action.title}</p>
                        <p className="text-xs opacity-80">{action.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* AI Confidence Overview */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Brain className="h-4 w-4 text-primary" />
            AI Confidence Distribution
          </CardTitle>
          <CardDescription>Current confidence scores across pending consolidations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { range: '80-100%', label: 'High Confidence', count: 15, total: 23, color: 'success' },
              { range: '60-79%', label: 'Medium Confidence', count: 6, total: 23, color: 'warning' },
              { range: '<60%', label: 'Low Confidence', count: 2, total: 23, color: 'destructive' },
            ].map((item) => (
              <div key={item.range} className="space-y-2 rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <span className={cn('h-2.5 w-2.5 rounded-full', `bg-${item.color}`)} />
                  <span className="text-xs text-muted-foreground">{item.range}</span>
                </div>
                <p className="text-2xl font-bold">{item.count}</p>
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <Progress value={(item.count / item.total) * 100} className="h-1.5" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}