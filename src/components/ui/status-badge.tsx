import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/* ============================================
   Status Badge Component
   For PR status, approval status, etc.
   ============================================ */

const statusBadgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      status: {
        new: 'bg-status-new/10 text-status-new border border-status-new/20',
        pending: 'bg-status-pending/10 text-status-pending border border-status-pending/20',
        approved: 'bg-status-approved/10 text-status-approved border border-status-approved/20',
        rejected: 'bg-status-rejected/10 text-status-rejected border border-status-rejected/20',
        consolidated: 'bg-status-consolidated/10 text-status-consolidated border border-status-consolidated/20',
        draft: 'bg-status-draft/10 text-status-draft border border-status-draft/20',
      },
    },
    defaultVariants: {
      status: 'pending',
    },
  }
);

export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusBadgeVariants> {
  dot?: boolean;
}

const STATUS_LABELS: Record<string, string> = {
  new: 'New',
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',
  consolidated: 'Consolidated',
  draft: 'Draft',
};

export function StatusBadge({
  className,
  status,
  dot = true,
  children,
  ...props
}: StatusBadgeProps) {
  return (
    <span className={cn(statusBadgeVariants({ status }), className)} {...props}>
      {dot && (
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            status === 'new' && 'bg-status-new',
            status === 'pending' && 'bg-status-pending',
            status === 'approved' && 'bg-status-approved',
            status === 'rejected' && 'bg-status-rejected',
            status === 'consolidated' && 'bg-status-consolidated',
            status === 'draft' && 'bg-status-draft'
          )}
        />
      )}
      {children || STATUS_LABELS[status || 'pending']}
    </span>
  );
}

/* ============================================
   Confidence Badge Component
   For AI confidence scores (0-100%)
   ============================================ */

const confidenceBadgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-mono font-medium border',
  {
    variants: {
      level: {
        high: 'bg-confidence-high/10 text-confidence-high border-confidence-high/20',
        medium: 'bg-confidence-medium/10 text-confidence-medium border-confidence-medium/20',
        low: 'bg-confidence-low/10 text-confidence-low border-confidence-low/20',
      },
    },
    defaultVariants: {
      level: 'medium',
    },
  }
);

export interface ConfidenceBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  score: number;
  showLabel?: boolean;
}

function getConfidenceLevel(score: number): 'high' | 'medium' | 'low' {
  if (score >= 80) return 'high';
  if (score >= 60) return 'medium';
  return 'low';
}

const CONFIDENCE_LABELS: Record<string, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export function ConfidenceBadge({
  className,
  score,
  showLabel = false,
  ...props
}: ConfidenceBadgeProps) {
  const level = getConfidenceLevel(score);

  return (
    <span
      className={cn(confidenceBadgeVariants({ level }), className)}
      {...props}
    >
      <span>{score}%</span>
      {showLabel && (
        <span className="opacity-75">{CONFIDENCE_LABELS[level]}</span>
      )}
    </span>
  );
}

/* ============================================
   Role Badge Component
   For user roles (Admin, Manager, Buyer, Viewer)
   ============================================ */

const roleBadgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium border',
  {
    variants: {
      role: {
        admin: 'bg-purple-500/10 text-purple-600 border-purple-500/20 dark:text-purple-400',
        manager: 'bg-blue-500/10 text-blue-600 border-blue-500/20 dark:text-blue-400',
        buyer: 'bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400',
        viewer: 'bg-gray-500/10 text-gray-600 border-gray-500/20 dark:text-gray-400',
      },
    },
    defaultVariants: {
      role: 'viewer',
    },
  }
);

export interface RoleBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  userRole?: 'admin' | 'manager' | 'buyer' | 'viewer' | null;
}

const ROLE_LABELS: Record<string, string> = {
  admin: 'Administrator',
  manager: 'Manager',
  buyer: 'Buyer',
  viewer: 'Viewer',
};

export function RoleBadge({
  className,
  userRole = 'viewer',
  children,
  ...props
}: RoleBadgeProps) {
  return (
    <span className={cn(roleBadgeVariants({ role: userRole }), className)} {...props}>
      {children || ROLE_LABELS[userRole || 'viewer']}
    </span>
  );
}

/* ============================================
   Priority Badge Component
   For priority levels
   ============================================ */

const priorityBadgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium border',
  {
    variants: {
      priority: {
        high: 'bg-destructive/10 text-destructive border-destructive/20',
        medium: 'bg-warning/10 text-warning border-warning/20',
        low: 'bg-muted text-muted-foreground border-border',
      },
    },
    defaultVariants: {
      priority: 'medium',
    },
  }
);

export interface PriorityBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof priorityBadgeVariants> {}

const PRIORITY_LABELS: Record<string, string> = {
  high: 'High Priority',
  medium: 'Medium',
  low: 'Low',
};

export function PriorityBadge({
  className,
  priority,
  children,
  ...props
}: PriorityBadgeProps) {
  return (
    <span className={cn(priorityBadgeVariants({ priority }), className)} {...props}>
      {children || PRIORITY_LABELS[priority || 'medium']}
    </span>
  );
}
