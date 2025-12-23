import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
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
  Wrench,
  HelpCircle,
  Package,
  ShieldCheck,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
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
import { cn } from '@/lib/utils';

// Mock consolidation data matching the screenshot design
const MOCK_CONSOLIDATIONS = [
  {
    id: 'CG-4921',
    name: 'Stainless Steel Bolts (12mm)',
    icon: Settings2,
    iconBg: 'bg-blue-500/20',
    iconColor: 'text-blue-400',
    plants: 3,
    quantity: '15,000',
    savings: 12400,
    confidence: 94,
    category: 'Raw Materials',
    urgency: 'normal',
    status: 'ready',
  },
  {
    id: 'CG-4922',
    name: 'Industrial Safety Gloves (Size L)',
    icon: AlertTriangle,
    iconBg: 'bg-amber-500/20',
    iconColor: 'text-amber-400',
    plants: 2,
    quantity: '500',
    savings: 850,
    confidence: 72,
    category: 'Safety',
    urgency: 'high',
    status: 'review',
  },
  {
    id: 'CG-4923',
    name: 'Hydraulic Fluid Type B',
    icon: Beaker,
    iconBg: 'bg-slate-500/20',
    iconColor: 'text-slate-400',
    plants: 2,
    quantity: '200L',
    savings: 120,
    confidence: 65,
    category: 'Consumables',
    urgency: 'low',
    status: 'review',
  },
  {
    id: 'CG-4924',
    name: 'Electrical Cable 10AWG',
    icon: Zap,
    iconBg: 'bg-yellow-500/20',
    iconColor: 'text-yellow-400',
    plants: 4,
    quantity: '2,000m',
    savings: 3200,
    confidence: 89,
    category: 'Raw Materials',
    urgency: 'normal',
    status: 'ready',
  },
  {
    id: 'CG-4925',
    name: 'Precision Bearings (50mm)',
    icon: Settings2,
    iconBg: 'bg-purple-500/20',
    iconColor: 'text-purple-400',
    plants: 2,
    quantity: '100',
    savings: 4500,
    confidence: 91,
    category: 'Spare Parts',
    urgency: 'normal',
    status: 'ready',
  },
  {
    id: 'CG-4926',
    name: 'Industrial Lubricant 5W-40',
    icon: Package,
    iconBg: 'bg-emerald-500/20',
    iconColor: 'text-emerald-400',
    plants: 3,
    quantity: '500L',
    savings: 1800,
    confidence: 85,
    category: 'Consumables',
    urgency: 'low',
    status: 'ready',
  },
];

type ConfidenceLevel = 'high' | 'medium' | 'low';

function getConfidenceLevel(score: number): ConfidenceLevel {
  if (score >= 80) return 'high';
  if (score >= 60) return 'medium';
  return 'low';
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

  const uniqueCategories = [...new Set(MOCK_CONSOLIDATIONS.map((c) => c.category))];

  return (
    <div className="space-y-6 pb-24">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Consolidation<br />Recommendations
          </h1>
          <p className="text-muted-foreground mt-2">
            Review AI-suggested groupings to optimize procurement efficiency.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
          <Button className="gap-2 bg-primary">
            <Zap className="h-4 w-4" />
            Auto-Process High Confidence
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
      <div className="space-y-3">
        {filteredConsolidations.map((consolidation) => {
          const Icon = consolidation.icon;
          const isSelected = selectedIds.has(consolidation.id);
          const isExpanded = expandedId === consolidation.id;

          return (
            <Collapsible
              key={consolidation.id}
              open={isExpanded}
              onOpenChange={() => setExpandedId(isExpanded ? null : consolidation.id)}
            >
              <Card
                className={cn(
                  'transition-all border-border/50',
                  isSelected && 'ring-2 ring-primary bg-primary/5'
                )}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    {/* Checkbox */}
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => toggleSelection(consolidation.id)}
                      aria-label={`Select ${consolidation.name}`}
                      className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />

                    {/* Icon */}
                    <div className={cn('h-10 w-10 rounded-lg flex items-center justify-center', consolidation.iconBg)}>
                      <Icon className={cn('h-5 w-5', consolidation.iconColor)} />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{consolidation.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {consolidation.plants} Plants • Qty: {consolidation.quantity} •{' '}
                        <span className="text-emerald-400">Est. Savings: ${consolidation.savings.toLocaleString()}</span>
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                      <ConfidenceBadge score={consolidation.confidence} />
                      
                      {consolidation.status === 'ready' ? (
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          Create RFQ
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline">
                          Review
                        </Button>
                      )}

                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <ChevronDown className={cn(
                            'h-4 w-4 transition-transform',
                            isExpanded && 'rotate-180'
                          )} />
                        </Button>
                      </CollapsibleTrigger>
                    </div>
                  </div>
                </CardContent>

                <CollapsibleContent>
                  <div className="px-4 pb-4 pt-2 border-t border-border/50">
                    <div className="grid gap-4 sm:grid-cols-3 mt-4">
                      <div className="rounded-lg bg-muted/30 p-4">
                        <p className="text-xs text-muted-foreground mb-1">Category</p>
                        <p className="font-medium">{consolidation.category}</p>
                      </div>
                      <div className="rounded-lg bg-muted/30 p-4">
                        <p className="text-xs text-muted-foreground mb-1">Urgency Level</p>
                        <p className="font-medium capitalize">{consolidation.urgency}</p>
                      </div>
                      <div className="rounded-lg bg-muted/30 p-4">
                        <p className="text-xs text-muted-foreground mb-1">Group ID</p>
                        <p className="font-mono font-medium">{consolidation.id}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Link to={`/consolidations/${consolidation.id}`}>
                        <Button variant="outline" size="sm">
                          View Full Details
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10">
                        Dismiss Group
                      </Button>
                    </div>
                  </div>
                </CollapsibleContent>
              </Card>
            </Collapsible>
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
