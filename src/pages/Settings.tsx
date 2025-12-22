import { Settings as SettingsIcon, User, Bell, Shield, Palette, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/AuthContext';

export default function Settings() {
  const { user, canManageUsers } = useAuth();

  if (!canManageUsers) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <AlertTriangle className="h-12 w-12 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Access Restricted</h2>
        <p className="text-muted-foreground text-center max-w-md">
          You don't have permission to access settings. 
          This page is only accessible to Administrators.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your application preferences and configurations
        </p>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Profile Settings
          </CardTitle>
          <CardDescription>
            Manage your personal information and preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue={user?.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue={user?.email} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Input id="department" defaultValue={user?.department} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="plant">Primary Plant</Label>
              <Input id="plant" defaultValue={user?.plant || 'All Plants'} />
            </div>
          </div>
          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
          <CardDescription>
            Configure how you receive alerts and updates
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">New Consolidation Recommendations</p>
              <p className="text-sm text-muted-foreground">
                Get notified when AI generates new consolidation groups
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Approval Requests</p>
              <p className="text-sm text-muted-foreground">
                Notifications for pending approval items
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Low Confidence Alerts</p>
              <p className="text-sm text-muted-foreground">
                Alert when consolidations have confidence below 60%
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Digest</p>
              <p className="text-sm text-muted-foreground">
                Receive daily summary of procurement activities
              </p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* Approval Thresholds */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Approval Thresholds
          </CardTitle>
          <CardDescription>
            Configure automatic approval rules based on value
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="auto-approve">Auto-Approve Limit ($)</Label>
              <Input id="auto-approve" type="number" defaultValue="25000" />
              <p className="text-xs text-muted-foreground">
                Consolidations below this value are auto-approved
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="manager-approve">Manager Approval Threshold ($)</Label>
              <Input id="manager-approve" type="number" defaultValue="100000" />
              <p className="text-xs text-muted-foreground">
                Consolidations above this require manager approval
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <Button>Update Thresholds</Button>
          </div>
        </CardContent>
      </Card>

      {/* AI Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            AI Confidence Settings
          </CardTitle>
          <CardDescription>
            Configure AI behavior and thresholds
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="min-confidence">Minimum Confidence (%)</Label>
              <Input id="min-confidence" type="number" defaultValue="50" />
              <p className="text-xs text-muted-foreground">
                Consolidations below this won't be auto-suggested
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="high-confidence">High Confidence Threshold (%)</Label>
              <Input id="high-confidence" type="number" defaultValue="80" />
              <p className="text-xs text-muted-foreground">
                Displayed as "High Confidence" in the UI
              </p>
            </div>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Show AI Rationale by Default</p>
              <p className="text-sm text-muted-foreground">
                Expand rationale section on consolidation cards
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex justify-end">
            <Button>Save AI Settings</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
