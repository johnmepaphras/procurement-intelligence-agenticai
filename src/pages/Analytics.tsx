import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  DollarSign,
  Layers,
  CheckCircle,
  Brain,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

// Mock analytics data
const MOCK_KPIS = {
  totalSavings: 1250000,
  savingsChange: 18,
  consolidationRate: 78,
  rateChange: 5,
  avgConfidence: 84,
  confidenceChange: 3,
  rfqsCreated: 45,
  rfqChange: 12,
};

const MOCK_MONTHLY_DATA = [
  { month: 'Jan', savings: 180000, consolidations: 12, acceptance: 75 },
  { month: 'Feb', savings: 220000, consolidations: 15, acceptance: 82 },
  { month: 'Mar', savings: 195000, consolidations: 11, acceptance: 78 },
  { month: 'Apr', savings: 240000, consolidations: 18, acceptance: 85 },
  { month: 'May', savings: 210000, consolidations: 14, acceptance: 80 },
  { month: 'Jun', savings: 205000, consolidations: 13, acceptance: 76 },
];

const MOCK_CATEGORY_BREAKDOWN = [
  { category: 'Electrical Components', value: 320000, percentage: 26 },
  { category: 'Raw Materials', value: 450000, percentage: 36 },
  { category: 'Mechanical Components', value: 280000, percentage: 22 },
  { category: 'Consumables', value: 120000, percentage: 10 },
  { category: 'Other', value: 80000, percentage: 6 },
];

const MOCK_PLANT_PERFORMANCE = [
  { plant: 'PLANT-A', prs: 45, consolidated: 38, savings: 420000 },
  { plant: 'PLANT-B', prs: 52, consolidated: 44, savings: 510000 },
  { plant: 'PLANT-C', prs: 38, consolidated: 30, savings: 320000 },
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
        return `$${(val / 1000000).toFixed(2)}M`;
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

function SimpleBarChart({ data }: { data: typeof MOCK_MONTHLY_DATA }) {
  const maxValue = Math.max(...data.map((d) => d.savings));

  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div key={item.month} className="space-y-1">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">{item.month}</span>
            <span className="font-mono text-muted-foreground">
              ${(item.savings / 1000).toFixed(0)}K
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-muted">
            <div
              className="h-2 rounded-full bg-primary transition-all"
              style={{ width: `${(item.savings / maxValue) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Analytics() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">
            Procurement performance insights and trends
          </p>
        </div>
        <Select defaultValue="6m">
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Time period" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="1m">Last Month</SelectItem>
            <SelectItem value="3m">Last 3 Months</SelectItem>
            <SelectItem value="6m">Last 6 Months</SelectItem>
            <SelectItem value="1y">Last Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Savings"
          value={MOCK_KPIS.totalSavings}
          change={MOCK_KPIS.savingsChange}
          icon={DollarSign}
          format="currency"
        />
        <KPICard
          title="Consolidation Rate"
          value={MOCK_KPIS.consolidationRate}
          change={MOCK_KPIS.rateChange}
          icon={Layers}
          format="percent"
        />
        <KPICard
          title="Avg AI Confidence"
          value={MOCK_KPIS.avgConfidence}
          change={MOCK_KPIS.confidenceChange}
          icon={Brain}
          format="percent"
        />
        <KPICard
          title="RFQs Created"
          value={MOCK_KPIS.rfqsCreated}
          change={MOCK_KPIS.rfqChange}
          icon={CheckCircle}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Savings Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Monthly Savings
            </CardTitle>
            <CardDescription>
              Estimated savings from demand consolidation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarChart data={MOCK_MONTHLY_DATA} />
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Spend by Category
            </CardTitle>
            <CardDescription>
              Distribution of consolidated spend
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_CATEGORY_BREAKDOWN.map((item) => (
                <div key={item.category} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>{item.category}</span>
                    <span className="font-mono">
                      ${(item.value / 1000).toFixed(0)}K ({item.percentage}%)
                    </span>
                  </div>
                  <Progress value={item.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Plant Performance */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Plant Performance</CardTitle>
            <CardDescription>
              Consolidation metrics by manufacturing plant
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              {MOCK_PLANT_PERFORMANCE.map((plant) => (
                <div
                  key={plant.plant}
                  className="rounded-lg border p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{plant.plant}</span>
                    <Badge variant="outline">
                      {Math.round((plant.consolidated / plant.prs) * 100)}% rate
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Total PRs</p>
                      <p className="text-lg font-bold">{plant.prs}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Consolidated</p>
                      <p className="text-lg font-bold">{plant.consolidated}</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-sm text-muted-foreground">Est. Savings</p>
                    <p className="text-xl font-bold text-success">
                      ${(plant.savings / 1000).toFixed(0)}K
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Performance */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              AI Recommendation Performance
            </CardTitle>
            <CardDescription>
              How buyers are responding to AI consolidation suggestions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Accepted</span>
                  <span className="text-sm font-bold text-success">78%</span>
                </div>
                <Progress value={78} className="h-3" />
                <p className="text-xs text-muted-foreground">
                  156 of 200 recommendations accepted
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Modified</span>
                  <span className="text-sm font-bold text-warning">15%</span>
                </div>
                <Progress value={15} className="h-3" />
                <p className="text-xs text-muted-foreground">
                  30 recommendations modified before approval
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Rejected</span>
                  <span className="text-sm font-bold text-destructive">7%</span>
                </div>
                <Progress value={7} className="h-3" />
                <p className="text-xs text-muted-foreground">
                  14 recommendations rejected
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
