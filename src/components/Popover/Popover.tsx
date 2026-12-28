import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { IconButton, type IconButtonProps } from '../IconButton/IconButton';
import type { IconName } from '../Icon/Icon';

export interface PopoverProps {
  /** Trigger icon, e.g. `notify`. */
  icon: IconName;
  /** Accessible name of the trigger and the panel, e.g. "Notifications". */
  label: string;
  /** Panel title (visible). Defaults to `label`. */
  title?: string;
  /** Small number on the trigger, e.g. unread count. Hidden when 0. */
  badge?: number;
  /** Trigger style. Default `raised` (page header). */
  variant?: IconButtonProps['variant'];
  size?: IconButtonProps['size'];
  /** Panel content. Receives `close` to close the panel from inside. */
  children: ReactNode | ((close: () => void) => ReactNode);
  className?: string;
}

/**
 * Panel that opens under an icon button and stays attached to it (e.g. Notifications).
 * Not in Figma yet. Non-modal: Esc or a click outside closes it, focus moves into the panel and back.
 */
export function Popover({ icon, label, title, badge = 0, variant = 'raised', size = 32, children, className }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    heading.current?.focus();
    const onDown = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={cn('relative inline-flex', className)}>
      <IconButton
        ref={trigger}
        icon={icon}
        variant={variant}
        size={size}
        label={badge > 0 ? `${label}, ${badge} unread` : label}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen((o) => !o)}
      />
      {badge > 0 && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-xxs -top-xxs inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-state-error px-xxs type-body-semibold-s leading-none text-text-on-state"
        >
          {badge}
        </span>
      )}
      {open && (
        <div
          id={id}
          role="dialog"
          aria-label={title ?? label}
          className="absolute right-0 top-full z-30 mt-xs flex w-[24rem] max-w-[calc(100vw-2rem)] flex-col gap-sm rounded-md bg-background-surface p-sm text-text-primary shadow-lg"
        >
          <h2 ref={heading} tabIndex={-1} className="type-heading-semibold-s outline-none">{title ?? label}</h2>
          {typeof children === 'function' ? children(close) : children}
        </div>
      )}
    </div>
  );
}
