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
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

// Mock consolidation data with full details
const MOCK_CONSOLIDATIONS = [
  {
    id: 'CG-001',
    name: 'Electrical Components Batch',
    icon: Zap,
    iconBg: 'bg-blue-500/20',
    iconColor: 'text-blue-400',
    plants: 2,
    quantity: '85',
    totalValue: 45000,
    savings: 5400,
    confidence: 92,
    category: 'Electrical',
    urgency: 'normal',
    status: 'ready',
    deliveryStart: '2024-02-15',
    deliveryEnd: '2024-02-22',
    prs: [
      { id: 'PR-2024-001', item: 'Industrial Servo Motor', plant: 'PLANT-A', value: 12500 },
      { id: 'PR-2024-005', item: 'PLC Controller', plant: 'PLANT-B', value: 15000 },
      { id: 'PR-2024-007', item: 'Variable Frequency Drive', plant: 'PLANT-A', value: 17500 },
    ],
    rationale: [
      { type: 'vendor', label: 'Vendor Capability', score: 95, description: 'All items can be sourced from 3 common vendors: Siemens, ABB, Schneider Electric' },
      { type: 'category', label: 'Category Match', score: 100, description: 'Items belong to the same category: Electrical Components' },
      { type: 'delivery', label: 'Delivery Alignment', score: 88, description: 'Delivery dates are within a 7-day window, allowing consolidated shipping' },
    ],
    suggestedVendors: ['Siemens AG', 'ABB Ltd', 'Schneider Electric'],
  },
  {
    id: 'CG-002',
    name: 'Raw Materials Q1',
    icon: Package,
    iconBg: 'bg-amber-500/20',
    iconColor: 'text-amber-400',
    plants: 3,
    quantity: '1,000',
    totalValue: 128000,
    savings: 15360,
    confidence: 87,
    category: 'Raw Materials',
    urgency: 'high',
    status: 'review',
    deliveryStart: '2024-02-20',
    deliveryEnd: '2024-02-28',
    prs: [
      { id: 'PR-2024-002', item: 'Steel Sheet 4x8', plant: 'PLANT-B', value: 45000 },
      { id: 'PR-2024-008', item: 'Aluminum Extrusion', plant: 'PLANT-A', value: 38000 },
      { id: 'PR-2024-009', item: 'Steel Tubing', plant: 'PLANT-C', value: 45000 },
    ],
    rationale: [
      { type: 'vendor', label: 'Vendor Capability', score: 85, description: 'Historical data shows 85% of these items sourced from ArcelorMittal and Alcoa' },
      { type: 'category', label: 'Category Match', score: 100, description: 'All items classified as Raw Materials - Metals' },
      { type: 'delivery', label: 'Delivery Alignment', score: 78, description: 'Delivery window spans 8 days - acceptable for consolidation' },
    ],
    suggestedVendors: ['ArcelorMittal', 'Alcoa Corporation', 'Nucor Steel'],
  },
  {
    id: 'CG-003',
    name: 'Industrial Safety Gloves (Size L)',
    icon: AlertTriangle,
    iconBg: 'bg-orange-500/20',
    iconColor: 'text-orange-400',
    plants: 2,
    quantity: '500',
    totalValue: 8500,
    savings: 850,
    confidence: 72,
    category: 'Safety',
    urgency: 'high',
    status: 'review',
    deliveryStart: '2024-02-18',
    deliveryEnd: '2024-02-25',
    prs: [
      { id: 'PR-2024-010', item: 'Safety Gloves Large', plant: 'PLANT-A', value: 4500 },
      { id: 'PR-2024-011', item: 'Safety Gloves Large', plant: 'PLANT-C', value: 4000 },
    ],
    rationale: [
      { type: 'vendor', label: 'Vendor Capability', score: 70, description: 'Limited vendor options for specific safety certifications' },
      { type: 'category', label: 'Category Match', score: 100, description: 'All items are PPE safety equipment' },
      { type: 'delivery', label: 'Delivery Alignment', score: 65, description: 'Delivery dates span 7 days' },
    ],
    suggestedVendors: ['3M Safety', 'Honeywell Safety'],
  },
  {
    id: 'CG-004',
    name: 'Hydraulic Fluid Type B',
    icon: Beaker,
    iconBg: 'bg-slate-500/20',
    iconColor: 'text-slate-400',
    plants: 2,
    quantity: '200L',
    totalValue: 2400,
    savings: 120,
    confidence: 65,
    category: 'Consumables',
    urgency: 'low',
    status: 'review',
    deliveryStart: '2024-03-01',
    deliveryEnd: '2024-03-10',
    prs: [
      { id: 'PR-2024-012', item: 'Hydraulic Fluid 10W', plant: 'PLANT-B', value: 1200 },
      { id: 'PR-2024-013', item: 'Hydraulic Fluid 10W', plant: 'PLANT-D', value: 1200 },
    ],
    rationale: [
      { type: 'vendor', label: 'Vendor Capability', score: 60, description: 'Multiple vendors available, price comparison recommended' },
      { type: 'category', label: 'Category Match', score: 100, description: 'Same product type across locations' },
      { type: 'delivery', label: 'Delivery Alignment', score: 55, description: 'Delivery window of 9 days may affect shipping costs' },
    ],
    suggestedVendors: ['Shell Lubricants', 'Mobil Industrial'],
  },
  {
    id: 'CG-005',
    name: 'Stainless Steel Bolts (12mm)',
    icon: Settings2,
    iconBg: 'bg-blue-500/20',
    iconColor: 'text-blue-400',
    plants: 3,
    quantity: '15,000',
    totalValue: 24800,
    savings: 12400,
    confidence: 94,
    category: 'Raw Materials',
    urgency: 'normal',
    status: 'ready',
    deliveryStart: '2024-02-10',
    deliveryEnd: '2024-02-15',
    prs: [
      { id: 'PR-2024-014', item: 'SS Bolts M12x50', plant: 'PLANT-A', value: 8500 },
      { id: 'PR-2024-015', item: 'SS Bolts M12x50', plant: 'PLANT-B', value: 9300 },
      { id: 'PR-2024-016', item: 'SS Bolts M12x75', plant: 'PLANT-C', value: 7000 },
    ],
    rationale: [
      { type: 'vendor', label: 'Vendor Capability', score: 98, description: 'Standard fasteners available from 5+ approved vendors' },
      { type: 'category', label: 'Category Match', score: 100, description: 'All items are stainless steel fasteners' },
      { type: 'delivery', label: 'Delivery Alignment', score: 92, description: 'Delivery dates within 5-day window - optimal for consolidation' },
    ],
    suggestedVendors: ['Fastenal', 'Grainger', 'McMaster-Carr'],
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

function ConfidenceBadge({ score }: { score: number }) {
  const level = getConfidenceLevel(score);
  
  return (
    <Badge
      variant="outline"
      className={cn(
        'gap-1.5 font-medium border-0 px-3 py-1',
        level === 'high' && 'bg-emerald-500/10 text-emerald-400',
        level === 'medium' && 'bg-amber-500/10 text-amber-400',
        level === 'low' && 'bg-slate-500/10 text-slate-400'
      )}
    >
      {level === 'high' && <ShieldCheck className="h-3.5 w-3.5" />}
      {level === 'medium' && <AlertTriangle className="h-3.5 w-3.5" />}
      {level === 'low' && <HelpCircle className="h-3.5 w-3.5" />}
      {score}% Confidence
    </Badge>
  );
}

interface FilterChip {
  key: string;
  label: string;
  value: string;
}

export default function Consolidations() {
  const [plantFilter, setPlantFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('Raw Materials');
  const [confidenceFilter, setConfidenceFilter] = useState<string>('>70%');
  const [urgencyFilter, setUrgencyFilter] = useState<string>('all');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, string>>({});

  // Calculate KPI values
  const totalGroups = MOCK_CONSOLIDATIONS.length;
  const totalSavings = MOCK_CONSOLIDATIONS.reduce((sum, c) => sum + c.savings, 0);
  const avgConfidence = Math.round(
    MOCK_CONSOLIDATIONS.reduce((sum, c) => sum + c.confidence, 0) / totalGroups
  );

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
    return MOCK_CONSOLIDATIONS.filter((c) => {
      const matchesCategory = categoryFilter === 'all' || c.category === categoryFilter;
      const matchesConfidence = 
        confidenceFilter === 'all' || 
        (confidenceFilter === '>70%' && c.confidence > 70) ||
        (confidenceFilter === '>80%' && c.confidence > 80) ||
        (confidenceFilter === '>90%' && c.confidence > 90);
      const matchesUrgency = urgencyFilter === 'all' || c.urgency === urgencyFilter;
      return matchesCategory && matchesConfidence && matchesUrgency;
    });
  }, [categoryFilter, confidenceFilter, urgencyFilter]);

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
      return { label: 'Ready for Review', class: 'text-primary border-primary/30' };
    }
    return { label: 'Needs Review', class: 'text-amber-500 border-amber-500/30' };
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
            <SelectItem value="Berlin">Berlin</SelectItem>
            <SelectItem value="Houston">Houston</SelectItem>
          </SelectContent>
        </Select>

        {/* Active Category Filter Chip */}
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
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                        <span>{consolidation.prs.length} PRs</span>
                        <span>•</span>
                        <span>${consolidation.totalValue.toLocaleString()}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Factory className="h-3.5 w-3.5" />
                          {consolidation.plants} Plants
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={cn('font-medium', statusConfig.class)}>
                      {statusConfig.label}
                    </Badge>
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

                {/* AI Confidence Bar */}
                <div className="mt-5">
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

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="mt-6 space-y-6">
                    {/* AI Rationale Section */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Brain className="h-4 w-4 text-primary" />
                        <span className="font-semibold">AI Rationale</span>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="h-3.5 w-3.5 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs">
                              These are the reasons why the AI grouped these PRs together.
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-3">
                        {consolidation.rationale.map((item, idx) => (
                          <div key={idx} className="rounded-lg border bg-muted/30 p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                {item.type === 'vendor' && <Zap className="h-4 w-4 text-muted-foreground" />}
                                {item.type === 'category' && <Layers className="h-4 w-4 text-muted-foreground" />}
                                {item.type === 'delivery' && <Calendar className="h-4 w-4 text-muted-foreground" />}
                                <span className="font-medium text-sm">{item.label}</span>
                              </div>
                              <span className="font-mono text-sm font-bold">{item.score}%</span>
                            </div>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Included Purchase Requisitions */}
                    <div>
                      <h4 className="font-semibold mb-3">Included Purchase Requisitions</h4>
                      <div className="rounded-lg border divide-y">
                        {consolidation.prs.map((pr) => (
                          <div key={pr.id} className="flex items-center justify-between p-4">
                            <div className="flex items-center gap-4">
                              <span className="font-mono text-sm font-medium">{pr.id}</span>
                              <span className="text-sm">{pr.item}</span>
                            </div>
                            <div className="flex items-center gap-6 text-sm">
                              <span className="flex items-center gap-1.5 text-muted-foreground">
                                <Factory className="h-3.5 w-3.5" />
                                {pr.plant}
                              </span>
                              <span className="font-mono">${pr.value.toLocaleString()}</span>
                              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                                Exclude
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Suggested Vendors */}
                    <div>
                      <h4 className="font-semibold mb-3">Suggested Vendors</h4>
                      <div className="flex flex-wrap gap-2">
                        {consolidation.suggestedVendors.map((vendor) => (
                          <Badge key={vendor} variant="outline" className="bg-muted/30">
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
                        <Button variant="outline" className="gap-2 text-destructive border-destructive/30 hover:bg-destructive/10">
                          <XCircle className="h-4 w-4" />
                          Reject
                        </Button>
                        <Button className="gap-2">
                          <Check className="h-4 w-4" />
                          Approve & Create RFQ
                        </Button>
                      </div>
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
              <Button className="gap-2 bg-primary hover:bg-primary/90">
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
