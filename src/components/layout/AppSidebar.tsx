import { useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Layers,
  CheckCircle,
  BarChart3,
  ClipboardList,
  Settings,
  HelpCircle,
  ChevronLeft,
  Menu,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types';
import { Logo } from './Logo';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  roles: UserRole[];
  badge?: number;
}

const NAV_ITEMS: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
    roles: ['admin', 'manager', 'buyer', 'viewer'],
  },
  {
    title: 'Requisitions',
    href: '/requisitions',
    icon: FileText,
    roles: ['admin', 'manager', 'buyer', 'viewer'],
    badge: 12,
  },
  {
    title: 'Consolidations',
    href: '/consolidations',
    icon: Layers,
    roles: ['admin', 'manager', 'buyer', 'viewer'],
    badge: 5,
  },
  {
    title: 'Approvals',
    href: '/approvals',
    icon: CheckCircle,
    roles: ['admin', 'manager'],
    badge: 3,
  },
  {
    title: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
    roles: ['admin', 'manager', 'viewer'],
  },
  {
    title: 'Audit Trail',
    href: '/audit',
    icon: ClipboardList,
    roles: ['admin', 'manager'],
  },
];

const BOTTOM_NAV: NavItem[] = [
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
    roles: ['admin'],
  },
  {
    title: 'Help',
    href: '/help',
    icon: HelpCircle,
    roles: ['admin', 'manager', 'buyer', 'viewer'],
  },
];

interface AppSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const location = useLocation();
  const { hasPermission } = useAuth();

  const renderNavItem = (item: NavItem) => {
    if (!hasPermission(item.roles)) return null;

    const isActive = location.pathname === item.href;
    const Icon = item.icon;

    const linkContent = (
      <Link
        to={item.href}
        className={cn(
          'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all',
          'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
          isActive
            ? 'bg-sidebar-accent text-sidebar-accent-foreground'
            : 'text-sidebar-foreground/70',
          collapsed && 'justify-center px-2'
        )}
      >
        <Icon className="h-5 w-5 shrink-0" />
        {!collapsed && (
          <>
            <span className="flex-1">{item.title}</span>
            {item.badge && (
              <Badge
                variant="secondary"
                className="ml-auto h-5 min-w-5 justify-center bg-primary/20 text-xs text-primary"
              >
                {item.badge}
              </Badge>
            )}
          </>
        )}
      </Link>
    );

    if (collapsed) {
      return (
        <Tooltip key={item.href} delayDuration={0}>
          <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
          <TooltipContent side="right" className="flex items-center gap-2">
            {item.title}
            {item.badge && (
              <Badge variant="secondary" className="text-xs">
                {item.badge}
              </Badge>
            )}
          </TooltipContent>
        </Tooltip>
      );
    }

    return <div key={item.href}>{linkContent}</div>;
  };

  return (
    <aside
      className={cn(
        'flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-3">
        <Logo collapsed={collapsed} />
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="h-8 w-8 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
        >
          {collapsed ? <Menu className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Main Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map(renderNavItem)}
        </nav>
      </ScrollArea>

      {/* Bottom Navigation */}
      <div className="border-t border-sidebar-border px-3 py-4">
        <nav className="flex flex-col gap-1">
          {BOTTOM_NAV.map(renderNavItem)}
        </nav>
      </div>
    </aside>
  );
}
