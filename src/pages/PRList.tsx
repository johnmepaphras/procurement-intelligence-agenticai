import { useState, useMemo } from 'react';
import {
  Search,
  Download,
  Upload,
  Plus,
  X,
  SlidersHorizontal,
  Sparkles,
  Check,
  Settings2,
  Wrench,
  Beaker,
  Zap,
  Package,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from '@/components/ui/pagination';
import { cn } from '@/lib/utils';

// Mock PR data matching the screenshot design
const MOCK_PRS = [
  {
    id: 'PR-1024',
    item: 'Industrial Ball Bearings',
    icon: Settings2,
    quantity: 500,
    unit: 'units',
    plant: 'Austin, TX',
    deliveryDate: 'Oct 12, 2023',
    category: 'MRO',
    status: 'new',
    hasAI: false,
  },
  {
    id: 'PR-1025',
    item: 'Lubricant 5W-30',
    icon: Beaker,
    quantity: 200,
    unit: 'L',
    plant: 'Berlin, DE',
    deliveryDate: 'Oct 15, 2023',
    category: 'Consumables',
    status: 'under_analysis',
    hasAI: true,
  },
  {
    id: 'PR-1027',
    item: 'Lubricant 10W-40',
    icon: Beaker,
    quantity: 500,
    unit: 'L',
    plant: 'Berlin, DE',
    deliveryDate: 'Oct 15, 2023',
    category: 'Consumables',
    status: 'under_analysis',
    hasAI: true,
  },
  {
    id: 'PR-1026',
    item: 'Safety Gloves (L)',
    icon: Wrench,
    quantity: 100,
    unit: 'prs',
    plant: 'Austin, TX',
    deliveryDate: 'Oct 20, 2023',
    category: 'Safety',
    status: 'consolidated',
    hasAI: false,
  },
  {
    id: 'PR-1028',
    item: 'Circuit Breaker 20A',
    icon: Zap,
    quantity: 50,
    unit: 'units',
    plant: 'Seattle, WA',
    deliveryDate: 'Oct 22, 2023',
    category: 'MRO',
    status: 'new',
    hasAI: false,
  },
  {
    id: 'PR-1029',
    item: 'Hydraulic Pump Seal Kit',
    icon: Package,
    quantity: 12,
    unit: 'kits',
    plant: 'Houston, TX',
    deliveryDate: 'Oct 25, 2023',
    category: 'Spare Parts',
    status: 'new',
    hasAI: false,
  },
];

type PRStatus = 'new' | 'under_analysis' | 'consolidated' | 'excluded';

const STATUS_CONFIG: Record<PRStatus, { label: string; variant: 'new' | 'analysis' | 'consolidated' }> = {
  new: { label: 'New', variant: 'new' },
  under_analysis: { label: 'Under Analysis', variant: 'analysis' },
  consolidated: { label: 'Consolidated', variant: 'consolidated' },
  excluded: { label: 'Excluded', variant: 'new' },
};

interface FilterChip {
  key: string;
  label: string;
  value: string;
}

export default function PRList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [plantFilter, setPlantFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('MRO');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(['PR-1025', 'PR-1027']));
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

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

  const filteredPRs = useMemo(() => {
    return MOCK_PRS.filter((pr) => {
      const matchesSearch =
        pr.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pr.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pr.plant.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || pr.status === statusFilter;
      const matchesPlant = plantFilter === 'all' || pr.plant === plantFilter;
      const matchesCategory = categoryFilter === 'all' || pr.category === categoryFilter;
      return matchesSearch && matchesStatus && matchesPlant && matchesCategory;
    });
  }, [searchQuery, statusFilter, plantFilter, categoryFilter]);

  const uniquePlants = [...new Set(MOCK_PRS.map((pr) => pr.plant))];
  const uniqueCategories = [...new Set(MOCK_PRS.map((pr) => pr.category))];

  const totalItems = 1240; // Mock total
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const toggleSelection = (id: string) => {
    const newSelection = new Set(selectedIds);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    setSelectedIds(newSelection);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredPRs.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredPRs.map(pr => pr.id)));
    }
  };

  const StatusBadge = ({ status }: { status: PRStatus }) => {
    const config = STATUS_CONFIG[status];
    
    return (
      <Badge
        variant="outline"
        className={cn(
          'gap-1.5 font-medium border-0',
          config.variant === 'new' && 'bg-blue-500/10 text-blue-400',
          config.variant === 'analysis' && 'bg-amber-500/10 text-amber-400',
          config.variant === 'consolidated' && 'bg-emerald-500/10 text-emerald-400'
        )}
      >
        {config.variant === 'consolidated' ? (
          <Check className="h-3 w-3" />
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
        )}
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Purchase Requisitions</h1>
          <p className="text-muted-foreground mt-1">
            Overview of {totalItems.toLocaleString()} active requests across 5 plants
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Upload className="h-4 w-4" />
            Import CSV
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create New PR
          </Button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[280px] max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by ID, Description, or Plant..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-muted/50"
            />
          </div>

          {/* Filter Dropdowns */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[130px] bg-muted/50">
              <SelectValue placeholder="Status: All" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              <SelectItem value="all">Status: All</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="under_analysis">Under Analysis</SelectItem>
              <SelectItem value="consolidated">Consolidated</SelectItem>
            </SelectContent>
          </Select>

          <Select value={plantFilter} onValueChange={setPlantFilter}>
            <SelectTrigger className="w-[130px] bg-muted/50">
              <SelectValue placeholder="Plant: All" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              <SelectItem value="all">Plant: All</SelectItem>
              {uniquePlants.map((plant) => (
                <SelectItem key={plant} value={plant}>
                  {plant}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Active Filter Chips */}
          {activeFilters.map((filter) => (
            <Badge
              key={filter.key}
              variant="secondary"
              className="gap-1.5 py-1.5 px-3 bg-muted hover:bg-muted"
            >
              {filter.label}: {filter.value}
              <button
                onClick={() => removeFilter(filter.key)}
                className="ml-1 rounded-full hover:bg-foreground/10 p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}

          <Button variant="outline" size="sm" className="gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            More Filters
          </Button>

          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>

        {/* Consolidate Action */}
        {selectedIds.size > 0 && (
          <div>
            <Button variant="outline" className="gap-2 text-primary border-primary/50 hover:bg-primary/10">
              <Sparkles className="h-4 w-4" />
              Consolidate ({selectedIds.size})
            </Button>
          </div>
        )}
      </div>

      {/* PR Table */}
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedIds.size === filteredPRs.length && filteredPRs.length > 0}
                  onCheckedChange={toggleSelectAll}
                  aria-label="Select all"
                />
              </TableHead>
              <TableHead className="font-semibold text-muted-foreground">PR ID</TableHead>
              <TableHead className="font-semibold text-muted-foreground">ITEM DESCRIPTION</TableHead>
              <TableHead className="font-semibold text-muted-foreground">QUANTITY</TableHead>
              <TableHead className="font-semibold text-muted-foreground">PLANT</TableHead>
              <TableHead className="font-semibold text-muted-foreground">DELIVERY DATE</TableHead>
              <TableHead className="font-semibold text-muted-foreground">CATEGORY</TableHead>
              <TableHead className="font-semibold text-muted-foreground">STATUS</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPRs.map((pr) => {
              const Icon = pr.icon;
              const isSelected = selectedIds.has(pr.id);
              
              return (
                <TableRow
                  key={pr.id}
                  data-state={isSelected ? 'selected' : undefined}
                  className={cn(
                    'transition-colors',
                    isSelected && 'bg-primary/5'
                  )}
                >
                  <TableCell>
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => toggleSelection(pr.id)}
                      aria-label={`Select ${pr.id}`}
                    />
                  </TableCell>
                  <TableCell className="font-mono font-medium">
                    {pr.id}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-muted">
                        <Icon className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <span className="font-medium">{pr.item}</span>
                      {pr.hasAI && (
                        <Sparkles className="h-4 w-4 text-violet-400" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {pr.quantity} {pr.unit}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {pr.plant}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {pr.deliveryDate}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-muted/50 font-normal">
                      {pr.category}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={pr.status as PRStatus} />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">1</span> to{' '}
          <span className="font-medium text-foreground">{filteredPRs.length}</span> of{' '}
          <span className="font-medium text-foreground">{totalItems.toLocaleString()}</span> results
        </p>
        
        <Pagination>
          <PaginationContent className="gap-1">
            <PaginationItem>
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </PaginationItem>
            
            {[1, 2, 3].map((page) => (
              <PaginationItem key={page}>
                <PaginationLink
                  onClick={() => setCurrentPage(page)}
                  isActive={currentPage === page}
                  className={cn(
                    'h-9 w-9',
                    currentPage === page && 'bg-primary text-primary-foreground hover:bg-primary/90'
                  )}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
            
            <PaginationItem>
              <span className="px-2 text-muted-foreground">...</span>
            </PaginationItem>
            
            <PaginationItem>
              <PaginationLink
                onClick={() => setCurrentPage(totalPages)}
                className="h-9 w-9"
              >
                {totalPages}
              </PaginationLink>
            </PaginationItem>
            
            <PaginationItem>
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
