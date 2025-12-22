import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

/* ============================================
   Loading Components
   Enterprise-grade loading indicators
   ============================================ */

/* ========== Page Loading ========== */

interface PageLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  message?: string;
}

export function PageLoader({ className, message = 'Loading...', ...props }: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-label={message}
      className={cn(
        'flex flex-col items-center justify-center min-h-[400px] gap-4',
        className
      )}
      {...props}
    >
      <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
      <p className="text-sm text-muted-foreground animate-pulse">{message}</p>
    </div>
  );
}

/* ========== Inline Loading ========== */

interface InlineLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function InlineLoader({ size = 'md', className }: InlineLoaderProps) {
  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  return (
    <Loader2
      className={cn('animate-spin text-muted-foreground', sizeClasses[size], className)}
      role="status"
      aria-label="Loading"
    />
  );
}

/* ========== Button Loading State ========== */

interface LoadingButtonProps {
  isLoading: boolean;
  children: React.ReactNode;
  loadingText?: string;
}

export function LoadingButtonContent({ isLoading, children, loadingText }: LoadingButtonProps) {
  if (isLoading) {
    return (
      <>
        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
        <span>{loadingText || 'Loading...'}</span>
      </>
    );
  }
  return <>{children}</>;
}

/* ========== Data Loading Overlay ========== */

interface LoadingOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  isLoading: boolean;
  message?: string;
}

export const LoadingOverlay = forwardRef<HTMLDivElement, LoadingOverlayProps>(
  ({ isLoading, message = 'Loading...', className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('relative', className)} {...props}>
        {children}
        {isLoading && (
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50"
            role="status"
            aria-label={message}
          >
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
              <p className="text-sm text-muted-foreground">{message}</p>
            </div>
          </div>
        )}
      </div>
    );
  }
);
LoadingOverlay.displayName = 'LoadingOverlay';

/* ========== Skeleton Shimmer Effect ========== */

interface ShimmerProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Shimmer({ className, ...props }: ShimmerProps) {
  return (
    <div
      className={cn(
        'animate-shimmer bg-gradient-to-r from-muted via-muted-foreground/10 to-muted bg-[length:200%_100%]',
        className
      )}
      {...props}
    />
  );
}

/* ========== Progress Loading ========== */

interface ProgressLoaderProps {
  progress: number;
  message?: string;
  showPercentage?: boolean;
  className?: string;
}

export function ProgressLoader({
  progress,
  message,
  showPercentage = true,
  className,
}: ProgressLoaderProps) {
  return (
    <div className={cn('space-y-2', className)} role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
      <div className="flex items-center justify-between text-sm">
        {message && <span className="text-muted-foreground">{message}</span>}
        {showPercentage && <span className="font-mono font-medium">{Math.round(progress)}%</span>}
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

/* ========== Dot Loading Animation ========== */

export function DotLoader({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-1', className)} role="status" aria-label="Loading">
      <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
      <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
      <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
    </div>
  );
}
