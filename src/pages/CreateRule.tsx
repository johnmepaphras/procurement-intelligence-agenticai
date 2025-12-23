import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Save,
  Trash2,
  Plus,
  Lightbulb,
  AlertTriangle,
  HelpCircle,
  List,
  PlusCircle,
  History,
  FolderOpen,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Condition {
  id: number;
  field: string;
  operator: string;
  value: string;
}

export default function CreateRule() {
  const navigate = useNavigate();
  const { hasPermission } = useAuth();
  const [isActive, setIsActive] = useState(true);
  const [ruleName, setRuleName] = useState('');
  const [ruleType, setRuleType] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [description, setDescription] = useState('');
  const [logicOperator, setLogicOperator] = useState<'AND' | 'OR'>('AND');
  const [conditions, setConditions] = useState<Condition[]>([
    { id: 1, field: 'Total Value', operator: 'is greater than', value: '10000' },
    { id: 2, field: 'Category', operator: 'contains', value: 'IT Hardware' },
  ]);
  const [executeAction, setExecuteAction] = useState('Suggest Consolidation Group');
  const [assignTo, setAssignTo] = useState('Procurement Manager');
  const [notificationMessage, setNotificationMessage] = useState('');

  const isAdmin = hasPermission(['admin']);

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
          <p className="text-muted-foreground">You need administrator privileges to create rules.</p>
        </div>
      </div>
    );
  }

  const addCondition = () => {
    const newId = Math.max(...conditions.map(c => c.id), 0) + 1;
    setConditions([...conditions, { id: newId, field: '', operator: '', value: '' }]);
  };

  const removeCondition = (id: number) => {
    if (conditions.length > 1) {
      setConditions(conditions.filter(c => c.id !== id));
    }
  };

  const updateCondition = (id: number, field: keyof Condition, value: string) => {
    setConditions(conditions.map(c => 
      c.id === id ? { ...c, [field]: value } : c
    ));
  };

  const handleSave = () => {
    if (!ruleName.trim()) {
      toast.error('Rule name is required');
      return;
    }
    toast.success('Rule saved successfully', {
      description: 'Your new rule has been created and is now active.'
    });
    navigate('/rules-engine');
  };

  // Generate rule summary from conditions
  const getRuleSummary = () => {
    const trigger = conditions
      .filter(c => c.field && c.operator && c.value)
      .map(c => `${c.field} ${c.operator} ${c.field === 'Total Value' ? '$' : '"'}${c.value}${c.field !== 'Total Value' ? '"' : ''}`)
      .join(` ${logicOperator} `);
    
    return {
      trigger: trigger || 'No conditions defined',
      action: executeAction || 'No action selected',
      outcome: assignTo ? `Notify ${assignTo}` : 'No assignment',
    };
  };

  const summary = getRuleSummary();

  return (
    <div className="flex gap-6 h-[calc(100vh-8rem)]">
      {/* Left Sidebar */}
      <div className="w-56 flex-shrink-0">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">CONFIGURATION</p>
          <nav className="space-y-1">
            <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
              <List className="h-4 w-4" />
              All Rules
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-2 bg-primary/10 text-primary">
              <PlusCircle className="h-4 w-4" />
              Create New Rule
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
              <History className="h-4 w-4" />
              Version History
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
              <FolderOpen className="h-4 w-4" />
              Templates
            </Button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <span className="text-primary hover:underline cursor-pointer" onClick={() => navigate('/rules-engine')}>Rules Engine</span>
          <span>/</span>
          <span className="text-foreground font-medium">New Rule</span>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Create New Rule</h1>
            <p className="text-muted-foreground">Define logic for automated procurement decisions.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => navigate('/rules-engine')}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" />
              Save Rule
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left Column - Form */}
          <div className="col-span-2 space-y-6">
            {/* Rule Details */}
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Rule Details</CardTitle>
                  <div className="flex items-center gap-2">
                    <Label htmlFor="active-toggle" className="text-sm text-muted-foreground">Active</Label>
                    <Switch
                      id="active-toggle"
                      checked={isActive}
                      onCheckedChange={setIsActive}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="rule-name" className="flex items-center gap-1">
                    Rule Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="rule-name"
                    placeholder="e.g., IT Hardware Consolidation > $10k"
                    value={ruleName}
                    onChange={(e) => setRuleName(e.target.value)}
                    className="mt-1.5"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="flex items-center gap-1">
                      Rule Type
                      <Tooltip>
                        <TooltipTrigger>
                          <HelpCircle className="h-3.5 w-3.5 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Select the type of automation this rule will perform</p>
                        </TooltipContent>
                      </Tooltip>
                    </Label>
                    <Select value={ruleType} onValueChange={setRuleType}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Select type..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="consolidation">Consolidation Approval</SelectItem>
                        <SelectItem value="auto-approve">Auto-Approve</SelectItem>
                        <SelectItem value="risk-flag">Risk Flag</SelectItem>
                        <SelectItem value="routing">Routing</SelectItem>
                        <SelectItem value="notification">Notification</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Processing Priority</Label>
                    <Select value={priority} onValueChange={setPriority}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the purpose of this rule for other admins..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="mt-1.5 min-h-[80px]"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Conditions */}
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base">Conditions (IF)</CardTitle>
                    <Badge variant="outline" className="bg-primary/10 text-primary text-xs">Logic Engine</Badge>
                  </div>
                  <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
                    <Button
                      variant={logicOperator === 'AND' ? 'secondary' : 'ghost'}
                      size="sm"
                      className="h-7 px-3"
                      onClick={() => setLogicOperator('AND')}
                    >
                      AND
                    </Button>
                    <Button
                      variant={logicOperator === 'OR' ? 'secondary' : 'ghost'}
                      size="sm"
                      className="h-7 px-3"
                      onClick={() => setLogicOperator('OR')}
                    >
                      OR
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {conditions.map((condition, index) => (
                  <div key={condition.id} className="flex items-center gap-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-medium shrink-0">
                      {index + 1}
                    </div>
                    <Select
                      value={condition.field}
                      onValueChange={(value) => updateCondition(condition.id, 'field', value)}
                    >
                      <SelectTrigger className="w-36">
                        <SelectValue placeholder="Field..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Total Value">Total Value</SelectItem>
                        <SelectItem value="Category">Category</SelectItem>
                        <SelectItem value="Vendor">Vendor</SelectItem>
                        <SelectItem value="Department">Department</SelectItem>
                        <SelectItem value="Quantity">Quantity</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select
                      value={condition.operator}
                      onValueChange={(value) => updateCondition(condition.id, 'operator', value)}
                    >
                      <SelectTrigger className="w-36">
                        <SelectValue placeholder="Operator..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="is greater than">is greater than</SelectItem>
                        <SelectItem value="is less than">is less than</SelectItem>
                        <SelectItem value="equals">equals</SelectItem>
                        <SelectItem value="contains">contains</SelectItem>
                        <SelectItem value="starts with">starts with</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="flex-1">
                      <Input
                        placeholder={condition.field === 'Total Value' ? '$ 0' : 'Value...'}
                        value={condition.value}
                        onChange={(e) => updateCondition(condition.id, 'value', e.target.value)}
                        className={cn(condition.field === 'Total Value' && 'font-mono')}
                      />
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 text-muted-foreground hover:text-destructive shrink-0"
                      onClick={() => removeCondition(condition.id)}
                      disabled={conditions.length === 1}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}

                <Button
                  variant="ghost"
                  className="w-full border-2 border-dashed text-muted-foreground hover:text-foreground hover:border-primary/50"
                  onClick={addCondition}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Condition
                </Button>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base">Actions (THEN)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Execute Action</Label>
                    <Select value={executeAction} onValueChange={setExecuteAction}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Suggest Consolidation Group">Suggest Consolidation Group</SelectItem>
                        <SelectItem value="Auto-Approve">Auto-Approve</SelectItem>
                        <SelectItem value="Flag for Review">Flag for Review</SelectItem>
                        <SelectItem value="Route to Manager">Route to Manager</SelectItem>
                        <SelectItem value="Require Audit">Require Audit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Assign To (Optional)</Label>
                    <Select value={assignTo} onValueChange={setAssignTo}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Select assignee..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Procurement Manager">Procurement Manager</SelectItem>
                        <SelectItem value="Department Head">Department Head</SelectItem>
                        <SelectItem value="Finance Team">Finance Team</SelectItem>
                        <SelectItem value="Legal Team">Legal Team</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>System Notification Message</Label>
                  <Input
                    placeholder="e.g., 'Consolidated based on Q4 IT Policy'"
                    value={notificationMessage}
                    onChange={(e) => setNotificationMessage(e.target.value)}
                    className="mt-1.5"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Sidebar Cards */}
          <div className="space-y-4">
            {/* AI Suggestion */}
            <Card className="border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10">
                    <Lightbulb className="h-4 w-4 text-amber-500" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm mb-2">AI Suggestion</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Based on recent purchase history, creating a consolidation rule for{' '}
                      <span className="text-primary font-medium">IT Hardware</span> over{' '}
                      <span className="text-emerald-500 font-medium">$5,000</span> could save approximately 12% in shipping costs.
                    </p>
                    <Button variant="link" size="sm" className="h-auto p-0 mt-2 text-primary">
                      Apply Suggestion
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Rule Summary */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">RULE SUMMARY</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-2 w-2 mt-1.5 rounded-full bg-primary shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase">TRIGGER</p>
                    <p className="text-sm mt-0.5">
                      When <span className="font-semibold">{summary.trigger}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-2 w-2 mt-1.5 rounded-full bg-primary shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase">ACTION</p>
                    <p className="text-sm mt-0.5">
                      System will <span className="font-semibold">{summary.action}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-2 w-2 mt-1.5 rounded-full bg-muted shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase">OUTCOME</p>
                    <p className="text-sm mt-0.5">
                      <span className="font-semibold">{summary.outcome}</span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Conflict Check */}
            <Card className="border-destructive/20">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-destructive shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Conflict Check</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      This rule may conflict with{' '}
                      <span className="text-primary hover:underline cursor-pointer">"Global IT Policy v2"</span>{' '}
                      regarding approval thresholds.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
