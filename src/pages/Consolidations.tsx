import { useState } from 'react';
import {
  Layers,
  Brain,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronRight,
  Factory,
  Calendar,
  AlertTriangle,
  MessageSquare,
  Info,
  Zap,
  GitMerge,
  GitBranch,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

// Mock consolidation data
const MOCK_CONSOLIDATIONS = [
  {
    id: 'CG-001',
    name: 'Electrical Components Batch',
    status: 'pending',
    confidenceScore: 92,
    totalValue: 45000,
    affectedPlants: ['PLANT-A', 'PLANT-B'],
    deliveryWindowStart: '2024-02-15',
    deliveryWindowEnd: '2024-02-22',
    createdAt: '2024-01-15',
    approvalRequired: false,
    prs: [
      { id: 'PR-2024-001', item: 'Industrial Servo Motor', quantity: 25, plant: 'PLANT-A', value: 12500 },
      { id: 'PR-2024-005', item: 'PLC Controller', quantity: 10, plant: 'PLANT-B', value: 15000 },
      { id: 'PR-2024-007', item: 'Variable Frequency Drive', quantity: 15, plant: 'PLANT-A', value: 17500 },
    ],
    rationale: [
      {
        type: 'vendor_overlap',
        description: 'All items can be sourced from 3 common vendors: Siemens, ABB, Schneider Electric',
        confidence: 95,
      },
      {
        type: 'category_match',
        description: 'Items belong to the same category: Electrical Components',
        confidence: 100,
      },
      {
        type: 'delivery_alignment',
        description: 'Delivery dates are within a 7-day window, allowing consolidated shipping',
        confidence: 88,
      },
    ],
    suggestedVendors: ['Siemens AG', 'ABB Ltd', 'Schneider Electric'],
  },
  {
    id: 'CG-002',
    name: 'Raw Materials Q1',
    status: 'pending',
    confidenceScore: 87,
    totalValue: 128000,
    affectedPlants: ['PLANT-A', 'PLANT-B', 'PLANT-C'],
    deliveryWindowStart: '2024-02-20',
    deliveryWindowEnd: '2024-02-28',
    createdAt: '2024-01-14',
    approvalRequired: true,
    prs: [
      { id: 'PR-2024-002', item: 'Steel Sheet 4x8', quantity: 500, plant: 'PLANT-B', value: 45000 },
      { id: 'PR-2024-008', item: 'Aluminum Extrusion', quantity: 300, plant: 'PLANT-A', value: 38000 },
      { id: 'PR-2024-009', item: 'Steel Tubing', quantity: 200, plant: 'PLANT-C', value: 45000 },
    ],
    rationale: [
      {
        type: 'vendor_overlap',
        description: 'Historical data shows 85% of these items sourced from ArcelorMittal and Alcoa',
        confidence: 85,
      },
      {
        type: 'historical_pattern',
        description: 'Similar consolidation approved in Q4 2023 with 12% cost savings',
        confidence: 90,
      },
      {
        type: 'category_match',
        description: 'All items classified as Raw Materials - Metals',
        confidence: 100,
      },
    ],
    suggestedVendors: ['ArcelorMittal', 'Alcoa Corporation', 'Nucor Steel'],
  },
  {
    id: 'CG-003',
    name: 'Packaging Supplies',
    status: 'approved',
    confidenceScore: 78,
    totalValue: 22000,
    affectedPlants: ['PLANT-C'],
    deliveryWindowStart: '2024-02-25',
    deliveryWindowEnd: '2024-03-01',
    createdAt: '2024-01-13',
    approvalRequired: false,
    approvedBy: 'Emily Johnson',
    approvedAt: '2024-01-14',
    prs: [
      { id: 'PR-2024-010', item: 'Cardboard Boxes', quantity: 1000, plant: 'PLANT-C', value: 8000 },
      { id: 'PR-2024-011', item: 'Bubble Wrap', quantity: 50, plant: 'PLANT-C', value: 6000 },
      { id: 'PR-2024-012', item: 'Packing Tape', quantity: 200, plant: 'PLANT-C', value: 8000 },
    ],
    rationale: [
      {
        type: 'category_match',
        description: 'All items are packaging consumables',
        confidence: 100,
      },
      {
        type: 'delivery_alignment',
        description: 'Single plant delivery simplifies logistics',
        confidence: 85,
      },
    ],
    suggestedVendors: ['Uline', 'Packaging Corp of America'],
  },
];

const RATIONALE_ICONS: Record<string, React.ElementType> = {
  vendor_overlap: Zap,
  category_match: Layers,
  historical_pattern: Brain,
  delivery_alignment: Calendar,
  specification_similarity: Info,
};

const RATIONALE_LABELS: Record<string, string> = {
  vendor_overlap: 'Vendor Capability',
  category_match: 'Category Match',
  historical_pattern: 'Historical Pattern',
  delivery_alignment: 'Delivery Alignment',
  specification_similarity: 'Specification Match',
};

function ConfidenceIndicator({ score }: { score: number }) {
  const getLevel = (score: number) => {
    if (score >= 80) return { label: 'High', color: 'bg-success', textColor: 'text-success' };
    if (score >= 60) return { label: 'Medium', color: 'bg-warning', textColor: 'text-warning' };
    return { label: 'Low', color: 'bg-destructive', textColor: 'text-destructive' };
  };

  const level = getLevel(score);

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium">AI Confidence</span>
          <span className={cn('text-sm font-bold font-mono', level.textColor)}>{score}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-muted">
          <div
            className={cn('h-2 rounded-full transition-all', level.color)}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
      <Badge variant="outline" className={cn('font-medium', level.textColor)}>
        {level.label}
      </Badge>
    </div>
  );
}

function RationaleCard({ rationale }: { rationale: any }) {
  const Icon = RATIONALE_ICONS[rationale.type] || Info;
  const label = RATIONALE_LABELS[rationale.type] || rationale.type;

  return (
    <div className="rounded-lg border p-3 space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-primary" />
          <span className="font-medium text-sm">{label}</span>
        </div>
        <Badge variant="secondary" className="font-mono text-xs">
          {rationale.confidence}%
        </Badge>
      </div>
      <p className="text-sm text-muted-foreground">{rationale.description}</p>
    </div>
  );
}

export default function Consolidations() {
  const { canApprove, canEdit } = useAuth();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');

  const getStatusConfig = (status: string, approvalRequired: boolean) => {
    if (status === 'approved') {
      return { label: 'Approved', class: 'bg-status-approved/10 text-status-approved', icon: CheckCircle };
    }
    if (status === 'rejected') {
      return { label: 'Rejected', class: 'bg-status-rejected/10 text-status-rejected', icon: XCircle };
    }
    if (approvalRequired) {
      return { label: 'Needs Approval', class: 'bg-status-pending/10 text-status-pending', icon: AlertTriangle };
    }
    return { label: 'Ready for Review', class: 'bg-status-new/10 text-status-new', icon: Brain };
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Consolidations</h1>
          <p className="text-muted-foreground">
            Review and manage AI-generated demand consolidation recommendations
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <GitMerge className="mr-2 h-4 w-4" />
            Merge Groups
          </Button>
          <Button variant="outline">
            <GitBranch className="mr-2 h-4 w-4" />
            Split Group
          </Button>
        </div>
      </div>

      {/* Consolidation Cards */}
      <div className="space-y-4">
        {MOCK_CONSOLIDATIONS.map((consolidation) => {
          const statusConfig = getStatusConfig(consolidation.status, consolidation.approvalRequired);
          const StatusIcon = statusConfig.icon;
          const isExpanded = expandedId === consolidation.id;

          return (
            <Card key={consolidation.id} className={cn(isExpanded && 'ring-2 ring-primary')}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Layers className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">{consolidation.name}</CardTitle>
                        <span className="font-mono text-sm text-muted-foreground">
                          {consolidation.id}
                        </span>
                      </div>
                      <CardDescription className="flex items-center gap-4 mt-1">
                        <span>{consolidation.prs.length} PRs</span>
                        <span>•</span>
                        <span>${consolidation.totalValue.toLocaleString()}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Factory className="h-3 w-3" />
                          {consolidation.affectedPlants.length} Plants
                        </span>
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className={statusConfig.class}>
                      <StatusIcon className="mr-1 h-3 w-3" />
                      {statusConfig.label}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setExpandedId(isExpanded ? null : consolidation.id)}
                    >
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Confidence Score */}
                <div className="mt-4">
                  <ConfidenceIndicator score={consolidation.confidenceScore} />
                </div>
              </CardHeader>

              {isExpanded && (
                <CardContent className="space-y-6">
                  <Separator />

                  {/* AI Rationale */}
                  <div>
                    <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                      <Brain className="h-4 w-4 text-primary" />
                      AI Rationale
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="h-3 w-3 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="max-w-xs">
                            These are the reasons why the AI grouped these PRs together.
                            Review each factor to validate the recommendation.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {consolidation.rationale.map((r, idx) => (
                        <RationaleCard key={idx} rationale={r} />
                      ))}
                    </div>
                  </div>

                  {/* PRs in Group */}
                  <div>
                    <h4 className="text-sm font-semibold mb-3">Included Purchase Requisitions</h4>
                    <div className="rounded-lg border divide-y">
                      {consolidation.prs.map((pr) => (
                        <div key={pr.id} className="flex items-center justify-between p-3">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-sm font-medium">{pr.id}</span>
                            <span className="text-sm">{pr.item}</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Factory className="h-3 w-3" />
                              {pr.plant}
                            </span>
                            <span className="font-mono">${pr.value.toLocaleString()}</span>
                            {canEdit && (
                              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                                Exclude
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Suggested Vendors */}
                  {consolidation.suggestedVendors && (
                    <div>
                      <h4 className="text-sm font-semibold mb-3">Suggested Vendors</h4>
                      <div className="flex flex-wrap gap-2">
                        {consolidation.suggestedVendors.map((vendor) => (
                          <Badge key={vendor} variant="outline">
                            {vendor}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Feedback Section */}
                  {canEdit && (
                    <div>
                      <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        Provide Feedback
                      </h4>
                      <Textarea
                        placeholder="Share your feedback on this consolidation. The AI will learn from your input..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        className="mb-3"
                      />
                      <p className="text-xs text-muted-foreground mb-3">
                        Your feedback helps improve future recommendations. Be specific about what works and what doesn't.
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Delivery: {consolidation.deliveryWindowStart} - {consolidation.deliveryWindowEnd}
                      </span>
                    </div>
                    {consolidation.status === 'pending' && canEdit && (
                      <div className="flex gap-2">
                        <Button variant="outline" className="text-destructive border-destructive/50 hover:bg-destructive/10">
                          <XCircle className="mr-2 h-4 w-4" />
                          Reject
                        </Button>
                        {consolidation.approvalRequired && !canApprove ? (
                          <Button disabled>
                            <AlertTriangle className="mr-2 h-4 w-4" />
                            Requires Manager Approval
                          </Button>
                        ) : (
                          <Button>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Approve & Create RFQ
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
