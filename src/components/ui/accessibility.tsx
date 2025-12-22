import { useState, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

/* ============================================
   Keyboard Navigation Hook
   For arrow key navigation in lists
   ============================================ */

export function useKeyboardNavigation<T>(
  items: T[],
  options?: {
    onSelect?: (item: T, index: number) => void;
    onEscape?: () => void;
    initialIndex?: number;
    loop?: boolean;
  }
) {
  const [activeIndex, setActiveIndex] = useState(options?.initialIndex ?? -1);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (items.length === 0) return;

      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowRight':
          event.preventDefault();
          setActiveIndex((prev) => {
            const next = prev + 1;
            if (next >= items.length) {
              return options?.loop ? 0 : items.length - 1;
            }
            return next;
          });
          break;

        case 'ArrowUp':
        case 'ArrowLeft':
          event.preventDefault();
          setActiveIndex((prev) => {
            const next = prev - 1;
            if (next < 0) {
              return options?.loop ? items.length - 1 : 0;
            }
            return next;
          });
          break;

        case 'Enter':
        case ' ':
          event.preventDefault();
          if (activeIndex >= 0 && activeIndex < items.length) {
            options?.onSelect?.(items[activeIndex], activeIndex);
          }
          break;

        case 'Escape':
          event.preventDefault();
          setActiveIndex(-1);
          options?.onEscape?.();
          break;

        case 'Home':
          event.preventDefault();
          setActiveIndex(0);
          break;

        case 'End':
          event.preventDefault();
          setActiveIndex(items.length - 1);
          break;
      }
    },
    [items, activeIndex, options]
  );

  return {
    activeIndex,
    setActiveIndex,
    handleKeyDown,
    isActive: (index: number) => index === activeIndex,
  };
}

/* ============================================
   Skip Link Component
   For keyboard accessibility
   ============================================ */

interface SkipLinkProps {
  targetId: string;
  children?: React.ReactNode;
}

export function SkipLink({ targetId, children = 'Skip to main content' }: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className={cn(
        'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50',
        'bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
      )}
    >
      {children}
    </a>
  );
}

/* ============================================
   Focus Trap Component
   Traps focus within a container
   ============================================ */

export function useFocusTrap(isActive: boolean, containerRef: React.RefObject<HTMLElement>) {
  useEffect(() => {
    if (!isActive || !containerRef.current) return;

    const container = containerRef.current;
    const focusableElements = container.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTabKey = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;

      if (event.shiftKey) {
        if (document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    container.addEventListener('keydown', handleTabKey);
    firstElement?.focus();

    return () => {
      container.removeEventListener('keydown', handleTabKey);
    };
  }, [isActive, containerRef]);
}

/* ============================================
   Visually Hidden Component
   For screen reader only content
   ============================================ */

export function VisuallyHidden({ children, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className="sr-only" {...props}>
      {children}
    </span>
  );
}

/* ============================================
   Announce Component
   For dynamic content announcements
   ============================================ */

interface AnnounceProps {
  message: string;
  priority?: 'polite' | 'assertive';
}

export function Announce({ message, priority = 'polite' }: AnnounceProps) {
  return (
    <div
      role="status"
      aria-live={priority}
      aria-atomic="true"
      className="sr-only"
    >
      {message}
    </div>
  );
}

/* ============================================
   Pagination with Keyboard Support
   ============================================ */

interface KeyboardPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function KeyboardPagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: KeyboardPaginationProps) {
  const handleKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        if (currentPage > 1) onPageChange(currentPage - 1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        if (currentPage < totalPages) onPageChange(currentPage + 1);
        break;
      case 'Home':
        event.preventDefault();
        onPageChange(1);
        break;
      case 'End':
        event.preventDefault();
        onPageChange(totalPages);
        break;
    }
  };

  return (
    <nav
      role="navigation"
      aria-label="Pagination"
      className={cn('flex items-center gap-2', className)}
      onKeyDown={handleKeyDown}
    >
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <span className="text-sm text-muted-foreground" aria-current="page">
        Page {currentPage} of {totalPages}
      </span>
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </nav>
  );
}

/* ============================================
   Selection Indicator
   Visual feedback for selected items
   ============================================ */

interface SelectionIndicatorProps {
  isSelected: boolean;
  className?: string;
}

export function SelectionIndicator({ isSelected, className }: SelectionIndicatorProps) {
  if (!isSelected) return null;

  return (
    <span className={cn('text-primary', className)} aria-hidden="true">
      <CheckCircle className="h-4 w-4" />
    </span>
  );
}
