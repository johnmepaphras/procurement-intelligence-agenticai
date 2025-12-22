import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Info, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';

/* ============================================
   Confidence Indicator Component
   Visual representation of AI confidence scores
   ============================================ */

interface ConfidenceIndicatorProps {
  score: number;
  previousScore?: number;
  showLabel?: boolean;
  showTooltip?: boolean;
  showTrend?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function getConfidenceConfig(score: number) {
  if (score >= 80) {
    return {
      level: 'high' as const,
      label: 'High Confidence',
      color: 'bg-confidence-high',
      textColor: 'text-confidence-high',
      bgColor: 'bg-success/10',
      description: 'Strong recommendation based on multiple aligned factors',
    };
  }
  if (score >= 60) {
    return {
      level: 'medium' as const,
      label: 'Medium Confidence',
      color: 'bg-confidence-medium',
      textColor: 'text-confidence-medium',
      bgColor: 'bg-warning/10',
      description: 'Moderate recommendation - review suggested',
    };
  }
  return {
    level: 'low' as const,
    label: 'Low Confidence',
    color: 'bg-confidence-low',
    textColor: 'text-confidence-low',
    bgColor: 'bg-destructive/10',
    description: 'Uncertain recommendation - careful review required',
  };
}

export function ConfidenceIndicator({
  score,
  previousScore,
  showLabel = true,
  showTooltip = true,
  showTrend = false,
  size = 'md',
  className,
}: ConfidenceIndicatorProps) {
  const config = getConfidenceConfig(score);
  const trend = previousScore !== undefined ? score - previousScore : 0;

  const sizeClasses = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  };

  const TrendIcon = trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus;
  const trendColor = trend > 0 ? 'text-success' : trend < 0 ? 'text-destructive' : 'text-muted-foreground';

  const content = (
    <div className={cn('space-y-2', className)} role="meter" aria-valuenow={score} aria-valuemin={0} aria-valuemax={100} aria-label={`AI Confidence: ${score}%`}>
      {showLabel && (
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium flex items-center gap-1.5">
            AI Confidence
            {showTooltip && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <button type="button" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm" aria-label="What is AI confidence?">
                    <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help hover:text-foreground transition-colors" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-xs">
                  <p className="font-medium mb-1">{config.label}</p>
                  <p className="text-xs text-muted-foreground">{config.description}</p>
                </TooltipContent>
              </Tooltip>
            )}
          </span>
          <div className="flex items-center gap-2">
            {showTrend && previousScore !== undefined && (
              <span className={cn('flex items-center gap-0.5 text-xs', trendColor)}>
                <TrendIcon className="h-3 w-3" aria-hidden="true" />
                {Math.abs(trend)}%
              </span>
            )}
            <span className={cn('font-bold font-mono', config.textColor)}>
              {score}%
            </span>
          </div>
        </div>
      )}
      <div className={cn('w-full rounded-full bg-muted overflow-hidden', sizeClasses[size])}>
        <div
          className={cn('h-full rounded-full transition-all duration-500 ease-out', config.color)}
          style={{ width: `${score}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex items-center justify-between">
          <span className={cn('text-xs font-medium', config.textColor)}>
            {config.label}
          </span>
        </div>
      )}
    </div>
  );

  return content;
}

/* ========== Compact Confidence Bar ========== */

export function ConfidenceBar({
  score,
  showValue = true,
  className,
}: {
  score: number;
  showValue?: boolean;
  className?: string;
}) {
  const config = getConfidenceConfig(score);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div 
          className={cn('flex items-center gap-2 cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded', className)}
          role="meter"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`AI Confidence: ${score}%`}
          tabIndex={0}
        >
          <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
            <div
              className={cn('h-full rounded-full transition-all duration-300', config.color)}
              style={{ width: `${score}%` }}
            />
          </div>
          {showValue && (
            <span className={cn('text-xs font-mono font-medium', config.textColor)}>
              {score}%
            </span>
          )}
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p><strong>{config.label}:</strong> {config.description}</p>
      </TooltipContent>
    </Tooltip>
  );
}

/* ========== Confidence Badge ========== */

export function ConfidenceBadge({
  score,
  showIcon = false,
  className,
}: {
  score: number;
  showIcon?: boolean;
  className?: string;
}) {
  const config = getConfidenceConfig(score);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Badge
          variant="outline"
          className={cn(
            'font-mono cursor-help transition-colors',
            config.bgColor,
            config.textColor,
            className
          )}
          role="status"
          aria-label={`${config.label}: ${score}%`}
        >
          {score}%
        </Badge>
      </TooltipTrigger>
      <TooltipContent>
        <p className="font-medium">{config.label}</p>
        <p className="text-xs text-muted-foreground mt-1">{config.description}</p>
      </TooltipContent>
    </Tooltip>
  );
}

/* ========== Confidence Dot Indicator ========== */

export function ConfidenceDot({
  score,
  size = 'md',
  className,
}: {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const config = getConfidenceConfig(score);

  const sizeClasses = {
    sm: 'h-2 w-2',
    md: 'h-3 w-3',
    lg: 'h-4 w-4',
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          className={cn(
            'inline-block rounded-full cursor-help',
            config.color,
            sizeClasses[size],
            config.level === 'low' && 'animate-pulse',
            className
          )}
          role="status"
          aria-label={`${config.label}: ${score}%`}
        />
      </TooltipTrigger>
      <TooltipContent>
        <p>{config.label}: {score}%</p>
      </TooltipContent>
    </Tooltip>
  );
}
