import type { InputHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';

export interface SearchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Accessible name, e.g. "Търсене на пациенти". Required because there is no visible label. */
  'aria-label': string;
}

/**
 * Pill-shaped search field with a search icon. Figma: Components / Fields / "search".
 * Width is fluid — control it with the parent layout.
 */
export function Search({ className, placeholder = 'Search', ...rest }: SearchProps) {
  return (
    <div
      role="search"
      className={cn(
        'flex w-full items-center gap-xs rounded-xl border-w-md border-solid border-text-secondary bg-background-surface px-sm py-3',
        'transition-colors hover:border-text-primary focus-within:border-border-focus',
        className,
      )}
    >
      <input
        type="search"
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent type-label-200 text-text-primary outline-none placeholder:text-text-secondary [&::-webkit-search-cancel-button]:hidden"
        {...rest}
      />
      <Icon name="search" size={24} className="text-text-primary" />
    </div>
  );
}
