import { useState } from 'react';
import {
  Layers,
  Building2,
  Calendar,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Edit3,
  MessageSquare,
  Brain,
  ChevronRight,
  Package,
  Truck,
  Users,
  TrendingUp,
  Info,
  Send,
  GripVertical,
  Clock,
  Shield,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

// ============ Types ============

interface PRLineItem {
  id: string;
  material: string;
  description: string;
  quantity: number;
  unit: string;
  plant: string;
  deliveryDate: string;
  requestor: string;
  estimatedValue: number;
}

interface AIRationale {
  vendorOverlap: string[];
  categoryMatch: string;
  deliveryAlignment: string;
  historicalPattern: string;
  savingsOpportunity: string;
}

interface Warning {
  type: 'delivery' | 'value' | 'confidence';
  severity: 'high' | 'medium' | 'low';
  message: string;
}

interface ConsolidationGroup {
  id: string;
  name: string;
  confidence: number;
  status: 'pending' | 'approved' | 'modified' | 'rejected';
  plants: string[];
  prCount: number;
  estimatedValue: number;
  estimatedSavings: number;
  category: string;
  createdAt: string;
  lineItems: PRLineItem[];
  rationale: AIRationale;
  warnings: Warning[];
  feedback?: string;
}

// ============ Mock Data ============

const MOCK_CONSOLIDATIONS: ConsolidationGroup[] = [
  {
    id: 'CG-2024-001',
    name: 'Electrical Components Q1',
    confidence: 94,
    status: 'pending',
    plants: ['Plant-A', 'Plant-B', 'Plant-C'],
    prCount: 12,
    estimatedValue: 156000,
    estimatedSavings: 18720,
    category: 'Electrical',
    createdAt: '2024-01-15',
    lineItems: [
      { id: 'PR-001', material: 'M-10234', description: 'Industrial Circuit Breaker 400A', quantity: 50, unit: 'EA', plant: 'Plant-A', deliveryDate: '2024-02-15', requestor: 'J. Smith', estimatedValue: 25000 },
      { id: 'PR-002', material: 'M-10235', description: 'Industrial Circuit Breaker 400A', quantity: 30, unit: 'EA', plant: 'Plant-B', deliveryDate: '2024-02-18', requestor: 'M. Johnson', estimatedValue: 15000 },
      { id: 'PR-003', material: 'M-10236', description: 'Control Panel Assembly', quantity: 20, unit: 'EA', plant: 'Plant-A', deliveryDate: '2024-02-20', requestor: 'J. Smith', estimatedValue: 32000 },
      { id: 'PR-004', material: 'M-10237', description: 'Power Distribution Unit', quantity: 15, unit: 'EA', plant: 'Plant-C', deliveryDate: '2024-02-22', requestor: 'A. Williams', estimatedValue: 28500 },
      { id: 'PR-005', material: 'M-10238', description: 'Transformer 500kVA', quantity: 8, unit: 'EA', plant: 'Plant-B', deliveryDate: '2024-02-25', requestor: 'M. Johnson', estimatedValue: 55500 },
    ],
    rationale: {
      vendorOverlap: ['ElectroPro Industries', 'PowerTech Solutions', 'Global Electric Co.'],
      categoryMatch: 'All items belong to Electrical Equipment category with compatible specifications',
      deliveryAlignment: 'Delivery dates span 10 days (Feb 15-25), within acceptable consolidation window',
      historicalPattern: 'Similar consolidation approved 3 times in past 6 months with 95% success rate',
      savingsOpportunity: 'Volume discount of 12% expected based on combined quantity thresholds',
    },
    warnings: [],
  },
  {
    id: 'CG-2024-002',
    name: 'Raw Materials Batch',
    confidence: 87,
    status: 'pending',
    plants: ['Plant-A', 'Plant-D'],
    prCount: 8,
    estimatedValue: 234000,
    estimatedSavings: 28080,
    category: 'Raw Materials',
    createdAt: '2024-01-14',
    lineItems: [
      { id: 'PR-010', material: 'M-20100', description: 'Steel Sheet 4mm Grade A', quantity: 500, unit: 'KG', plant: 'Plant-A', deliveryDate: '2024-02-10', requestor: 'R. Davis', estimatedValue: 45000 },
      { id: 'PR-011', material: 'M-20101', description: 'Aluminum Bar 25mm', quantity: 300, unit: 'KG', plant: 'Plant-D', deliveryDate: '2024-02-28', requestor: 'K. Brown', estimatedValue: 38000 },
      { id: 'PR-012', material: 'M-20102', description: 'Copper Wire 2.5mm', quantity: 1000, unit: 'M', plant: 'Plant-A', deliveryDate: '2024-02-12', requestor: 'R. Davis', estimatedValue: 67000 },
      { id: 'PR-013', material: 'M-20103', description: 'Steel Pipe 50mm', quantity: 200, unit: 'M', plant: 'Plant-D', deliveryDate: '2024-02-25', requestor: 'K. Brown', estimatedValue: 84000 },
    ],
    rationale: {
      vendorOverlap: ['MetalWorks Inc.', 'SteelPro Manufacturing'],
      categoryMatch: 'Metal raw materials with compatible handling and storage requirements',
      deliveryAlignment: 'Delivery window of 18 days - consider splitting if vendors differ',
      historicalPattern: 'Cross-plant metal consolidation has 78% acceptance rate',
      savingsOpportunity: 'Combined shipping and volume pricing could yield 12% savings',
    },
    warnings: [
      { type: 'delivery', severity: 'medium', message: 'Delivery dates span 18 days - may affect vendor selection' },
      { type: 'value', severity: 'high', message: 'Total value exceeds $200K - requires manager approval' },
    ],
  },
  {
    id: 'CG-2024-003',
    name: 'Packaging Supplies',
    confidence: 91,
    status: 'approved',
    plants: ['Plant-B'],
    prCount: 5,
    estimatedValue: 45000,
    estimatedSavings: 4950,
    category: 'Packaging',
    createdAt: '2024-01-13',
    lineItems: [
      { id: 'PR-020', material: 'M-30200', description: 'Cardboard Boxes 40x30x20', quantity: 5000, unit: 'EA', plant: 'Plant-B', deliveryDate: '2024-02-08', requestor: 'L. Garcia', estimatedValue: 15000 },
      { id: 'PR-021', material: 'M-30201', description: 'Packing Tape Industrial', quantity: 200, unit: 'RL', plant: 'Plant-B', deliveryDate: '2024-02-08', requestor: 'L. Garcia', estimatedValue: 8000 },
      { id: 'PR-022', material: 'M-30202', description: 'Bubble Wrap 1m Wide', quantity: 1000, unit: 'M', plant: 'Plant-B', deliveryDate: '2024-02-10', requestor: 'L. Garcia', estimatedValue: 12000 },
    ],
    rationale: {
      vendorOverlap: ['PackRight Solutions', 'BoxCo Industries'],
      categoryMatch: 'Standard packaging materials from single plant',
      deliveryAlignment: 'All deliveries within 2-day window - optimal for consolidation',
      historicalPattern: 'Single-plant packaging orders have 98% success rate',
      savingsOpportunity: '11% discount available from preferred vendor',
    },
    warnings: [],
  },
  {
    id: 'CG-2024-004',
    name: 'Industrial Equipment',
    confidence: 68,
    status: 'pending',
    plants: ['Plant-A', 'Plant-C', 'Plant-D'],
    prCount: 4,
    estimatedValue: 189000,
    estimatedSavings: 15120,
    category: 'Equipment',
    createdAt: '2024-01-12',
    lineItems: [
      { id: 'PR-030', material: 'M-40300', description: 'CNC Milling Machine Parts', quantity: 1, unit: 'SET', plant: 'Plant-A', deliveryDate: '2024-02-05', requestor: 'T. Anderson', estimatedValue: 78000 },
      { id: 'PR-031', material: 'M-40301', description: 'Hydraulic Press Cylinder', quantity: 2, unit: 'EA', plant: 'Plant-C', deliveryDate: '2024-03-01', requestor: 'P. Martinez', estimatedValue: 45000 },
      { id: 'PR-032', material: 'M-40302', description: 'Industrial Robot Arm', quantity: 1, unit: 'EA', plant: 'Plant-D', deliveryDate: '2024-03-15', requestor: 'S. Lee', estimatedValue: 66000 },
    ],
    rationale: {
      vendorOverlap: ['TechMachinery Ltd.', 'AutomatePro'],
      categoryMatch: 'Heavy machinery category - limited vendor overlap',
      deliveryAlignment: 'Delivery dates span 38 days - significant gap between requirements',
      historicalPattern: 'Mixed equipment consolidation has lower success (62%)',
      savingsOpportunity: 'Potential 8% savings but vendor capacity uncertain',
    },
    warnings: [
      { type: 'confidence', severity: 'medium', message: 'AI confidence below 70% - manual review recommended' },
      { type: 'delivery', severity: 'high', message: 'Delivery window of 38 days may not suit single RFQ' },
    ],
  },
  {
    id: 'CG-2024-005',
    name: 'Office Supplies Batch',
    confidence: 96,
    status: 'modified',
    plants: ['HQ', 'Plant-A'],
    prCount: 6,
    estimatedValue: 12500,
    estimatedSavings: 1875,
    category: 'Office',
    createdAt: '2024-01-11',
    lineItems: [
      { id: 'PR-040', material: 'M-50400', description: 'Printer Paper A4', quantity: 500, unit: 'PK', plant: 'HQ', deliveryDate: '2024-02-01', requestor: 'Admin Dept', estimatedValue: 2500 },
      { id: 'PR-041', material: 'M-50401', description: 'Toner Cartridges', quantity: 50, unit: 'EA', plant: 'HQ', deliveryDate: '2024-02-01', requestor: 'Admin Dept', estimatedValue: 5000 },
      { id: 'PR-042', material: 'M-50402', description: 'Office Chairs Ergonomic', quantity: 10, unit: 'EA', plant: 'Plant-A', deliveryDate: '2024-02-05', requestor: 'HR Dept', estimatedValue: 5000 },
    ],
    rationale: {
      vendorOverlap: ['OfficeMax Pro', 'Staples Business'],
      categoryMatch: 'Standard office supplies and furniture',
      deliveryAlignment: 'Deliveries within 4-day window',
      historicalPattern: 'Office supply consolidation has 99% success rate',
      savingsOpportunity: '15% volume discount from preferred vendor agreement',
    },
    warnings: [],
    feedback: 'Removed office chairs from group as they require separate furniture vendor.',
  },
];

// ============ Components ============

function ConfidenceBadge({ score }: { score: number }) {
  const level = score >= 80 
    ? { label: 'High', class: 'bg-success/10 text-success border-success/20' }
    : score >= 60 
    ? { label: 'Medium', class: 'bg-warning/10 text-warning border-warning/20' }
    : { label: 'Low', class: 'bg-destructive/10 text-destructive border-destructive/20' };

  return (
    <Badge variant="outline" className={cn('font-mono text-xs gap-1', level.class)}>
      <Brain className="h-3 w-3" />
      {score}%
    </Badge>
  );
}

function StatusBadge({ status }: { status: ConsolidationGroup['status'] }) {
  const config = {
    pending: { label: 'Pending Review', class: 'bg-warning/10 text-warning', icon: Clock },
    approved: { label: 'Approved', class: 'bg-success/10 text-success', icon: CheckCircle },
    modified: { label: 'Modified', class: 'bg-info/10 text-info', icon: Edit3 },
    rejected: { label: 'Rejected', class: 'bg-destructive/10 text-destructive', icon: XCircle },
  };
  const c = config[status];
  const Icon = c.icon;
  return (
    <Badge variant="secondary" className={cn('gap-1', c.class)}>
      <Icon className="h-3 w-3" />
      {c.label}
    </Badge>
  );
}

function WarningBanner({ warnings }: { warnings: Warning[] }) {
  if (warnings.length === 0) return null;

  const highSeverity = warnings.filter(w => w.severity === 'high');
  const otherWarnings = warnings.filter(w => w.severity !== 'high');

  return (
    <div className="space-y-2">
      {highSeverity.map((w, i) => (
        <Alert key={i} variant="destructive" className="py-2">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="ml-2">{w.message}</AlertDescription>
        </Alert>
      ))}
      {otherWarnings.map((w, i) => (
        <Alert key={i} className="border-warning/30 bg-warning/5 py-2">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <AlertDescription className="ml-2 text-warning-foreground">{w.message}</AlertDescription>
        </Alert>
      ))}
    </div>
  );
}

function ConsolidationCard({ 
  group, 
  isSelected, 
  onClick 
}: { 
  group: ConsolidationGroup; 
  isSelected: boolean; 
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'cursor-pointer rounded-lg border p-4 transition-all hover:bg-muted/50',
        isSelected && 'border-primary bg-primary/5 ring-1 ring-primary'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-medium">{group.name}</span>
            {group.warnings.length > 0 && (
              <AlertTriangle className="h-4 w-4 text-warning" />
            )}
          </div>
          <p className="font-mono text-xs text-muted-foreground">{group.id}</p>
        </div>
        <ConfidenceBadge score={group.confidence} />
      </div>
      
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Package className="h-3 w-3" />
          {group.prCount} PRs
        </span>
        <span>•</span>
        <span className="flex items-center gap-1">
          <Building2 className="h-3 w-3" />
          {group.plants.length} plants
        </span>
        <span>•</span>
        <span className="flex items-center gap-1">
          <DollarSign className="h-3 w-3" />
          ${(group.estimatedValue / 1000).toFixed(0)}K
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <StatusBadge status={group.status} />
        <div className="flex items-center gap-1 text-xs text-success">
          <TrendingUp className="h-3 w-3" />
          ${(group.estimatedSavings / 1000).toFixed(1)}K savings
        </div>
      </div>
    </div>
  );
}

function RationalePanel({ rationale }: { rationale: AIRationale }) {
  const items = [
    { icon: Users, label: 'Vendor Overlap', value: rationale.vendorOverlap.join(', ') },
    { icon: Layers, label: 'Category Match', value: rationale.categoryMatch },
    { icon: Calendar, label: 'Delivery Alignment', value: rationale.deliveryAlignment },
    { icon: TrendingUp, label: 'Historical Pattern', value: rationale.historicalPattern },
    { icon: DollarSign, label: 'Savings Opportunity', value: rationale.savingsOpportunity },
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Brain className="h-4 w-4 text-primary" />
          AI Rationale
        </CardTitle>
        <CardDescription>Why these items were grouped together</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.map((item, i) => (
          <div key={i} className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-medium">
              <item.icon className="h-4 w-4 text-muted-foreground" />
              {item.label}
            </div>
            <p className="text-sm text-muted-foreground pl-6">{item.value}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function LineItemsTable({ items }: { items: PRLineItem[] }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">PR Line Items</CardTitle>
        <CardDescription>{items.length} items in this consolidation group</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border">
          <div className="grid grid-cols-12 gap-2 border-b bg-muted/50 p-3 text-xs font-medium text-muted-foreground">
            <div className="col-span-1"></div>
            <div className="col-span-2">PR / Material</div>
            <div className="col-span-3">Description</div>
            <div className="col-span-1">Qty</div>
            <div className="col-span-1">Plant</div>
            <div className="col-span-2">Delivery</div>
            <div className="col-span-2 text-right">Value</div>
          </div>
          <ScrollArea className="h-[280px]">
            {items.map((item, i) => (
              <div 
                key={item.id}
                className={cn(
                  'grid grid-cols-12 gap-2 p-3 text-sm items-center',
                  i !== items.length - 1 && 'border-b'
                )}
              >
                <div className="col-span-1">
                  <Tooltip>
                    <TooltipTrigger>
                      <GripVertical className="h-4 w-4 text-muted-foreground/50 cursor-grab" />
                    </TooltipTrigger>
                    <TooltipContent>Drag to move to another group</TooltipContent>
                  </Tooltip>
                </div>
                <div className="col-span-2">
                  <p className="font-medium">{item.id}</p>
                  <p className="text-xs text-muted-foreground">{item.material}</p>
                </div>
                <div className="col-span-3">
                  <p className="truncate">{item.description}</p>
                  <p className="text-xs text-muted-foreground">By {item.requestor}</p>
                </div>
                <div className="col-span-1 font-mono text-xs">
                  {item.quantity} {item.unit}
                </div>
                <div className="col-span-1">
                  <Badge variant="outline" className="text-xs">
                    {item.plant}
                  </Badge>
                </div>
                <div className="col-span-2 flex items-center gap-1 text-xs">
                  <Calendar className="h-3 w-3 text-muted-foreground" />
                  {new Date(item.deliveryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </div>
                <div className="col-span-2 text-right font-medium">
                  ${item.estimatedValue.toLocaleString()}
                </div>
              </div>
            ))}
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}

// ============ Main Component ============

export default function ConsolidationReview() {
  const { user, canApprove } = useAuth();
  const [consolidations, setConsolidations] = useState(MOCK_CONSOLIDATIONS);
  const [selectedId, setSelectedId] = useState<string>(MOCK_CONSOLIDATIONS[0].id);
  const [feedback, setFeedback] = useState('');
  const [showFeedbackDialog, setShowFeedbackDialog] = useState(false);
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);

  const selected = consolidations.find(c => c.id === selectedId);
  const pendingCount = consolidations.filter(c => c.status === 'pending').length;

  const handleApprove = () => {
    setConsolidations(prev => prev.map(c => 
      c.id === selectedId ? { ...c, status: 'approved' as const } : c
    ));
    setShowApproveDialog(false);
    toast.success('Consolidation approved', {
      description: `${selected?.name} has been approved for RFQ creation.`
    });
  };

  const handleReject = () => {
    setConsolidations(prev => prev.map(c => 
      c.id === selectedId ? { ...c, status: 'rejected' as const } : c
    ));
    setShowRejectDialog(false);
    toast.error('Consolidation rejected', {
      description: `${selected?.name} has been rejected.`
    });
  };

  const handleSubmitFeedback = () => {
    if (!feedback.trim()) return;
    setConsolidations(prev => prev.map(c => 
      c.id === selectedId ? { ...c, feedback: feedback, status: 'modified' as const } : c
    ));
    setFeedback('');
    setShowFeedbackDialog(false);
    toast.success('Feedback submitted', {
      description: 'Your feedback has been recorded for AI learning.'
    });
  };

  const isViewer = user?.role === 'viewer';

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-4">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Consolidation Review</h1>
          <p className="text-muted-foreground">
            Review AI-generated consolidation groups before RFQ creation
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1.5">
            <Clock className="h-3 w-3" />
            {pendingCount} pending review
          </Badge>
          {canApprove && (
            <Badge variant="outline" className="gap-1.5 border-primary/30 bg-primary/5 text-primary">
              <Shield className="h-3 w-3" />
              Approval enabled
            </Badge>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 grid gap-6 lg:grid-cols-12 overflow-hidden">
        {/* Left Panel - Group List */}
        <div className="lg:col-span-4 xl:col-span-3 flex flex-col overflow-hidden">
          <Card className="flex-1 flex flex-col overflow-hidden">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Consolidation Groups</CardTitle>
              <CardDescription>Select a group to review details</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0">
              <ScrollArea className="h-full px-4 pb-4">
                <div className="space-y-3">
                  {consolidations.map(group => (
                    <ConsolidationCard
                      key={group.id}
                      group={group}
                      isSelected={group.id === selectedId}
                      onClick={() => setSelectedId(group.id)}
                    />
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Detail View */}
        <div className="lg:col-span-8 xl:col-span-9 flex flex-col overflow-hidden">
          {selected ? (
            <ScrollArea className="flex-1">
              <div className="space-y-4 pr-4">
                {/* Group Header */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <h2 className="text-xl font-semibold">{selected.name}</h2>
                          <StatusBadge status={selected.status} />
                        </div>
                        <p className="font-mono text-sm text-muted-foreground">{selected.id}</p>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <span className="flex items-center gap-1.5">
                            <Package className="h-4 w-4 text-muted-foreground" />
                            {selected.prCount} PRs
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                            {selected.plants.join(', ')}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Layers className="h-4 w-4 text-muted-foreground" />
                            {selected.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <ConfidenceBadge score={selected.confidence} />
                        <div className="text-right">
                          <p className="text-2xl font-bold">${(selected.estimatedValue / 1000).toFixed(0)}K</p>
                          <p className="text-sm text-success flex items-center gap-1 justify-end">
                            <TrendingUp className="h-3 w-3" />
                            {(selected.estimatedSavings / 1000).toFixed(1)}K estimated savings
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Confidence Bar */}
                    <div className="mt-4 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">AI Confidence</span>
                        <span className="font-medium">{selected.confidence}%</span>
                      </div>
                      <Progress 
                        value={selected.confidence} 
                        className={cn(
                          'h-2',
                          selected.confidence >= 80 && '[&>div]:bg-success',
                          selected.confidence >= 60 && selected.confidence < 80 && '[&>div]:bg-warning',
                          selected.confidence < 60 && '[&>div]:bg-destructive'
                        )}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Warnings */}
                <WarningBanner warnings={selected.warnings} />

                {/* Existing Feedback */}
                {selected.feedback && (
                  <Alert className="border-info/30 bg-info/5">
                    <MessageSquare className="h-4 w-4 text-info" />
                    <AlertTitle className="text-info">Buyer Feedback</AlertTitle>
                    <AlertDescription className="text-info-foreground">
                      {selected.feedback}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Actions */}
                {!isViewer && selected.status === 'pending' && (
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Button onClick={() => setShowApproveDialog(true)} className="gap-2">
                          <CheckCircle className="h-4 w-4" />
                          Approve
                        </Button>
                        <Button variant="destructive" onClick={() => setShowRejectDialog(true)} className="gap-2">
                          <XCircle className="h-4 w-4" />
                          Reject
                        </Button>
                        <Button variant="outline" className="gap-2">
                          <Edit3 className="h-4 w-4" />
                          Modify Grouping
                        </Button>
                        <Button variant="outline" onClick={() => setShowFeedbackDialog(true)} className="gap-2">
                          <MessageSquare className="h-4 w-4" />
                          Add Feedback
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Line Items */}
                <LineItemsTable items={selected.lineItems} />

                {/* AI Rationale */}
                <RationalePanel rationale={selected.rationale} />
              </div>
            </ScrollArea>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              Select a consolidation group to view details
            </div>
          )}
        </div>
      </div>

      {/* Dialogs */}
      <Dialog open={showApproveDialog} onOpenChange={setShowApproveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve Consolidation</DialogTitle>
            <DialogDescription>
              This will approve {selected?.name} for RFQ creation. The consolidation will be sent to the sourcing team.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="rounded-lg border bg-muted/50 p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Estimated Value:</span>
                <span className="font-medium">${selected?.estimatedValue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Estimated Savings:</span>
                <span className="font-medium text-success">${selected?.estimatedSavings.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>AI Confidence:</span>
                <span className="font-medium">{selected?.confidence}%</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowApproveDialog(false)}>Cancel</Button>
            <Button onClick={handleApprove}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Confirm Approval
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Consolidation</DialogTitle>
            <DialogDescription>
              This will reject {selected?.name}. The PRs will be returned for individual processing or regrouping.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRejectDialog(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleReject}>
              <XCircle className="mr-2 h-4 w-4" />
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showFeedbackDialog} onOpenChange={setShowFeedbackDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Provide Feedback</DialogTitle>
            <DialogDescription>
              Your feedback helps improve AI recommendations. Describe why you're modifying or have concerns about this consolidation.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Textarea
              placeholder="e.g., 'These items should be split because Plant-A and Plant-C use different vendors...'"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={4}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowFeedbackDialog(false)}>Cancel</Button>
            <Button onClick={handleSubmitFeedback} disabled={!feedback.trim()}>
              <Send className="mr-2 h-4 w-4" />
              Submit Feedback
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
