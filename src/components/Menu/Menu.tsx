import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '../../lib/cn';
import { Icon, type IconName } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';

export interface MenuItem {
  label: string;
  onSelect: () => void;
  icon?: IconName;
  /** Destructive action (Cancel, Delete) — shown in red. */
  danger?: boolean;
}

export interface MenuProps {
  /** Accessible name of the trigger button, e.g. "More options for Joyce Doe". */
  label: string;
  items: MenuItem[];
  /** Trigger icon. Default `ellipsis` (⋯). */
  icon?: IconName;
  /** Which edge of the trigger the menu lines up with. Default `right`. */
  align?: 'left' | 'right';
  className?: string;
}

/**
 * Small action menu opened from an icon button ("⋯ More").
 * Not in Figma yet. ARIA menu pattern: ↑/↓ Home End move, Enter/Space select, Esc closes, focus returns.
 */
export function Menu({ label, items, icon = 'ellipsis', align = 'right', className }: MenuProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    (list.current?.children[active] as HTMLElement | undefined)?.focus();
  }, [open, active]);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const closeAndFocus = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const select = (i: number) => {
    closeAndFocus();
    items[i].onSelect();
  };
  const onKey = (e: KeyboardEvent) => {
    const last = items.length - 1;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => (a === last ? 0 : a + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => (a === 0 ? last : a - 1)); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
    else if (e.key === 'End') { e.preventDefault(); setActive(last); }
    else if (e.key === 'Escape') { e.preventDefault(); closeAndFocus(); }
    else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <div ref={root} className={cn('relative inline-flex', className)}>
      <IconButton
        ref={trigger}
        icon={icon}
        label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => { setActive(0); setOpen((o) => !o); }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            setActive(e.key === 'ArrowDown' ? 0 : items.length - 1);
            setOpen(true);
          }
        }}
      />
      {open && (
        <ul
          ref={list}
          id={id}
          role="menu"
          aria-label={label}
          onKeyDown={onKey}
          className={cn(
            'absolute top-full z-20 mt-xxs flex min-w-[14rem] flex-col gap-xxs rounded-md bg-background-surface p-xxs shadow-md',
            align === 'right' ? 'right-0' : 'left-0',
          )}
        >
          {items.map((item, i) => (
            <li
              key={item.label}
              role="menuitem"
              tabIndex={-1}
              onClick={() => select(i)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), select(i))}
              onMouseEnter={() => setActive(i)}
              className={cn(
                'flex cursor-pointer items-center gap-xs rounded-sm px-sm py-xs type-body-regular-s outline-none',
                item.danger ? 'text-state-error' : 'text-text-primary',
                i === active ? 'bg-option-hover' : 'hover:bg-option-default',
                'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-focus',
              )}
            >
              {item.icon && <Icon name={item.icon} size={24} />}
              {item.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
