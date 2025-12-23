import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Zap,
  FileText,
  Clock,
  AlertTriangle,
  Search,
  Plus,
  Upload,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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

// Mock rules data
const MOCK_RULES = [
  {
    id: 'RULE-1042',
    name: 'Auto-Approve Low Value',
    condition: 'Total_Amount < $5,000',
    action: 'Set Status to "Approved"',
    impact: 'High',
    status: true,
    lastModifiedBy: 'Sarah Jenkins',
    lastModifiedAt: '2 hours ago',
    category: 'Approval',
  },
  {
    id: 'RULE-892',
    name: 'Flag New Vendors',
    condition: 'Vendor.IsNew == true',
    action: 'Add Flag "Risk Review"',
    impact: 'Medium',
    status: true,
    lastModifiedBy: 'Mike Thompson',
    lastModifiedAt: 'Yesterday',
    category: 'Risk',
  },
  {
    id: 'RULE-551',
    name: 'IT Hardware Consolidation',
    condition: "Category == 'Hardware'",
    action: 'Suggest Bundle "Q3 Hardware"',
    impact: 'Low',
    status: false,
    lastModifiedBy: 'Alex Morgan',
    lastModifiedAt: '3 days ago',
    category: 'Consolidation',
  },
  {
    id: 'RULE-339',
    name: 'Force Audit on Consulting',
    condition: "Category == 'Consulting'",
    action: 'Require "Legal Review"',
    impact: 'Medium',
    status: true,
    lastModifiedBy: 'Sarah Jenkins',
    lastModifiedAt: '1 week ago',
    category: 'Audit',
  },
];

type RuleItem = (typeof MOCK_RULES)[0];

export default function RulesEngine() {
  const navigate = useNavigate();
  const { hasPermission } = useAuth();
  const [rules, setRules] = useState<RuleItem[]>(MOCK_RULES);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [impactFilter, setImpactFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const isAdmin = hasPermission(['admin']);

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
          <p className="text-muted-foreground">You need administrator privileges to access the Rules Engine.</p>
        </div>
      </div>
    );
  }

  const stats = {
    activeRules: rules.filter(r => r.status).length,
    draftRules: 8,
    recentlyModified: 12,
    auditFlags: 3,
  };

  const toggleRuleStatus = (ruleId: string) => {
    setRules(rules.map(rule => 
      rule.id === ruleId ? { ...rule, status: !rule.status } : rule
    ));
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'High':
        return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
      case 'Low':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const filteredRules = rules.filter(rule => {
    const matchesSearch = rule.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         rule.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         rule.condition.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || rule.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'active' && rule.status) ||
                         (statusFilter === 'inactive' && !rule.status);
    const matchesImpact = impactFilter === 'all' || rule.impact === impactFilter;
    
    return matchesSearch && matchesCategory && matchesStatus && matchesImpact;
  });

  const totalRules = 142;
  const totalPages = Math.ceil(totalRules / 10);

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>Home</span>
        <span>/</span>
        <span>Settings</span>
        <span>/</span>
        <span className="text-foreground font-medium">Rules Engine</span>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Rules Engine</h1>
          <p className="text-muted-foreground">
            Manage automated decision logic for procurement requisitions. Control approval thresholds, consolidation criteria, and risk alerts.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button onClick={() => navigate('/rules-engine/new')}>
            <Plus className="mr-2 h-4 w-4" />
            Create New Rule
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Rules</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-bold">{stats.activeRules}</p>
                  <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-xs">
                    +2%
                  </Badge>
                </div>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Draft Rules</p>
                <p className="text-2xl font-bold">{stats.draftRules}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <FileText className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Recently Modified</p>
                <p className="text-2xl font-bold">{stats.recentlyModified}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <Clock className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Audit Flags</p>
                <p className="text-2xl font-bold">{stats.auditFlags}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="sm:col-span-1">
          <label className="text-sm font-medium text-muted-foreground mb-1.5 block">Search Rules</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, ID, or logic criteria..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground mb-1.5 block">Category</label>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Approval">Approval</SelectItem>
              <SelectItem value="Risk">Risk</SelectItem>
              <SelectItem value="Consolidation">Consolidation</SelectItem>
              <SelectItem value="Audit">Audit</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground mb-1.5 block">Status</label>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Any Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground mb-1.5 block">Impact</label>
          <Select value={impactFilter} onValueChange={setImpactFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Any Impact" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Impact</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Rules Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[280px]">RULE NAME & ID</TableHead>
              <TableHead className="w-[280px]">LOGIC SUMMARY</TableHead>
              <TableHead>IMPACT</TableHead>
              <TableHead>STATUS</TableHead>
              <TableHead>LAST MODIFIED</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRules.map((rule) => (
              <TableRow key={rule.id} className="group">
                <TableCell>
                  <div>
                    <p className="font-medium">{rule.name}</p>
                    <p className="text-xs text-muted-foreground font-mono">#{rule.id}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-muted text-xs font-mono px-1.5">IF</Badge>
                      <span className="text-sm font-mono text-muted-foreground">{rule.condition}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-primary/10 text-primary text-xs font-mono px-1.5">THEN</Badge>
                      <span className="text-sm">{rule.action}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn('font-medium', getImpactColor(rule.impact))}>
                    • {rule.impact}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Switch
                    checked={rule.status}
                    onCheckedChange={() => toggleRuleStatus(rule.id)}
                    className="data-[state=checked]:bg-primary"
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="text-xs bg-muted">
                        {rule.lastModifiedBy.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{rule.lastModifiedBy}</p>
                      <p className="text-xs text-muted-foreground">{rule.lastModifiedAt}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover">
                      <DropdownMenuItem>Edit Rule</DropdownMenuItem>
                      <DropdownMenuItem>Duplicate</DropdownMenuItem>
                      <DropdownMenuItem>View History</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium">1-{filteredRules.length}</span> of <span className="font-medium">{totalRules}</span> rules
        </p>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          {[1, 2, 3].map((page) => (
            <Button
              key={page}
              variant={currentPage === page ? 'default' : 'outline'}
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </Button>
          ))}
          <span className="px-2 text-muted-foreground">...</span>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
