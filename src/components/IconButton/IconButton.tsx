import type { ButtonHTMLAttributes, Ref } from 'react';
import { cn } from '../../lib/cn';
import { Icon, type IconName } from '../Icon/Icon';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconName;
  /** Accessible name — REQUIRED, because the button has no visible text. E.g. "Notifications". */
  label: string;
  /** `ghost` = transparent. `filled` = round blue (call). `raised` = white square with shadow (page header, Figma). Default `ghost`. */
  variant?: 'ghost' | 'filled' | 'raised';
  size?: 24 | 32;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * Button with only an icon. Used in the page header (notifications, settings, help)
 * and in cards (call, more). Figma: Dashboard header icons; Cards / patients (phone).
 */
export function IconButton({ icon, label, variant = 'ghost', size = 24, className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full p-xs transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        variant === 'filled'
          ? 'bg-element-button text-text-on-color hover:bg-action-primary-hover hover:text-action-primary-hover-text'
          : variant === 'raised'
            ? 'rounded-sm bg-background-surface text-text-primary shadow-sm hover:bg-option-default'
            : 'text-text-primary hover:bg-option-default',
        className,
      )}
      {...rest}
    >
      <Icon name={icon} size={size} />
    </button>
  );
}
