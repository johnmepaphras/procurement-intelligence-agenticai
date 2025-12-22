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
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

// Mock KPI data
const MOCK_KPIS = {
  totalPRs: 156,
  prsChange: 12,
  pendingConsolidations: 8,
  consolidationsChange: -2,
  approvalsPending: 3,
  approvalsChange: 1,
  estimatedSavings: 245000,
  savingsChange: 18,
};

const MOCK_RECENT_CONSOLIDATIONS = [
  {
    id: 'CG-001',
    name: 'Electrical Components Batch',
    confidence: 92,
    prCount: 5,
    value: 45000,
    status: 'pending',
  },
  {
    id: 'CG-002',
    name: 'Raw Materials Q1',
    confidence: 87,
    prCount: 8,
    value: 128000,
    status: 'pending',
  },
  {
    id: 'CG-003',
    name: 'Packaging Supplies',
    confidence: 78,
    prCount: 3,
    value: 22000,
    status: 'approved',
  },
  {
    id: 'CG-004',
    name: 'Industrial Equipment',
    confidence: 65,
    prCount: 4,
    value: 89000,
    status: 'pending',
  },
];

const MOCK_PENDING_ACTIONS = [
  {
    id: '1',
    type: 'approval',
    title: 'High-value RFQ requires approval',
    description: 'Consolidation CG-002 ($128,000) awaiting manager approval',
    priority: 'high',
  },
  {
    id: '2',
    type: 'review',
    title: 'Low confidence consolidation',
    description: 'CG-004 has 65% confidence - manual review recommended',
    priority: 'medium',
  },
  {
    id: '3',
    type: 'feedback',
    title: 'AI learning opportunity',
    description: 'Recent override pattern detected - provide feedback',
    priority: 'low',
  },
];

function KPICard({
  title,
  value,
  change,
  icon: Icon,
  format = 'number',
}: {
  title: string;
  value: number;
  change: number;
  icon: React.ElementType;
  format?: 'number' | 'currency' | 'percent';
}) {
  const isPositive = change >= 0;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  const formatValue = (val: number) => {
    switch (format) {
      case 'currency':
        return `$${(val / 1000).toFixed(0)}K`;
      case 'percent':
        return `${val}%`;
      default:
        return val.toString();
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <div
            className={cn(
              'flex items-center gap-1 text-sm font-medium',
              isPositive ? 'text-success' : 'text-destructive'
            )}
          >
            <TrendIcon className="h-4 w-4" />
            <span>{Math.abs(change)}%</span>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-2xl font-bold">{formatValue(value)}</p>
          <p className="text-sm text-muted-foreground">{title}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function ConfidenceBadge({ score }: { score: number }) {
  const getConfidenceLevel = (score: number) => {
    if (score >= 80) return { label: 'High', class: 'bg-success/10 text-success border-success/20' };
    if (score >= 60) return { label: 'Medium', class: 'bg-warning/10 text-warning border-warning/20' };
    return { label: 'Low', class: 'bg-destructive/10 text-destructive border-destructive/20' };
  };

  const level = getConfidenceLevel(score);

  return (
    <Badge variant="outline" className={cn('font-mono', level.class)}>
      {score}%
    </Badge>
  );
}

function StatusBadge({ status }: { status: string }) {
  const statusConfig: Record<string, { label: string; class: string }> = {
    pending: { label: 'Pending', class: 'bg-status-pending/10 text-status-pending' },
    approved: { label: 'Approved', class: 'bg-status-approved/10 text-status-approved' },
    rejected: { label: 'Rejected', class: 'bg-status-rejected/10 text-status-rejected' },
  };

  const config = statusConfig[status] || statusConfig.pending;

  return (
    <Badge variant="secondary" className={config.class}>
      {config.label}
    </Badge>
  );
}

export default function Dashboard() {
  const { user, canApprove } = useAuth();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.name}. Here's your procurement overview.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Brain className="h-3 w-3" />
            AI Active
          </Badge>
          <Button>
            <FileText className="mr-2 h-4 w-4" />
            View All PRs
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Purchase Requisitions"
          value={MOCK_KPIS.totalPRs}
          change={MOCK_KPIS.prsChange}
          icon={FileText}
        />
        <KPICard
          title="Pending Consolidations"
          value={MOCK_KPIS.pendingConsolidations}
          change={MOCK_KPIS.consolidationsChange}
          icon={Layers}
        />
        <KPICard
          title="Awaiting Approval"
          value={MOCK_KPIS.approvalsPending}
          change={MOCK_KPIS.approvalsChange}
          icon={CheckCircle}
        />
        <KPICard
          title="Estimated Savings"
          value={MOCK_KPIS.estimatedSavings}
          change={MOCK_KPIS.savingsChange}
          icon={DollarSign}
          format="currency"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Consolidations */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent AI Consolidations</CardTitle>
              <CardDescription>
                AI-generated groupings ready for your review
              </CardDescription>
            </div>
            <Button variant="outline" size="sm">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_RECENT_CONSOLIDATIONS.map((consolidation) => (
                <div
                  key={consolidation.id}
                  className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Layers className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{consolidation.name}</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {consolidation.id}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span>{consolidation.prCount} PRs</span>
                        <span>•</span>
                        <span>${consolidation.value.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <ConfidenceBadge score={consolidation.confidence} />
                    <StatusBadge status={consolidation.status} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Pending Actions
            </CardTitle>
            <CardDescription>Items requiring your attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_PENDING_ACTIONS.map((action) => {
                const priorityConfig = {
                  high: { icon: AlertTriangle, class: 'text-destructive' },
                  medium: { icon: Clock, class: 'text-warning' },
                  low: { icon: Brain, class: 'text-info' },
                };
                const config = priorityConfig[action.priority as keyof typeof priorityConfig];
                const PriorityIcon = config.icon;

                return (
                  <div
                    key={action.id}
                    className="rounded-lg border p-3 transition-colors hover:bg-muted/50"
                  >
                    <div className="flex items-start gap-3">
                      <PriorityIcon className={cn('mt-0.5 h-4 w-4', config.class)} />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium">{action.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {canApprove && (
              <Button className="mt-4 w-full" variant="outline">
                Review All Actions
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      {/* AI Confidence Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI Confidence Distribution
          </CardTitle>
          <CardDescription>
            Distribution of confidence scores across pending consolidations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-success" />
                  High Confidence (80-100%)
                </span>
                <span className="font-medium">12 consolidations</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-warning" />
                  Medium Confidence (60-79%)
                </span>
                <span className="font-medium">6 consolidations</span>
              </div>
              <Progress value={30} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-destructive" />
                  Low Confidence (&lt;60%)
                </span>
                <span className="font-medium">2 consolidations</span>
              </div>
              <Progress value={10} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
