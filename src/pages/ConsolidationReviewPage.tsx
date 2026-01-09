import { useState } from 'react';
import {
  Brain,
  X,
  Info,
  Sparkles,
  Clock,
  Check,
  Package,
  Settings2,
  Zap,
  AlertTriangle,
  Beaker,
  Wrench,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

// Mock review items - Domain relevant procurement categories
const REVIEW_ITEMS = [
  {
    id: '401',
    title: 'Industrial Fasteners Category',
    description: 'Consolidate 8 items from Grainger Inc.',
    confidence: 'high',
    status: 'pending',
    icon: Settings2,
    totalValue: 45200,
    vendor: 'Grainger Inc.',
  },
  {
    id: '402',
    title: 'Precision Bearings Order',
    description: 'Consolidate 6 items based on Vendor: SKF Bearings.',
    confidence: 'medium',
    status: 'rejected',
    icon: Settings2,
    totalValue: 34800,
    vendor: 'SKF Bearings',
  },
  {
    id: '403',
    title: 'Electrical Components Batch',
    description: 'Consolidate 5 items from Siemens AG.',
    confidence: 'high',
    status: 'pending',
    icon: Zap,
    totalValue: 78500,
    vendor: 'Siemens AG',
  },
  {
    id: '404',
    title: 'Safety Equipment Bundle',
    description: 'Consolidate 6 items across 4 plants.',
    confidence: 'high',
    status: 'approved',
    icon: AlertTriangle,
    totalValue: 18200,
    vendor: '3M Safety',
  },
  {
    id: '405',
    title: 'Consumables Monthly Order',
    description: 'Consolidate 4 items from Shell Lubricants.',
    confidence: 'high',
    status: 'pending',
    icon: Beaker,
    totalValue: 12400,
    vendor: 'Shell Lubricants',
  },
  {
    id: '406',
    title: 'Maintenance Supplies',
    description: 'Consolidate 12 items from MSC Industrial.',
    confidence: 'medium',
    status: 'pending',
    icon: Wrench,
    totalValue: 28500,
    vendor: 'MSC Industrial',
  },
];

// Mock feedback history
const FEEDBACK_HISTORY = [
  {
    id: 1,
    user: 'Sarah Jenkins',
    initials: 'SJ',
    date: 'Oct 24, 10:32 AM',
    message: 'The AI correctly identified vendor overlap but missed the category distinction.',
  },
  {
    id: 2,
    user: 'Mike Chen',
    initials: 'MC',
    date: 'Oct 23, 3:15 PM',
    message: 'Good consolidation suggestion. Approved with minor adjustments to delivery timing.',
  },
];

function ConfidenceBadge({ level }: { level: string }) {
  const config = {
    high: { label: 'High Confidence', class: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' },
    medium: { label: 'Medium Confidence', class: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30' },
    low: { label: 'Low Confidence', class: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/30' },
  };
  const c = config[level as keyof typeof config] || config.low;
  
  return (
    <Badge variant="outline" className={cn('text-xs font-medium', c.class)}>
      {c.label}
    </Badge>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === 'rejected') {
    return (
      <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/30 text-xs">
        REJECTED
      </Badge>
    );
  }
  if (status === 'approved') {
    return (
      <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 text-xs">
        APPROVED
      </Badge>
    );
  }
  return null;
}

export default function ConsolidationReviewPage() {
  const [selectedItem, setSelectedItem] = useState(REVIEW_ITEMS[1]); // Default to rejected item
  const [feedbackText, setFeedbackText] = useState('Separate ball bearings from roller bearings. They require different vendor certifications and lead times.');
  const [showFeedbackPanel, setShowFeedbackPanel] = useState(true);
  const [simulationActive, setSimulationActive] = useState(true);
  const [items, setItems] = useState(REVIEW_ITEMS);

  const Icon = selectedItem.icon;

  const handleSubmitFeedback = () => {
    if (!feedbackText.trim()) {
      toast.error('Feedback required', {
        description: 'Please provide feedback to help improve AI recommendations.',
      });
      return;
    }

    setItems(prev => prev.map(item => 
      item.id === selectedItem.id ? { ...item, status: 'modified' } : item
    ));

    toast.success('✅ Feedback Submitted Successfully', {
      description: 'Your feedback has been recorded. The AI will learn from your input.',
      duration: 5000,
    });
    
    setShowFeedbackPanel(false);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] gap-6">
      {/* Left Panel - Review Items List */}
      <div className="w-80 flex-shrink-0">
        <h1 className="text-2xl font-bold mb-6">Consolidation Review</h1>
        
        <ScrollArea className="h-[calc(100vh-8rem)]">
          <div className="space-y-4 pr-4">
            {items.map((item) => {
              const ItemIcon = item.icon;
              const isSelected = selectedItem.id === item.id;
              
              return (
                <Card
                  key={item.id}
                  className={cn(
                    'cursor-pointer transition-all hover:border-primary/50',
                    isSelected && 'ring-2 ring-primary border-primary'
                  )}
                  onClick={() => {
                    setSelectedItem(item);
                    setShowFeedbackPanel(true);
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <ConfidenceBadge level={item.confidence} />
                      <span className="text-sm text-muted-foreground font-mono">#{item.id}</span>
                    </div>
                    
                    <h3 className="font-semibold text-base mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                    
                    {/* Icon area */}
                    <div className="h-16 rounded-lg mb-4 flex items-center justify-center bg-primary/5 dark:bg-primary/10 border border-border">
                      <ItemIcon className="h-7 w-7 text-primary" />
                    </div>
                    
                    <Button 
                      variant="outline" 
                      className="w-full"
                    >
                      Review
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Right Panel - AI Learning Feedback */}
      {showFeedbackPanel && (
        <div className="flex-1 bg-card rounded-lg border overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Brain className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">AI Learning Feedback</h2>
                <p className="text-sm text-muted-foreground">
                  Help ProcuraIQ improve future consolidation logic.
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowFeedbackPanel(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <ScrollArea className="flex-1 p-6">
            <div className="space-y-6">
              {/* Reference Context */}
              <div>
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Reference Context
                </h3>
                <div className="rounded-lg border bg-muted/30 p-4">
                  <div className="flex items-start gap-4">
                    <div className="h-14 w-14 rounded-lg flex items-center justify-center flex-shrink-0 bg-primary/10 border border-border">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">Consolidation Group #{selectedItem.id}</h4>
                        <StatusBadge status={selectedItem.status} />
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        AI Recommendation: {selectedItem.description} Total Value: ${selectedItem.totalValue.toLocaleString()}.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feedback / Correction */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-sm font-semibold">Feedback / Correction</h3>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-3.5 w-3.5 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">
                        Explain why this consolidation should be modified. The AI will learn from your feedback.
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <div className="relative">
                  <Textarea
                    placeholder="Enter your feedback or correction..."
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    className="min-h-[100px] resize-none pr-32"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="absolute bottom-3 right-3 gap-1.5"
                    onClick={() => setSimulationActive(true)}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Simulate Logic
                  </Button>
                </div>
              </div>

              {/* Projected Learning Rule */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">
                      Projected Learning Rule
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">CONFIDENCE</span>
                    <div className="w-20 h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full w-[85%] bg-emerald-500 rounded-full" />
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border overflow-hidden bg-slate-950 dark:bg-slate-900">
                  <div className="flex items-center justify-between px-4 py-2 bg-slate-900 dark:bg-slate-800 border-b border-slate-800 dark:border-slate-700">
                    <span className="text-xs text-slate-400 font-mono">preview.logic</span>
                    {simulationActive && (
                      <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/40 text-xs">
                        Active Simulation
                      </Badge>
                    )}
                  </div>
                  <div className="p-4 font-mono text-sm leading-relaxed">
                    <div>
                      <span className="text-purple-400">IF</span>
                      <span className="text-slate-200"> Category </span>
                      <span className="text-cyan-400">==</span>
                      <span className="text-amber-400"> "Bearings"</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-purple-400">AND</span>
                      <span className="text-slate-200"> Subtype </span>
                      <span className="text-cyan-400">IN</span>
                      <span className="text-amber-400"> ["Ball", "Roller", "Thrust"]</span>
                    </div>
                    <div>
                      <span className="text-purple-400">THEN</span>
                      <span className="text-blue-400"> ACTION:</span>
                      <span className="text-emerald-400"> SPLIT_GROUP</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-blue-400">BY</span>
                      <span className="text-slate-200"> Subtype</span>
                    </div>
                  </div>
                  <div className="px-4 py-3 bg-primary/10 border-t border-primary/20">
                    <div className="flex items-start gap-2">
                      <Info className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-primary">
                        This rule will be tested against incoming requisitions for Vendor '{selectedItem.vendor}' before being fully deployed to production.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feedback History */}
              <div>
                <h3 className="text-sm font-semibold mb-4">Feedback History</h3>
                <div className="space-y-4">
                  {FEEDBACK_HISTORY.map((item) => (
                    <div key={item.id} className="flex items-start gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {item.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{item.user}</span>
                          <span className="text-xs text-muted-foreground">{item.date}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{item.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollArea>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 p-4 border-t bg-muted/30">
            <Button variant="outline" onClick={() => setShowFeedbackPanel(false)}>
              Cancel
            </Button>
            <Button className="gap-2" onClick={handleSubmitFeedback}>
              <Check className="h-4 w-4" />
              Submit Feedback
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
