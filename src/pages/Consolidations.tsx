import { useState, useMemo } from 'react';
import {
  Layers,
  Download,
  Zap,
  X,
  ChevronDown,
  Sparkles,
  Check,
  AlertTriangle,
  TrendingUp,
  Settings2,
  Beaker,
  Package,
  ShieldCheck,
  HelpCircle,
  Brain,
  Calendar,
  Factory,
  MessageSquare,
  XCircle,
  Info,
  GitMerge,
  GitBranch,
  ArrowRight,
  MinusCircle,
  MoreVertical,
  ExternalLink,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

// Mock consolidation data with full details
const MOCK_CONSOLIDATIONS = [
  {
    id: 'CG-4921',
    name: 'Industrial Fasteners Category',
    icon: Settings2,
    iconBg: 'bg-blue-500/20',
    iconColor: 'text-blue-400',
    plants: 3,
    quantity: '85',
    totalValue: 45200,
    savings: 5400,
    savingsPercent: 12,
    vendorOverlap: 98,
    confidence: 92,
    category: 'Raw Materials',
    urgency: 'normal',
    status: 'pending',
    deliveryStart: '2024-02-15',
    deliveryEnd: '2024-02-22',
    createdBy: 'AI Assistant',
    itemCount: 8,
    confidenceBreakdown: {
      vendorCapability: { score: 45, positive: true },
      categoryMatch: { score: 30, positive: true },
      dateAlignment: { score: -5, positive: false },
    },
    topVendors: [
      { name: 'Grainger Inc.', code: 'GR', fulfillment: 100 },
      { name: 'MSC Industrial', code: 'MS', fulfillment: 100 },
    ],
    potentialConflict: {
      hasConflict: true,
      prId: 'PR-102',
      message: 'One item in this group has a requested delivery date that is 4 days earlier than the group average. This may incur expedite fees if consolidated.',
    },
    prs: [
      { id: 'PR-102', item: 'Hex Bolt M12 × 50mm', subtext: 'Steel, Zinc Plated', requester: 'J. Doe', requesterCode: 'JD', plant: 'Plant A - Austin', qty: 5000, delivery: 'Oct 12', hasWarning: true },
      { id: 'PR-105', item: 'Hex Bolt M12 × 50mm', subtext: 'Steel, Zinc Plated', requester: 'S. Miller', requesterCode: 'SM', plant: 'Plant B - Dallas', qty: 2500, delivery: 'Oct 16', hasWarning: false },
      { id: 'PR-108', item: 'Washer M12 Flat', subtext: 'Stainless Steel', requester: 'R. Khan', requesterCode: 'RK', plant: 'Plant A - Austin', qty: 10000, delivery: 'Oct 16', hasWarning: false },
      { id: 'PR-112', item: 'Lock Nut M12', subtext: 'Nylon Insert', requester: 'A. Lee', requesterCode: 'AL', plant: 'Plant C - Houston', qty: 1200, delivery: 'Oct 18', hasWarning: false },
    ],
    rationale: [
      { type: 'vendor', label: 'Vendor Capability', score: 95, description: 'All items can be sourced from 3 common vendors' },
      { type: 'category', label: 'Category Match', score: 100, description: 'Items belong to the same category' },
      { type: 'delivery', label: 'Delivery Alignment', score: 88, description: 'Delivery dates are within a 7-day window' },
    ],
    suggestedVendors: ['Grainger Inc.', 'MSC Industrial', 'Fastenal'],
  },
  {
    id: 'CG-4922',
    name: 'Electrical Components Batch',
    icon: Zap,
    iconBg: 'bg-yellow-500/20',
    iconColor: 'text-yellow-400',
    plants: 2,
    quantity: '120',
    totalValue: 78500,
    savings: 9420,
    savingsPercent: 12,
    vendorOverlap: 85,
    confidence: 87,
    category: 'Electrical',
    urgency: 'high',
    status: 'pending',
    deliveryStart: '2024-02-20',
    deliveryEnd: '2024-02-28',
    createdBy: 'AI Assistant',
    itemCount: 5,
    confidenceBreakdown: {
      vendorCapability: { score: 38, positive: true },
      categoryMatch: { score: 35, positive: true },
      dateAlignment: { score: 14, positive: true },
    },
    topVendors: [
      { name: 'Siemens AG', code: 'SI', fulfillment: 95 },
      { name: 'ABB Ltd', code: 'AB', fulfillment: 90 },
    ],
    potentialConflict: null,
    prs: [
      { id: 'PR-201', item: 'Industrial Servo Motor', subtext: '5HP, 1800RPM', requester: 'J. Smith', requesterCode: 'JS', plant: 'Plant A - Austin', qty: 25, delivery: 'Oct 20', hasWarning: false },
      { id: 'PR-205', item: 'PLC Controller', subtext: '24 I/O Module', requester: 'M. Johnson', requesterCode: 'MJ', plant: 'Plant B - Dallas', qty: 10, delivery: 'Oct 22', hasWarning: false },
    ],
    rationale: [
      { type: 'vendor', label: 'Vendor Capability', score: 85, description: 'Historical data shows 85% of items from 2 vendors' },
      { type: 'category', label: 'Category Match', score: 100, description: 'All items classified as Electrical Components' },
      { type: 'delivery', label: 'Delivery Alignment', score: 78, description: 'Delivery window spans 8 days' },
    ],
    suggestedVendors: ['Siemens AG', 'ABB Ltd', 'Schneider Electric'],
  },
  {
    id: 'CG-4923',
    name: 'Safety Equipment Bundle',
    icon: AlertTriangle,
    iconBg: 'bg-orange-500/20',
    iconColor: 'text-orange-400',
    plants: 4,
    quantity: '2,500',
    totalValue: 18200,
    savings: 2184,
    savingsPercent: 12,
    vendorOverlap: 72,
    confidence: 74,
    category: 'Safety',
    urgency: 'normal',
    status: 'review',
    deliveryStart: '2024-02-18',
    deliveryEnd: '2024-02-25',
    createdBy: 'AI Assistant',
    itemCount: 6,
    confidenceBreakdown: {
      vendorCapability: { score: 28, positive: true },
      categoryMatch: { score: 35, positive: true },
      dateAlignment: { score: 11, positive: true },
    },
    topVendors: [
      { name: '3M Safety', code: '3M', fulfillment: 100 },
      { name: 'Honeywell', code: 'HW', fulfillment: 85 },
    ],
    potentialConflict: null,
    prs: [
      { id: 'PR-310', item: 'Safety Gloves (L)', subtext: 'Cut Resistant, Level 5', requester: 'T. Wilson', requesterCode: 'TW', plant: 'Plant A - Austin', qty: 500, delivery: 'Oct 18', hasWarning: false },
      { id: 'PR-311', item: 'Safety Goggles', subtext: 'Anti-Fog, UV Protection', requester: 'K. Brown', requesterCode: 'KB', plant: 'Plant C - Houston', qty: 200, delivery: 'Oct 20', hasWarning: false },
    ],
    rationale: [
      { type: 'vendor', label: 'Vendor Capability', score: 70, description: 'Limited vendor options for certifications' },
      { type: 'category', label: 'Category Match', score: 100, description: 'All items are PPE safety equipment' },
      { type: 'delivery', label: 'Delivery Alignment', score: 65, description: 'Delivery dates span 7 days' },
    ],
    suggestedVendors: ['3M Safety', 'Honeywell Safety', 'Ansell'],
  },
  {
    id: 'CG-4924',
    name: 'Consumables Monthly Order',
    icon: Beaker,
    iconBg: 'bg-emerald-500/20',
    iconColor: 'text-emerald-400',
    plants: 2,
    quantity: '800L',
    totalValue: 12400,
    savings: 1488,
    savingsPercent: 12,
    vendorOverlap: 92,
    confidence: 89,
    category: 'Consumables',
    urgency: 'low',
    status: 'ready',
    deliveryStart: '2024-03-01',
    deliveryEnd: '2024-03-05',
    createdBy: 'AI Assistant',
    itemCount: 4,
    confidenceBreakdown: {
      vendorCapability: { score: 40, positive: true },
      categoryMatch: { score: 35, positive: true },
      dateAlignment: { score: 14, positive: true },
    },
    topVendors: [
      { name: 'Shell Lubricants', code: 'SH', fulfillment: 100 },
      { name: 'Mobil Industrial', code: 'MI', fulfillment: 95 },
    ],
    potentialConflict: null,
    prs: [
      { id: 'PR-401', item: 'Hydraulic Fluid 10W', subtext: 'ISO 32, 20L Drum', requester: 'R. Davis', requesterCode: 'RD', plant: 'Plant B - Dallas', qty: 400, delivery: 'Mar 1', hasWarning: false },
      { id: 'PR-402', item: 'Industrial Lubricant', subtext: 'Multi-Purpose, 5L', requester: 'L. Garcia', requesterCode: 'LG', plant: 'Plant D - Phoenix', qty: 400, delivery: 'Mar 3', hasWarning: false },
    ],
    rationale: [
      { type: 'vendor', label: 'Vendor Capability', score: 92, description: 'Multiple vendors available with good pricing' },
      { type: 'category', label: 'Category Match', score: 100, description: 'Same product type across locations' },
      { type: 'delivery', label: 'Delivery Alignment', score: 95, description: 'Delivery window of 4 days - optimal' },
    ],
    suggestedVendors: ['Shell Lubricants', 'Mobil Industrial', 'Castrol'],
  },
  {
    id: 'CG-4925',
    name: 'Precision Bearings Order',
    icon: Settings2,
    iconBg: 'bg-purple-500/20',
    iconColor: 'text-purple-400',
    plants: 3,
    quantity: '450',
    totalValue: 34800,
    savings: 4176,
    savingsPercent: 12,
    vendorOverlap: 95,
    confidence: 94,
    category: 'Raw Materials',
    urgency: 'normal',
    status: 'ready',
    deliveryStart: '2024-02-10',
    deliveryEnd: '2024-02-14',
    createdBy: 'AI Assistant',
    itemCount: 3,
    confidenceBreakdown: {
      vendorCapability: { score: 48, positive: true },
      categoryMatch: { score: 35, positive: true },
      dateAlignment: { score: 11, positive: true },
    },
    topVendors: [
      { name: 'SKF Bearings', code: 'SK', fulfillment: 100 },
      { name: 'NSK Ltd', code: 'NS', fulfillment: 100 },
    ],
    potentialConflict: null,
    prs: [
      { id: 'PR-501', item: 'Ball Bearing 50mm', subtext: '6210-2RS, Sealed', requester: 'P. Martinez', requesterCode: 'PM', plant: 'Plant A - Austin', qty: 150, delivery: 'Feb 10', hasWarning: false },
      { id: 'PR-502', item: 'Roller Bearing 75mm', subtext: 'Tapered, Heavy Duty', requester: 'S. Lee', requesterCode: 'SL', plant: 'Plant B - Dallas', qty: 200, delivery: 'Feb 12', hasWarning: false },
      { id: 'PR-503', item: 'Thrust Bearing 40mm', subtext: '51108, Single Row', requester: 'J. Kim', requesterCode: 'JK', plant: 'Plant C - Houston', qty: 100, delivery: 'Feb 14', hasWarning: false },
    ],
    rationale: [
      { type: 'vendor', label: 'Vendor Capability', score: 98, description: 'Standard bearings from 5+ approved vendors' },
      { type: 'category', label: 'Category Match', score: 100, description: 'All items are precision bearings' },
      { type: 'delivery', label: 'Delivery Alignment', score: 92, description: 'Delivery within 4-day window - optimal' },
    ],
    suggestedVendors: ['SKF Bearings', 'NSK Ltd', 'Timken'],
  },
];

type ConfidenceLevel = 'high' | 'medium' | 'low';

function getConfidenceLevel(score: number): ConfidenceLevel {
  if (score >= 80) return 'high';
  if (score >= 60) return 'medium';
  return 'low';
}

function getConfidenceColor(score: number) {
  if (score >= 80) return 'bg-emerald-500';
  if (score >= 60) return 'bg-amber-500';
  return 'bg-slate-500';
}

interface FilterChip {
  key: string;
  label: string;
  value: string;
}

// Circular Progress Component
function CircularProgress({ value, size = 56 }: { value: number; size?: number }) {
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;
  
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          className="text-muted"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className="text-primary transition-all duration-500"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold">{value}%</span>
      </div>
    </div>
  );
}

export default function Consolidations() {
  const [plantFilter, setPlantFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('Raw Materials');
  const [confidenceFilter, setConfidenceFilter] = useState<string>('>70%');
  const [urgencyFilter, setUrgencyFilter] = useState<string>('all');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, string>>({});
  const [consolidations, setConsolidations] = useState(MOCK_CONSOLIDATIONS);

  // Handle approve action
  const handleApprove = (consolidation: typeof MOCK_CONSOLIDATIONS[0]) => {
    setConsolidations((prev) => prev.filter((c) => c.id !== consolidation.id));
    setExpandedId(null);
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      newSet.delete(consolidation.id);
      return newSet;
    });
    
    toast.success('✅ Consolidation Approved Successfully', {
      description: `${consolidation.id} (${consolidation.name}) has been approved. RFQ #RFQ-${Date.now().toString().slice(-6)} has been created and sent to ${consolidation.suggestedVendors[0]}.`,
      duration: 5000,
    });
  };

  // Handle reject action
  const handleReject = (consolidation: typeof MOCK_CONSOLIDATIONS[0]) => {
    const feedbackText = feedback[consolidation.id];
    
    if (!feedbackText?.trim()) {
      toast.error('Feedback Required', {
        description: 'Please provide feedback explaining why this consolidation is being rejected.',
        duration: 4000,
      });
      return;
    }

    setConsolidations((prev) => prev.filter((c) => c.id !== consolidation.id));
    setExpandedId(null);
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      newSet.delete(consolidation.id);
      return newSet;
    });
    setFeedback((prev) => {
      const newFeedback = { ...prev };
      delete newFeedback[consolidation.id];
      return newFeedback;
    });
    
    toast.error('Consolidation Rejected', {
      description: `${consolidation.id} has been rejected and returned for revision. The AI will learn from your feedback.`,
      duration: 5000,
    });
  };

  // Handle bulk approve
  const handleBulkApprove = () => {
    const selectedCount = selectedIds.size;
    const selectedConsolidations = consolidations.filter((c) => selectedIds.has(c.id));
    const totalValue = selectedConsolidations.reduce((sum, c) => sum + c.totalValue, 0);
    
    setConsolidations((prev) => prev.filter((c) => !selectedIds.has(c.id)));
    setSelectedIds(new Set());
    setExpandedId(null);
    
    toast.success(`✅ ${selectedCount} Consolidations Approved`, {
      description: `RFQs have been created for ${selectedCount} groups totaling $${totalValue.toLocaleString()}. Vendors have been notified.`,
      duration: 5000,
    });
  };

  // Calculate KPI values
  const totalGroups = consolidations.length;
  const totalSavings = consolidations.reduce((sum, c) => sum + c.savings, 0);
  const avgConfidence = totalGroups > 0 ? Math.round(
    consolidations.reduce((sum, c) => sum + c.confidence, 0) / totalGroups
  ) : 0;

  // Active filter chips
  const activeFilters: FilterChip[] = useMemo(() => {
    const filters: FilterChip[] = [];
    if (categoryFilter !== 'all') {
      filters.push({ key: 'category', label: 'Category', value: categoryFilter });
    }
    return filters;
  }, [categoryFilter]);

  const removeFilter = (key: string) => {
    if (key === 'category') setCategoryFilter('all');
  };

  const clearAllFilters = () => {
    setPlantFilter('all');
    setCategoryFilter('all');
    setConfidenceFilter('all');
    setUrgencyFilter('all');
  };

  const filteredConsolidations = useMemo(() => {
    return consolidations.filter((c) => {
      const matchesCategory = categoryFilter === 'all' || c.category === categoryFilter;
      const matchesConfidence = 
        confidenceFilter === 'all' || 
        (confidenceFilter === '>70%' && c.confidence > 70) ||
        (confidenceFilter === '>80%' && c.confidence > 80) ||
        (confidenceFilter === '>90%' && c.confidence > 90);
      const matchesUrgency = urgencyFilter === 'all' || c.urgency === urgencyFilter;
      return matchesCategory && matchesConfidence && matchesUrgency;
    });
  }, [consolidations, categoryFilter, confidenceFilter, urgencyFilter]);

  const toggleSelection = (id: string) => {
    const newSelection = new Set(selectedIds);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    setSelectedIds(newSelection);
  };

  const getStatusConfig = (status: string) => {
    if (status === 'ready') {
      return { label: 'Ready', class: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' };
    }
    if (status === 'review') {
      return { label: 'Needs Review', class: 'bg-amber-500/10 text-amber-400 border-amber-500/30' };
    }
    return { label: 'Pending Review', class: 'bg-amber-500/10 text-amber-400 border-amber-500/30' };
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Consolidations</h1>
          <p className="text-muted-foreground">
            Review and manage AI-generated demand consolidation recommendations
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <GitMerge className="h-4 w-4" />
            Merge Groups
          </Button>
          <Button variant="outline" className="gap-2">
            <GitBranch className="h-4 w-4" />
            Split Group
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="bg-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Groups Found</p>
                <p className="text-4xl font-bold mt-2">{totalGroups}</p>
                <p className="text-sm text-emerald-400 mt-1 flex items-center gap-1">
                  <TrendingUp className="h-3.5 w-3.5" />
                  +2 new since yesterday
                </p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Layers className="h-5 w-5 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Potential Savings</p>
                <p className="text-4xl font-bold mt-2">${totalSavings.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Estimated from bulk discounts
                </p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Package className="h-5 w-5 text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. AI Confidence</p>
                <p className="text-4xl font-bold mt-2">{avgConfidence}%</p>
                <p className="text-sm text-emerald-400 mt-1 flex items-center gap-1">
                  <TrendingUp className="h-3.5 w-3.5" />
                  +5% model accuracy
                </p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-violet-500/10 flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-violet-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center gap-3">
        <Select value={plantFilter} onValueChange={setPlantFilter}>
          <SelectTrigger className="w-[130px] bg-muted/50">
            <SelectValue placeholder="Plant: All" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="all">Plant: All</SelectItem>
            <SelectItem value="Austin">Austin</SelectItem>
            <SelectItem value="Dallas">Dallas</SelectItem>
            <SelectItem value="Houston">Houston</SelectItem>
          </SelectContent>
        </Select>

        {activeFilters.map((filter) => (
          <Badge
            key={filter.key}
            className="gap-1.5 py-2 px-4 bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
          >
            {filter.label}: {filter.value}
            <button
              onClick={() => removeFilter(filter.key)}
              className="ml-1 rounded-full hover:bg-primary-foreground/20 p-0.5"
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}

        <Select value={confidenceFilter} onValueChange={setConfidenceFilter}>
          <SelectTrigger className="w-[160px] bg-muted/50">
            <SelectValue placeholder="Confidence" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="all">Confidence: Any</SelectItem>
            <SelectItem value=">70%">Confidence: &gt;70%</SelectItem>
            <SelectItem value=">80%">Confidence: &gt;80%</SelectItem>
            <SelectItem value=">90%">Confidence: &gt;90%</SelectItem>
          </SelectContent>
        </Select>

        <Select value={urgencyFilter} onValueChange={setUrgencyFilter}>
          <SelectTrigger className="w-[140px] bg-muted/50">
            <SelectValue placeholder="Urgency" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="all">Urgency: Any</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="normal">Normal</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="link"
          className="text-primary hover:text-primary/80"
          onClick={clearAllFilters}
        >
          Clear all filters
        </Button>
      </div>

      {/* Consolidation List */}
      <div className="space-y-4">
        {filteredConsolidations.map((consolidation) => {
          const Icon = consolidation.icon;
          const isSelected = selectedIds.has(consolidation.id);
          const isExpanded = expandedId === consolidation.id;
          const statusConfig = getStatusConfig(consolidation.status);
          const confidenceLevel = getConfidenceLevel(consolidation.confidence);

          return (
            <Card
              key={consolidation.id}
              className={cn(
                'transition-all border-border/50',
                isSelected && 'ring-2 ring-primary bg-primary/5',
                isExpanded && 'ring-2 ring-primary'
              )}
            >
              <CardContent className="p-5">
                {/* Header Row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={cn('h-12 w-12 rounded-lg flex items-center justify-center', consolidation.iconBg)}>
                      <Icon className={cn('h-6 w-6', consolidation.iconColor)} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold">{consolidation.name}</h3>
                        <span className="font-mono text-sm text-muted-foreground">{consolidation.id}</span>
                        {isExpanded && (
                          <Badge variant="outline" className={cn('font-medium', statusConfig.class)}>
                            {statusConfig.label}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                        <span>Created by {consolidation.createdBy}</span>
                        <span>•</span>
                        <span>{consolidation.itemCount} Items</span>
                        <span>•</span>
                        <span>{consolidation.category} Category</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {!isExpanded && (
                      <Badge variant="outline" className={cn('font-medium', statusConfig.class)}>
                        {statusConfig.label}
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setExpandedId(isExpanded ? null : consolidation.id)}
                    >
                      <ChevronDown className={cn(
                        'h-4 w-4 transition-transform',
                        isExpanded && 'rotate-180'
                      )} />
                    </Button>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="mt-6 space-y-6">
                    {/* Action Buttons */}
                    <div className="flex items-center gap-3">
                      <Button variant="outline" className="gap-2">
                        <XCircle className="h-4 w-4" />
                        Reject & Dissolve
                      </Button>
                      <Button className="gap-2 bg-primary hover:bg-primary/90">
                        <Check className="h-4 w-4" />
                        Approve Group
                      </Button>
                    </div>

                    {/* Value KPI Cards */}
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="rounded-lg border bg-muted/20 p-4">
                        <p className="text-sm text-muted-foreground">Total Estimated Value</p>
                        <p className="text-3xl font-bold mt-1">${consolidation.totalValue.toLocaleString()}</p>
                      </div>
                      <div className="rounded-lg border bg-muted/20 p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Projected Savings</p>
                            <div className="flex items-baseline gap-2 mt-1">
                              <p className="text-3xl font-bold">${consolidation.savings.toLocaleString()}</p>
                              <span className="text-emerald-400 font-medium">{consolidation.savingsPercent}%</span>
                            </div>
                          </div>
                          <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                            <Package className="h-5 w-5 text-emerald-400" />
                          </div>
                        </div>
                      </div>
                      <div className="rounded-lg border bg-muted/20 p-4">
                        <p className="text-sm text-muted-foreground">Vendor Overlap Score</p>
                        <div className="flex items-baseline gap-2 mt-1">
                          <p className="text-3xl font-bold">{consolidation.vendorOverlap}%</p>
                          <span className="text-muted-foreground text-sm">High Match</span>
                        </div>
                      </div>
                    </div>

                    {/* AI Analysis & Logic Section */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Sparkles className="h-4 w-4 text-primary" />
                          <span className="font-semibold">AI Analysis & Logic</span>
                        </div>
                        <Button variant="link" className="text-primary gap-1 p-0 h-auto">
                          View Logic Details
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                      
                      <div className="grid gap-4 sm:grid-cols-3">
                        {/* Confidence Score Breakdown */}
                        <div className="rounded-lg border bg-muted/20 p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="font-semibold">Confidence Score</p>
                              <p className="text-xs text-muted-foreground mt-0.5">Based on historical data & constraints.</p>
                            </div>
                            <CircularProgress value={consolidation.confidence} />
                          </div>
                          <div className="space-y-2 mt-4">
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2">
                                <Check className="h-3.5 w-3.5 text-emerald-400" />
                                <span>Vendor Capability</span>
                              </div>
                              <span className="text-emerald-400 font-medium">+{consolidation.confidenceBreakdown.vendorCapability.score} pts</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2">
                                <Check className="h-3.5 w-3.5 text-emerald-400" />
                                <span>Category Match</span>
                              </div>
                              <span className="text-emerald-400 font-medium">+{consolidation.confidenceBreakdown.categoryMatch.score} pts</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2">
                                {consolidation.confidenceBreakdown.dateAlignment.positive ? (
                                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                                ) : (
                                  <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                                )}
                                <span>Date Alignment</span>
                              </div>
                              <span className={consolidation.confidenceBreakdown.dateAlignment.positive ? 'text-emerald-400 font-medium' : 'text-amber-400 font-medium'}>
                                {consolidation.confidenceBreakdown.dateAlignment.score > 0 ? '+' : ''}{consolidation.confidenceBreakdown.dateAlignment.score} pts
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Top Vendor Matches */}
                        <div className="rounded-lg border bg-muted/20 p-4">
                          <p className="font-semibold mb-4">Top Vendor Matches</p>
                          <div className="space-y-3">
                            {consolidation.topVendors.map((vendor, idx) => (
                              <div key={idx} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <Avatar className="h-8 w-8 bg-slate-700">
                                    <AvatarFallback className="text-xs font-medium bg-slate-700 text-slate-200">
                                      {vendor.code}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="text-sm font-medium">{vendor.name}</p>
                                    <p className="text-xs text-emerald-400">{vendor.fulfillment}% Fulfillment</p>
                                  </div>
                                </div>
                                <CheckCircle2 className="h-4 w-4 text-primary" />
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Potential Conflicts */}
                        {consolidation.potentialConflict?.hasConflict ? (
                          <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4">
                            <div className="flex items-center gap-2 text-amber-400 mb-3">
                              <AlertTriangle className="h-4 w-4" />
                              <p className="font-semibold">Potential Conflicts</p>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {consolidation.potentialConflict.message.split('4 days earlier')[0]}
                              <span className="font-semibold text-foreground">4 days earlier</span>
                              {consolidation.potentialConflict.message.split('4 days earlier')[1]}
                            </p>
                            <Button variant="link" className="text-primary gap-1 p-0 h-auto mt-3 text-sm">
                              REVIEW ITEM #{consolidation.potentialConflict.prId}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        ) : (
                          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
                            <div className="flex items-center gap-2 text-emerald-400 mb-3">
                              <CheckCircle2 className="h-4 w-4" />
                              <p className="font-semibold">No Conflicts Detected</p>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              All items in this group have compatible delivery dates, vendor requirements, and specifications.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Purchase Requisitions Table */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold">Purchase Requisitions ({consolidation.prs.length})</h4>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">Filter</Button>
                          <Button variant="ghost" size="sm">Columns</Button>
                        </div>
                      </div>
                      <div className="rounded-lg border overflow-hidden">
                        <Table>
                          <TableHeader>
                            <TableRow className="bg-muted/30 hover:bg-muted/30">
                              <TableHead className="w-12">
                                <Checkbox />
                              </TableHead>
                              <TableHead className="font-semibold text-muted-foreground">PR ID</TableHead>
                              <TableHead className="font-semibold text-muted-foreground">Description</TableHead>
                              <TableHead className="font-semibold text-muted-foreground">Requester</TableHead>
                              <TableHead className="font-semibold text-muted-foreground">Plant</TableHead>
                              <TableHead className="font-semibold text-muted-foreground text-right">Qty</TableHead>
                              <TableHead className="font-semibold text-muted-foreground">Delivery</TableHead>
                              <TableHead className="font-semibold text-muted-foreground w-24">Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {consolidation.prs.map((pr) => (
                              <TableRow key={pr.id} className={pr.hasWarning ? 'border-l-2 border-l-amber-500' : ''}>
                                <TableCell>
                                  <Checkbox />
                                </TableCell>
                                <TableCell className="font-mono font-medium">{pr.id}</TableCell>
                                <TableCell>
                                  <div>
                                    <p className="font-medium">{pr.item}</p>
                                    <p className="text-xs text-muted-foreground">{pr.subtext}</p>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <Avatar className="h-6 w-6">
                                      <AvatarFallback className={cn(
                                        'text-xs font-medium',
                                        pr.requesterCode === 'JD' && 'bg-blue-500/20 text-blue-400',
                                        pr.requesterCode === 'SM' && 'bg-emerald-500/20 text-emerald-400',
                                        pr.requesterCode === 'RK' && 'bg-purple-500/20 text-purple-400',
                                        pr.requesterCode === 'AL' && 'bg-amber-500/20 text-amber-400',
                                        !['JD', 'SM', 'RK', 'AL'].includes(pr.requesterCode) && 'bg-slate-500/20 text-slate-400'
                                      )}>
                                        {pr.requesterCode}
                                      </AvatarFallback>
                                    </Avatar>
                                    <span className="text-sm">{pr.requester}</span>
                                  </div>
                                </TableCell>
                                <TableCell className="text-muted-foreground">{pr.plant}</TableCell>
                                <TableCell className="text-right font-mono">{pr.qty.toLocaleString()}</TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-1">
                                    <span className={pr.hasWarning ? 'text-amber-400' : 'text-muted-foreground'}>
                                      {pr.delivery}
                                    </span>
                                    {pr.hasWarning && <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />}
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-1">
                                    <Button variant="ghost" size="icon" className="h-7 w-7">
                                      <MinusCircle className="h-4 w-4 text-muted-foreground" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-7 w-7">
                                      <MoreVertical className="h-4 w-4 text-muted-foreground" />
                                    </Button>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </div>

                    {/* Suggested Vendors */}
                    <div>
                      <h4 className="font-semibold mb-3">Suggested Vendors</h4>
                      <div className="flex flex-wrap gap-2">
                        {consolidation.suggestedVendors.map((vendor) => (
                          <Badge key={vendor} variant="outline" className="bg-muted/30 py-1.5 px-3">
                            {vendor}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Feedback Section */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <MessageSquare className="h-4 w-4" />
                        <span className="font-semibold">Provide Feedback</span>
                      </div>
                      <Textarea
                        placeholder="Share your feedback on this consolidation. The AI will learn from your input..."
                        value={feedback[consolidation.id] || ''}
                        onChange={(e) => setFeedback({ ...feedback, [consolidation.id]: e.target.value })}
                        className="bg-muted/30"
                      />
                      <p className="text-xs text-muted-foreground mt-2">
                        Your feedback helps improve future recommendations. Be specific about what works and what doesn't.
                      </p>
                    </div>

                    {/* Action Footer */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Delivery: {consolidation.deliveryStart} - {consolidation.deliveryEnd}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Button 
                          variant="outline" 
                          className="gap-2 text-destructive border-destructive/30 hover:bg-destructive/10"
                          onClick={() => handleReject(consolidation)}
                        >
                          <XCircle className="h-4 w-4" />
                          Reject
                        </Button>
                        <Button 
                          className="gap-2"
                          onClick={() => handleApprove(consolidation)}
                        >
                          <Check className="h-4 w-4" />
                          Approve & Create RFQ
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Collapsed summary */}
                {!isExpanded && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">AI Confidence</span>
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          'text-sm font-bold font-mono',
                          confidenceLevel === 'high' && 'text-emerald-400',
                          confidenceLevel === 'medium' && 'text-amber-400',
                          confidenceLevel === 'low' && 'text-slate-400'
                        )}>
                          {consolidation.confidence}%
                        </span>
                        <Badge variant="outline" className={cn(
                          'text-xs',
                          confidenceLevel === 'high' && 'text-emerald-400 border-emerald-400/30',
                          confidenceLevel === 'medium' && 'text-amber-400 border-amber-400/30',
                          confidenceLevel === 'low' && 'text-slate-400 border-slate-400/30'
                        )}>
                          {confidenceLevel === 'high' ? 'High' : confidenceLevel === 'medium' ? 'Medium' : 'Low'}
                        </Badge>
                      </div>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className={cn('h-2 rounded-full transition-all', getConfidenceColor(consolidation.confidence))}
                        style={{ width: `${consolidation.confidence}%` }}
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Sticky Bottom Action Bar */}
      {selectedIds.size > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur border-t border-border p-4 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-primary/10 text-primary px-3 py-1.5">
                {selectedIds.size}
              </Badge>
              <span className="text-sm font-medium">Groups selected</span>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => setSelectedIds(new Set())}
              >
                Dismiss All
              </Button>
              <Button 
                className="gap-2 bg-primary hover:bg-primary/90"
                onClick={handleBulkApprove}
              >
                <Check className="h-4 w-4" />
                Create RFQ for Selected ({selectedIds.size})
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
