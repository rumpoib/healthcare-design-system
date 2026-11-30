import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export type BadgeTone = 'success' | 'warning' | 'error' | 'info';

export interface BadgeProps {
  /** Meaning of the status. Figma: "Component 1" status = conf / wait / canc. */
  tone: BadgeTone;
  /** Visible status text, e.g. "Confirmed". Always use text — never color alone. */
  children: ReactNode;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  success: 'bg-state-success',
  warning: 'bg-state-warning',
  error: 'bg-state-error',
  info: 'bg-state-info',
};

/**
 * Status pill. Figma: Cards page / "Component 1" (Waiting · Confirmed · Cancelled).
 * Typical mapping: Confirmed → success, Waiting/Pending → warning, Cancelled → error.
 */
export function Badge({ tone, children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center whitespace-nowrap rounded-lg px-sm py-xxs type-body-regular-s text-text-on-state',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
