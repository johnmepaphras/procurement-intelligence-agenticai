import { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Eye,
  MoreHorizontal,
  Factory,
  Calendar,
  Package,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

// Mock PR data
const MOCK_PRS = [
  {
    id: 'PR-2024-001',
    item: 'Industrial Servo Motor',
    description: 'High-torque servo motor for assembly line',
    quantity: 25,
    unit: 'EA',
    plant: 'PLANT-A',
    plantName: 'Chicago Manufacturing',
    category: 'Electrical Components',
    deliveryDate: '2024-02-15',
    requestedBy: 'John Smith',
    createdAt: '2024-01-10',
    status: 'new',
    estimatedValue: 12500,
  },
  {
    id: 'PR-2024-002',
    item: 'Steel Sheet 4x8',
    description: 'Cold-rolled steel sheets, 16 gauge',
    quantity: 500,
    unit: 'SHT',
    plant: 'PLANT-B',
    plantName: 'Detroit Operations',
    category: 'Raw Materials',
    deliveryDate: '2024-02-20',
    requestedBy: 'Sarah Johnson',
    createdAt: '2024-01-11',
    status: 'under_analysis',
    estimatedValue: 45000,
  },
  {
    id: 'PR-2024-003',
    item: 'Pneumatic Cylinder',
    description: 'Double-acting pneumatic cylinder, 100mm bore',
    quantity: 50,
    unit: 'EA',
    plant: 'PLANT-A',
    plantName: 'Chicago Manufacturing',
    category: 'Mechanical Components',
    deliveryDate: '2024-02-18',
    requestedBy: 'Mike Chen',
    createdAt: '2024-01-12',
    status: 'consolidated',
    estimatedValue: 8500,
  },
  {
    id: 'PR-2024-004',
    item: 'Industrial Lubricant',
    description: 'Synthetic lubricant for high-speed machinery',
    quantity: 200,
    unit: 'GAL',
    plant: 'PLANT-C',
    plantName: 'Houston Facility',
    category: 'Consumables',
    deliveryDate: '2024-02-25',
    requestedBy: 'Lisa Wang',
    createdAt: '2024-01-13',
    status: 'new',
    estimatedValue: 6800,
  },
  {
    id: 'PR-2024-005',
    item: 'PLC Controller',
    description: 'Programmable logic controller, 24 I/O',
    quantity: 10,
    unit: 'EA',
    plant: 'PLANT-B',
    plantName: 'Detroit Operations',
    category: 'Electrical Components',
    deliveryDate: '2024-02-22',
    requestedBy: 'David Brown',
    createdAt: '2024-01-14',
    status: 'under_analysis',
    estimatedValue: 15000,
  },
  {
    id: 'PR-2024-006',
    item: 'Conveyor Belt',
    description: 'Heavy-duty conveyor belt, 24" width',
    quantity: 100,
    unit: 'FT',
    plant: 'PLANT-A',
    plantName: 'Chicago Manufacturing',
    category: 'Mechanical Components',
    deliveryDate: '2024-03-01',
    requestedBy: 'Emily Davis',
    createdAt: '2024-01-15',
    status: 'new',
    estimatedValue: 22000,
  },
];

type PRStatus = 'new' | 'under_analysis' | 'consolidated' | 'excluded';

const STATUS_CONFIG: Record<PRStatus, { label: string; class: string }> = {
  new: { label: 'New', class: 'bg-status-new/10 text-status-new' },
  under_analysis: { label: 'Under Analysis', class: 'bg-status-pending/10 text-status-pending' },
  consolidated: { label: 'Consolidated', class: 'bg-status-consolidated/10 text-status-consolidated' },
  excluded: { label: 'Excluded', class: 'bg-muted text-muted-foreground' },
};

export default function Requisitions() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [plantFilter, setPlantFilter] = useState<string>('all');

  const filteredPRs = MOCK_PRS.filter((pr) => {
    const matchesSearch =
      pr.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pr.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pr.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || pr.status === statusFilter;
    const matchesPlant = plantFilter === 'all' || pr.plant === plantFilter;
    return matchesSearch && matchesStatus && matchesPlant;
  });

  const uniquePlants = [...new Set(MOCK_PRS.map((pr) => pr.plant))];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Purchase Requisitions</h1>
          <p className="text-muted-foreground">
            View and track PRs from all plants
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by PR number, item, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[160px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="under_analysis">Under Analysis</SelectItem>
                  <SelectItem value="consolidated">Consolidated</SelectItem>
                </SelectContent>
              </Select>
              <Select value={plantFilter} onValueChange={setPlantFilter}>
                <SelectTrigger className="w-[160px]">
                  <Factory className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Plant" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  <SelectItem value="all">All Plants</SelectItem>
                  {uniquePlants.map((plant) => (
                    <SelectItem key={plant} value={plant}>
                      {plant}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* PR Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-status-new/10">
                <Package className="h-5 w-5 text-status-new" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {MOCK_PRS.filter((pr) => pr.status === 'new').length}
                </p>
                <p className="text-sm text-muted-foreground">New PRs</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-status-pending/10">
                <Package className="h-5 w-5 text-status-pending" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {MOCK_PRS.filter((pr) => pr.status === 'under_analysis').length}
                </p>
                <p className="text-sm text-muted-foreground">Under Analysis</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-status-consolidated/10">
                <Package className="h-5 w-5 text-status-consolidated" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {MOCK_PRS.filter((pr) => pr.status === 'consolidated').length}
                </p>
                <p className="text-sm text-muted-foreground">Consolidated</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  ${(MOCK_PRS.reduce((sum, pr) => sum + pr.estimatedValue, 0) / 1000).toFixed(0)}K
                </p>
                <p className="text-sm text-muted-foreground">Total Value</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* PR Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Requisitions</CardTitle>
          <CardDescription>
            Showing {filteredPRs.length} of {MOCK_PRS.length} purchase requisitions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>PR Number</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Plant</TableHead>
                  <TableHead className="text-right">Qty</TableHead>
                  <TableHead className="text-right">Value</TableHead>
                  <TableHead>Delivery Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPRs.map((pr) => (
                  <TableRow key={pr.id}>
                    <TableCell className="font-mono text-sm font-medium">
                      {pr.id}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{pr.item}</p>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {pr.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{pr.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Factory className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{pr.plant}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      {pr.quantity} {pr.unit}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      ${pr.estimatedValue.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{pr.deliveryDate}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={STATUS_CONFIG[pr.status as PRStatus].class}
                      >
                        {STATUS_CONFIG[pr.status as PRStatus].label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-popover">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>View Consolidation</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
