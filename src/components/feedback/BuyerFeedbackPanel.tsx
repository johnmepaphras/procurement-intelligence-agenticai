import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  MessageSquare, 
  Brain, 
  CheckCircle2, 
  Clock, 
  Lightbulb,
  History,
  Send,
  Sparkles,
  FileText,
  User
} from "lucide-react";
import { toast } from "sonner";

interface ParsedRule {
  id: string;
  type: "constraint" | "preference" | "timing" | "grouping";
  description: string;
  confidence: number;
  parameters?: Record<string, string | number>;
}

interface FeedbackEntry {
  id: string;
  consolidationId: string;
  userInput: string;
  parsedRules: ParsedRule[];
  timestamp: Date;
  status: "pending" | "applied" | "rejected";
  appliedBy?: string;
}

// Mock feedback history
const mockFeedbackHistory: FeedbackEntry[] = [
  {
    id: "fb-001",
    consolidationId: "CG-2024-001",
    userInput: "Only consolidate identical valve types - don't mix ball valves with gate valves",
    parsedRules: [
      {
        id: "rule-001",
        type: "constraint",
        description: "Restrict consolidation to matching valve categories",
        confidence: 94,
        parameters: { category: "valve_type", match: "exact" }
      }
    ],
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    status: "applied",
    appliedBy: "System"
  },
  {
    id: "fb-002",
    consolidationId: "CG-2024-003",
    userInput: "Don't wait more than 5 days for consolidation window",
    parsedRules: [
      {
        id: "rule-002",
        type: "timing",
        description: "Set maximum consolidation wait period",
        confidence: 98,
        parameters: { max_days: 5, unit: "days" }
      }
    ],
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    status: "applied",
    appliedBy: "System"
  },
  {
    id: "fb-003",
    consolidationId: "CG-2024-005",
    userInput: "Prefer suppliers with existing contracts for this plant",
    parsedRules: [
      {
        id: "rule-003",
        type: "preference",
        description: "Prioritize contracted vendors per facility",
        confidence: 87,
        parameters: { priority: "contracted_vendors", scope: "plant" }
      }
    ],
    timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    status: "pending"
  },
  {
    id: "fb-004",
    consolidationId: "CG-2024-002",
    userInput: "Group items by delivery region to reduce shipping costs",
    parsedRules: [
      {
        id: "rule-004",
        type: "grouping",
        description: "Enable regional delivery clustering",
        confidence: 91,
        parameters: { group_by: "delivery_region", optimize: "shipping_cost" }
      }
    ],
    timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    status: "applied",
    appliedBy: "Admin"
  }
];

// Mock AI parsing simulation
const simulateParsing = (input: string): ParsedRule[] => {
  const rules: ParsedRule[] = [];
  const lowerInput = input.toLowerCase();

  if (lowerInput.includes("identical") || lowerInput.includes("same type") || lowerInput.includes("match")) {
    rules.push({
      id: `rule-${Date.now()}-1`,
      type: "constraint",
      description: "Enforce exact category matching for consolidation",
      confidence: Math.floor(Math.random() * 10) + 88,
      parameters: { match_type: "exact", category: "detected" }
    });
  }

  if (lowerInput.includes("day") || lowerInput.includes("wait") || lowerInput.includes("window")) {
    const dayMatch = lowerInput.match(/(\d+)\s*day/);
    rules.push({
      id: `rule-${Date.now()}-2`,
      type: "timing",
      description: "Set consolidation time window constraint",
      confidence: Math.floor(Math.random() * 8) + 90,
      parameters: { max_days: dayMatch ? parseInt(dayMatch[1]) : 7, unit: "days" }
    });
  }

  if (lowerInput.includes("prefer") || lowerInput.includes("priority") || lowerInput.includes("first")) {
    rules.push({
      id: `rule-${Date.now()}-3`,
      type: "preference",
      description: "Apply vendor/supplier preference rule",
      confidence: Math.floor(Math.random() * 12) + 82,
      parameters: { priority_type: "preference" }
    });
  }

  if (lowerInput.includes("group") || lowerInput.includes("cluster") || lowerInput.includes("region")) {
    rules.push({
      id: `rule-${Date.now()}-4`,
      type: "grouping",
      description: "Enable logical grouping optimization",
      confidence: Math.floor(Math.random() * 10) + 85,
      parameters: { strategy: "cluster" }
    });
  }

  if (rules.length === 0) {
    rules.push({
      id: `rule-${Date.now()}-5`,
      type: "preference",
      description: "General procurement preference noted",
      confidence: Math.floor(Math.random() * 15) + 70,
      parameters: { type: "general" }
    });
  }

  return rules;
};

interface BuyerFeedbackPanelProps {
  consolidationId?: string;
  onFeedbackSubmit?: (feedback: string, rules: ParsedRule[]) => void;
}

export function BuyerFeedbackPanel({ consolidationId, onFeedbackSubmit }: BuyerFeedbackPanelProps) {
  const [feedbackInput, setFeedbackInput] = useState("");
  const [parsedPreview, setParsedPreview] = useState<ParsedRule[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [feedbackHistory, setFeedbackHistory] = useState<FeedbackEntry[]>(mockFeedbackHistory);
  const [showHistory, setShowHistory] = useState(true);

  const handleInputChange = (value: string) => {
    setFeedbackInput(value);
    
    // Debounced parsing simulation
    if (value.length > 10) {
      setIsAnalyzing(true);
      setTimeout(() => {
        setParsedPreview(simulateParsing(value));
        setIsAnalyzing(false);
      }, 500);
    } else {
      setParsedPreview([]);
    }
  };

  const handleSubmit = () => {
    if (!feedbackInput.trim()) return;

    const newEntry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      consolidationId: consolidationId || "CG-2024-NEW",
      userInput: feedbackInput,
      parsedRules: parsedPreview,
      timestamp: new Date(),
      status: "pending"
    };

    setFeedbackHistory([newEntry, ...feedbackHistory]);
    onFeedbackSubmit?.(feedbackInput, parsedPreview);
    
    toast.success("Feedback captured successfully", {
      description: `${parsedPreview.length} rule(s) extracted and queued for review`
    });

    setFeedbackInput("");
    setParsedPreview([]);
  };

  const getRuleTypeColor = (type: ParsedRule["type"]) => {
    switch (type) {
      case "constraint": return "bg-destructive/10 text-destructive border-destructive/20";
      case "preference": return "bg-primary/10 text-primary border-primary/20";
      case "timing": return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
      case "grouping": return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
    }
  };

  const getRuleTypeLabel = (type: ParsedRule["type"]) => {
    switch (type) {
      case "constraint": return "Constraint";
      case "preference": return "Preference";
      case "timing": return "Timing";
      case "grouping": return "Grouping";
    }
  };

  const getStatusBadge = (status: FeedbackEntry["status"]) => {
    switch (status) {
      case "applied":
        return <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"><CheckCircle2 className="h-3 w-3 mr-1" />Applied</Badge>;
      case "pending":
        return <Badge variant="outline" className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      case "rejected":
        return <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">Rejected</Badge>;
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  };

  return (
    <div className="space-y-6">
      {/* Feedback Input Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Provide Feedback
          </CardTitle>
          <CardDescription>
            Share your consolidation preferences. Our AI will extract actionable rules from your feedback.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Textarea
              placeholder="E.g., 'Only consolidate identical valve types' or 'Don't wait more than 5 days for batching'"
              value={feedbackInput}
              onChange={(e) => handleInputChange(e.target.value)}
              className="min-h-[100px] pr-4 resize-none"
            />
            {isAnalyzing && (
              <div className="absolute bottom-3 right-3 flex items-center gap-2 text-xs text-muted-foreground">
                <Sparkles className="h-3 w-3 animate-pulse" />
                Analyzing...
              </div>
            )}
          </div>

          {/* AI Parsed Preview */}
          {parsedPreview.length > 0 && (
            <div className="rounded-lg border bg-muted/30 p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Brain className="h-4 w-4 text-primary" />
                <span>AI-Understood Rules Preview</span>
                <Badge variant="secondary" className="ml-auto text-xs">
                  {parsedPreview.length} rule{parsedPreview.length > 1 ? "s" : ""} detected
                </Badge>
              </div>
              
              <div className="space-y-2">
                {parsedPreview.map((rule) => (
                  <div 
                    key={rule.id} 
                    className="flex items-start gap-3 p-3 rounded-md bg-background border"
                  >
                    <Lightbulb className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getRuleTypeColor(rule.type)}`}
                        >
                          {getRuleTypeLabel(rule.type)}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {rule.confidence}% confidence
                        </span>
                      </div>
                      <p className="text-sm mt-1">{rule.description}</p>
                      {rule.parameters && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {Object.entries(rule.parameters).map(([key, value]) => (
                            <Badge key={key} variant="secondary" className="text-xs font-mono">
                              {key}: {value}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              Feedback is logged for audit and used to improve future consolidations
            </p>
            <Button 
              onClick={handleSubmit} 
              disabled={!feedbackInput.trim()}
              className="gap-2"
            >
              <Send className="h-4 w-4" />
              Submit Feedback
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Feedback History Section */}
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5 text-primary" />
              Feedback History
            </CardTitle>
            <CardDescription>
              Previous feedback and extracted rules for audit trail
            </CardDescription>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setShowHistory(!showHistory)}
          >
            {showHistory ? "Collapse" : "Expand"}
          </Button>
        </CardHeader>
        
        {showHistory && (
          <CardContent>
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-4">
                {feedbackHistory.map((entry, index) => (
                  <div key={entry.id}>
                    <div className="rounded-lg border p-4 space-y-3">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-2 text-sm">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{entry.consolidationId}</span>
                          <span className="text-muted-foreground">•</span>
                          <span className="text-muted-foreground">{formatDate(entry.timestamp)}</span>
                        </div>
                        {getStatusBadge(entry.status)}
                      </div>

                      {/* User Input */}
                      <div className="flex gap-3 p-3 rounded-md bg-muted/50">
                        <User className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                        <p className="text-sm italic">"{entry.userInput}"</p>
                      </div>

                      {/* Parsed Rules */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                          <Brain className="h-3 w-3" />
                          Extracted Rules
                        </div>
                        {entry.parsedRules.map((rule) => (
                          <div 
                            key={rule.id}
                            className="flex items-center gap-3 p-2 rounded border bg-background"
                          >
                            <Badge 
                              variant="outline" 
                              className={`text-xs shrink-0 ${getRuleTypeColor(rule.type)}`}
                            >
                              {getRuleTypeLabel(rule.type)}
                            </Badge>
                            <span className="text-sm flex-1">{rule.description}</span>
                            <span className="text-xs text-muted-foreground shrink-0">
                              {rule.confidence}%
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Applied By */}
                      {entry.appliedBy && (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                          Applied by {entry.appliedBy}
                        </div>
                      )}
                    </div>
                    
                    {index < feedbackHistory.length - 1 && (
                      <Separator className="my-4" />
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
