import { Brain } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LogoProps {
  collapsed?: boolean;
  className?: string;
}

export function Logo({ collapsed = false, className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
        <Brain className="h-5 w-5 text-primary-foreground" />
        <div className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-success animate-pulse-subtle" />
      </div>
      {!collapsed && (
        <div className="flex flex-col">
          <span className="text-lg font-bold leading-none tracking-tight text-sidebar-foreground">
            Procura<span className="text-primary">IQ</span>
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-sidebar-muted">
            Demand Consolidation
          </span>
        </div>
      )}
    </div>
  );
}
