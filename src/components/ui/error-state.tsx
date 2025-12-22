import { AlertCircle, RefreshCw, WifiOff, ServerCrash, ShieldX, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

/* ============================================
   Error State Components
   Enterprise-grade error handling UI
   ============================================ */

type ErrorType = 'network' | 'server' | 'auth' | 'timeout' | 'generic';

interface ErrorStateProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: ErrorType;
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  isRetrying?: boolean;
}

const ERROR_CONFIG: Record<ErrorType, { icon: typeof AlertCircle; title: string; description: string }> = {
  network: {
    icon: WifiOff,
    title: 'Connection Error',
    description: 'Unable to connect to the server. Please check your internet connection and try again.',
  },
  server: {
    icon: ServerCrash,
    title: 'Server Error',
    description: 'Something went wrong on our end. Our team has been notified and is working on it.',
  },
  auth: {
    icon: ShieldX,
    title: 'Authentication Error',
    description: 'Your session has expired or you don\'t have permission to access this resource.',
  },
  timeout: {
    icon: Clock,
    title: 'Request Timeout',
    description: 'The request took too long to complete. Please try again.',
  },
  generic: {
    icon: AlertCircle,
    title: 'Something Went Wrong',
    description: 'An unexpected error occurred. Please try again or contact support if the problem persists.',
  },
};

export function ErrorState({
  className,
  type = 'generic',
  title,
  description,
  onRetry,
  retryLabel = 'Try again',
  isRetrying = false,
  ...props
}: ErrorStateProps) {
  const config = ERROR_CONFIG[type];
  const Icon = config.icon;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={cn(
        'flex flex-col items-center justify-center py-12 px-4 text-center',
        className
      )}
      {...props}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 mb-4">
        <Icon className="h-8 w-8 text-destructive" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold mb-1">{title || config.title}</h3>
      <p className="text-sm text-muted-foreground max-w-md mb-6">
        {description || config.description}
      </p>
      {onRetry && (
        <Button
          onClick={onRetry}
          disabled={isRetrying}
          className="gap-2"
          aria-label={isRetrying ? 'Retrying...' : retryLabel}
        >
          <RefreshCw className={cn('h-4 w-4', isRetrying && 'animate-spin')} aria-hidden="true" />
          {isRetrying ? 'Retrying...' : retryLabel}
        </Button>
      )}
    </div>
  );
}

/* ========== Inline Error Banner ========== */

interface ErrorBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  message: string;
  onDismiss?: () => void;
  onRetry?: () => void;
}

export function ErrorBanner({
  className,
  message,
  onDismiss,
  onRetry,
  ...props
}: ErrorBannerProps) {
  return (
    <Card
      role="alert"
      className={cn(
        'border-destructive/50 bg-destructive/5',
        className
      )}
      {...props}
    >
      <CardContent className="flex items-center gap-4 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10 shrink-0">
          <AlertCircle className="h-5 w-5 text-destructive" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium">{message}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {onRetry && (
            <Button size="sm" variant="outline" onClick={onRetry}>
              Retry
            </Button>
          )}
          {onDismiss && (
            <Button size="sm" variant="ghost" onClick={onDismiss} aria-label="Dismiss error">
              Dismiss
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

/* ========== Error Boundary Fallback ========== */

export function ErrorBoundaryFallback({
  error,
  resetErrorBoundary,
}: {
  error: Error;
  resetErrorBoundary?: () => void;
}) {
  return (
    <div className="min-h-[400px] flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 mx-auto mb-4">
          <AlertCircle className="h-8 w-8 text-destructive" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Application Error</h2>
        <p className="text-sm text-muted-foreground mb-4">
          An unexpected error occurred. Please try refreshing the page.
        </p>
        {process.env.NODE_ENV === 'development' && (
          <pre className="text-left text-xs bg-muted p-4 rounded-lg overflow-auto mb-4 max-h-32">
            {error.message}
          </pre>
        )}
        {resetErrorBoundary && (
          <Button onClick={resetErrorBoundary}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        )}
      </div>
    </div>
  );
}
