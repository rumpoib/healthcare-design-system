import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Icon, type IconName } from '../Icon/Icon';

export type ButtonSize = 'lg' | 'md' | 'sm';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: size LG / MD / SM. Default `md`. */
  size?: ButtonSize;
  /** `primary` (default) or `danger` for destructive actions like Clear / Delete. */
  variant?: 'primary' | 'danger';
  /** Optional icon shown after the label (Figma: "has icon"). */
  icon?: IconName;
  /** Button text. Omit for an icon-only button — then `aria-label` is REQUIRED. */
  children?: ReactNode;
}

const sizeClasses: Record<ButtonSize, string> = {
  lg: 'px-md py-sm type-body-semibold-l',
  md: 'px-sm py-3 type-body-semibold-m',
  sm: 'px-3 py-xxs type-body-semibold-s',
};
const iconSize: Record<ButtonSize, 16 | 24 | 32> = { lg: 32, md: 24, sm: 16 };

/**
 * Primary action button. Figma: Components / Buttons / "buttons".
 * States (hover, pressed, focus, disabled) are handled automatically.
 */
export function Button({ size = 'md', variant = 'primary', icon, children, className, type = 'button', ...rest }: ButtonProps) {
  if (import.meta.env.DEV && !children && !rest['aria-label']) {
    console.warn('Button: icon-only buttons need an aria-label.');
  }
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-xs rounded-sm whitespace-nowrap transition-colors text-text-on-color',
        variant === 'danger'
          ? 'bg-action-danger hover:brightness-90 active:brightness-75'
          : cn(
              'bg-action-primary',
              'hover:bg-action-primary-hover hover:text-action-primary-hover-text hover:shadow-[inset_0_0_0_var(--ds-stroke-width-md)_var(--ds-color-action-primary)]',
              'active:bg-action-primary-pressed active:text-text-on-color active:shadow-none',
              // Static state preview for documentation only: <Button data-preview="hover|pressed|focus">
              'data-[preview=hover]:bg-action-primary-hover data-[preview=hover]:text-action-primary-hover-text data-[preview=hover]:shadow-[inset_0_0_0_var(--ds-stroke-width-md)_var(--ds-color-action-primary)]',
              'data-[preview=pressed]:bg-action-primary-pressed',
            ),
        'focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_var(--ds-stroke-width-md)_var(--ds-color-background-surface),0_0_0_var(--ds-stroke-width-md)_var(--ds-color-border-focus)]',
        'data-[preview=focus]:shadow-[inset_0_0_0_var(--ds-stroke-width-md)_var(--ds-color-background-surface),0_0_0_var(--ds-stroke-width-md)_var(--ds-color-border-focus)]',
        'disabled:cursor-not-allowed disabled:bg-action-disabled disabled:text-text-on-color disabled:shadow-none disabled:brightness-100',
        sizeClasses[size],
        className,
      )}
      {...rest}
    >
      {children}
      {icon && <Icon name={icon} size={iconSize[size]} />}
    </button>
  );
}
