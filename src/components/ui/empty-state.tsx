import { LucideIcon, FileText, Layers, Search, AlertCircle, Inbox, Database } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

/* ============================================
   Empty State Components
   For when there's no data to display
   ============================================ */

interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({
  className,
  icon: Icon = Inbox,
  title,
  description,
  action,
  secondaryAction,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-12 px-4 text-center',
        className
      )}
      {...props}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground max-w-sm mb-6">
          {description}
        </p>
      )}
      {(action || secondaryAction) && (
        <div className="flex items-center gap-3">
          {action && (
            <Button onClick={action.onClick}>
              {action.label}
            </Button>
          )}
          {secondaryAction && (
            <Button variant="outline" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

/* ========== Pre-configured Empty States ========== */

export function EmptyStateNoData({ className, ...props }: Omit<EmptyStateProps, 'title'>) {
  return (
    <EmptyState
      className={className}
      icon={Database}
      title="No data available"
      description="There's no data to display at the moment. Data will appear here once available."
      {...props}
    />
  );
}

export function EmptyStateNoResults({
  className,
  searchQuery,
  onClear,
  ...props
}: Omit<EmptyStateProps, 'title'> & { searchQuery?: string; onClear?: () => void }) {
  return (
    <EmptyState
      className={className}
      icon={Search}
      title="No results found"
      description={
        searchQuery
          ? `No results match "${searchQuery}". Try adjusting your search or filters.`
          : 'No results match your current filters. Try adjusting your criteria.'
      }
      action={onClear ? { label: 'Clear filters', onClick: onClear } : undefined}
      {...props}
    />
  );
}

export function EmptyStateNoPRs({ className, ...props }: Omit<EmptyStateProps, 'title'>) {
  return (
    <EmptyState
      className={className}
      icon={FileText}
      title="No purchase requisitions"
      description="There are no purchase requisitions to display. New PRs will appear here when they're ingested from your connected plants."
      {...props}
    />
  );
}

export function EmptyStateNoConsolidations({ className, ...props }: Omit<EmptyStateProps, 'title'>) {
  return (
    <EmptyState
      className={className}
      icon={Layers}
      title="No consolidation recommendations"
      description="The AI hasn't generated any consolidation recommendations yet. Recommendations will appear here as PRs are analyzed."
      {...props}
    />
  );
}

export function EmptyStateNoApprovals({ className, ...props }: Omit<EmptyStateProps, 'title'>) {
  return (
    <EmptyState
      className={className}
      icon={Inbox}
      title="All caught up!"
      description="You have no pending approvals at the moment. Check back later or view your approval history."
      {...props}
    />
  );
}

export function EmptyStateError({
  className,
  onRetry,
  ...props
}: Omit<EmptyStateProps, 'title'> & { onRetry?: () => void }) {
  return (
    <EmptyState
      className={className}
      icon={AlertCircle}
      title="Something went wrong"
      description="We couldn't load the data. Please try again or contact support if the problem persists."
      action={onRetry ? { label: 'Try again', onClick: onRetry } : undefined}
      {...props}
    />
  );
}

/* ========== Inline Empty State ========== */

export function EmptyStateInline({
  className,
  message = 'No items',
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { message?: string }) {
  return (
    <div
      className={cn(
        'flex items-center justify-center py-8 text-sm text-muted-foreground',
        className
      )}
      {...props}
    >
      {message}
    </div>
  );
}
