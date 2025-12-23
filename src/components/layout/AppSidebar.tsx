import { useLocation, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  CheckCircle,
  BarChart3,
  ClipboardList,
  Settings,
  HelpCircle,
  ChevronLeft,
  Menu,
  SlidersHorizontal,
  LogOut,
} from 'lucide-react';
import { useAuth, ROLE_LABELS } from '@/contexts/AuthContext';
import { UserRole } from '@/types';
import { Logo } from './Logo';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  roles: UserRole[];
  badge?: number;
  section?: 'main' | 'admin' | 'bottom';
}

const NAV_ITEMS: NavItem[] = [
  // Main navigation
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    roles: ['admin', 'manager', 'buyer', 'viewer'],
    section: 'main',
  },
  {
    title: 'PR List',
    href: '/pr-list',
    icon: ClipboardList,
    roles: ['admin', 'manager', 'buyer', 'viewer'],
    section: 'main',
  },
  {
    title: 'Consolidations',
    href: '/consolidations',
    icon: Layers,
    roles: ['admin', 'manager', 'buyer', 'viewer'],
    badge: 5,
    section: 'main',
  },
  {
    title: 'Consolidation Review',
    href: '/consolidation-review',
    icon: Layers,
    roles: ['admin', 'manager'],
    section: 'main',
  },
  {
    title: 'Approvals',
    href: '/approvals',
    icon: CheckCircle,
    roles: ['admin', 'manager'],
    badge: 3,
    section: 'main',
  },
  {
    title: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
    roles: ['admin', 'manager', 'buyer', 'viewer'],
    section: 'main',
  },
  // Admin only
  {
    title: 'Audit Trail',
    href: '/audit',
    icon: ClipboardList,
    roles: ['admin'],
    section: 'admin',
  },
  {
    title: 'Preferences & Rules',
    href: '/settings',
    icon: SlidersHorizontal,
    roles: ['admin'],
    section: 'admin',
  },
  // Bottom navigation
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
    roles: ['admin', 'manager', 'buyer', 'viewer'],
    section: 'bottom',
  },
  {
    title: 'Help',
    href: '/help',
    icon: HelpCircle,
    roles: ['admin', 'manager', 'buyer', 'viewer'],
    section: 'bottom',
  },
];

interface AppSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, hasPermission, logout } = useAuth();

  const mainItems = NAV_ITEMS.filter((item) => item.section === 'main');
  const adminItems = NAV_ITEMS.filter((item) => item.section === 'admin');
  const bottomItems = NAV_ITEMS.filter((item) => item.section === 'bottom');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderNavItem = (item: NavItem) => {
    if (!hasPermission(item.roles)) return null;

    const isActive = location.pathname === item.href || 
      (item.href === '/dashboard' && location.pathname === '/');
    const Icon = item.icon;

    const linkContent = (
      <Link
        to={item.href}
        className={cn(
          'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
          'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
          isActive
            ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm'
            : 'text-sidebar-foreground/70',
          collapsed && 'justify-center px-2'
        )}
      >
        <Icon className={cn('h-5 w-5 shrink-0', isActive && 'text-primary')} />
        {!collapsed && (
          <>
            <span className="flex-1">{item.title}</span>
            {item.badge && (
              <Badge
                variant="secondary"
                className="ml-auto h-5 min-w-5 justify-center bg-primary/15 text-xs font-medium text-primary"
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
        <Tooltip key={item.href + item.title} delayDuration={0}>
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

    return <div key={item.href + item.title}>{linkContent}</div>;
  };

  const renderSection = (items: NavItem[], label?: string) => {
    const visibleItems = items.filter((item) => hasPermission(item.roles));
    if (visibleItems.length === 0) return null;

    return (
      <div className="space-y-1">
        {label && !collapsed && (
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/50">
            {label}
          </p>
        )}
        {visibleItems.map(renderNavItem)}
      </div>
    );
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
        <nav className="flex flex-col gap-6">
          {renderSection(mainItems)}
          
          {/* Admin Section */}
          {hasPermission(['admin']) && (
            <>
              {!collapsed && <Separator className="bg-sidebar-border" />}
              {renderSection(adminItems, 'Administration')}
            </>
          )}
        </nav>
      </ScrollArea>

      {/* Bottom Section */}
      <div className="border-t border-sidebar-border px-3 py-3">
        <nav className="flex flex-col gap-1">
          {renderSection(bottomItems)}
        </nav>
        
        {/* User Info */}
        {user && (
          <div className={cn(
            'mt-3 flex items-center gap-3 rounded-lg border border-sidebar-border bg-sidebar-accent/30 p-2',
            collapsed && 'justify-center p-1.5'
          )}>
            <Avatar className="h-8 w-8 shrink-0">
              <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-medium text-sidebar-foreground">
                  {user.name}
                </p>
                <p className="truncate text-xs text-sidebar-foreground/60">
                  {ROLE_LABELS[user.role]}
                </p>
              </div>
            )}
            {!collapsed && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleLogout}
                    className="h-7 w-7 shrink-0 text-sidebar-foreground/60 hover:text-destructive"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top">Sign out</TooltipContent>
              </Tooltip>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}