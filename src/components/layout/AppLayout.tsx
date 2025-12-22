import { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { AppSidebar } from './AppSidebar';
import { AppHeader } from './AppHeader';
import { RoleSwitcher } from './RoleSwitcher';
import { TooltipProvider } from '@/components/ui/tooltip';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

export function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { isAuthenticated } = useAuth();

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <TooltipProvider>
      <div className="flex h-screen w-full overflow-hidden bg-background">
        {/* Desktop Sidebar */}
        <div className="hidden md:block">
          <AppSidebar
            collapsed={sidebarCollapsed}
            onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
        </div>
        
        {/* Main Content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <AppHeader />
          <main
            className={cn(
              'flex-1 overflow-auto p-4 md:p-6',
              'scrollbar-thin'
            )}
          >
            <Outlet />
          </main>
        </div>

        {/* Demo Role Switcher */}
        <RoleSwitcher />
      </div>
    </TooltipProvider>
  );
}