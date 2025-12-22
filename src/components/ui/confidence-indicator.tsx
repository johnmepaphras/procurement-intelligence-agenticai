import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

/* ============================================
   Confidence Indicator Component
   Visual representation of AI confidence scores
   ============================================ */

interface ConfidenceIndicatorProps {
  score: number;
  showLabel?: boolean;
  showTooltip?: boolean;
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
      description: 'Strong recommendation based on multiple aligned factors',
    };
  }
  if (score >= 60) {
    return {
      level: 'medium' as const,
      label: 'Medium Confidence',
      color: 'bg-confidence-medium',
      textColor: 'text-confidence-medium',
      description: 'Moderate recommendation - review suggested',
    };
  }
  return {
    level: 'low' as const,
    label: 'Low Confidence',
    color: 'bg-confidence-low',
    textColor: 'text-confidence-low',
    description: 'Uncertain recommendation - careful review required',
  };
}

export function ConfidenceIndicator({
  score,
  showLabel = true,
  showTooltip = true,
  size = 'md',
  className,
}: ConfidenceIndicatorProps) {
  const config = getConfidenceConfig(score);

  const sizeClasses = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  };

  const content = (
    <div className={cn('space-y-2', className)}>
      {showLabel && (
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium flex items-center gap-1.5">
            AI Confidence
            {showTooltip && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-xs">
                  <p className="font-medium mb-1">{config.label}</p>
                  <p className="text-xs text-muted-foreground">{config.description}</p>
                </TooltipContent>
              </Tooltip>
            )}
          </span>
          <span className={cn('font-bold font-mono', config.textColor)}>
            {score}%
          </span>
        </div>
      )}
      <div className={cn('w-full rounded-full bg-muted overflow-hidden', sizeClasses[size])}>
        <div
          className={cn('h-full rounded-full transition-all duration-500', config.color)}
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
  className,
}: {
  score: number;
  className?: string;
}) {
  const config = getConfidenceConfig(score);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className={cn('flex items-center gap-2 cursor-help', className)}>
          <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
            <div
              className={cn('h-full rounded-full', config.color)}
              style={{ width: `${score}%` }}
            />
          </div>
          <span className={cn('text-xs font-mono font-medium', config.textColor)}>
            {score}%
          </span>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p>{config.label}: {config.description}</p>
      </TooltipContent>
    </Tooltip>
  );
}
