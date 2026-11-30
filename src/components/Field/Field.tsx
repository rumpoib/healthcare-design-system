import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';

/**
 * Shared field parts (label, box, help/error text) used by Input and Select.
 * Not exported for direct use — use <Input> or <Select>.
 */

export const fieldBox = (opts: { error?: boolean; disabled?: boolean }) =>
  cn(
    'flex h-12 w-full items-center gap-xs rounded-md px-sm shadow-sm transition-colors',
    'type-label-200 text-text-primary',
    opts.disabled
      ? 'cursor-not-allowed bg-background-disabled text-text-secondary'
      : opts.error
        ? 'bg-background-surface border-w-md border-solid border-state-error text-state-error'
        : cn(
            'bg-background-surface border border-solid border-border-strong',
            'hover:border-text-primary',
            'focus-within:border-w-md focus-within:border-border-focus',
          ),
  );

export function FieldLabel({ htmlFor, id, children }: { htmlFor?: string; id?: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} id={id} className="type-body-semibold-s text-text-secondary">
      {children}
    </label>
  );
}

export function FieldMessage({ id, error, children }: { id: string; error?: boolean; children: ReactNode }) {
  return (
    <p id={id} className={cn('flex items-start gap-xs type-body-regular-s', error ? 'text-state-error' : 'text-text-secondary')}>
      {error && <Icon name="warning" size={24} />}
      <span>{children}</span>
    </p>
  );
}
