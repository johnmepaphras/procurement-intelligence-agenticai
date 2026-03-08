import { cn } from '@/lib/utils';
import logo from '@/assets/logo.png';

interface LogoProps {
  collapsed?: boolean;
  className?: string;
}

export function Logo({ collapsed = false, className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <img 
        src={logo} 
        alt="ProcuraIQ" 
        className="h-8 w-8 shrink-0 rounded-lg"
      />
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
