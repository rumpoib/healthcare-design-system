import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '../../lib/cn';
import { fieldBox, FieldLabel, FieldMessage } from '../Field/Field';
import { Icon } from '../Icon/Icon';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  /** Visible label above the field. */
  label: string;
  options: SelectOption[];
  /** Selected value (controlled). */
  value?: string;
  /** Called with the new value when the user picks an option. */
  onChange?: (value: string) => void;
  /** Text shown when nothing is selected. */
  placeholder?: string;
  help?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * Dropdown select. Figma: trigger = Components / Fields / "input" (with down arrow),
 * options = "interactive-selection". Fully keyboard accessible (ARIA listbox pattern):
 * ↑/↓ move, Enter/Space select, Esc closes, Home/End jump, typing a letter jumps to it.
 */
export function Select({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select…',
  help,
  error,
  disabled,
  className,
}: SelectProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = options[selectedIndex];
  const message = error ?? help;

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !rootRef.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  useEffect(() => {
    if (open && active >= 0) listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const move = (from: number, step: number) => {
    let i = from;
    for (let n = 0; n < options.length; n++) {
      i = (i + step + options.length) % options.length;
      if (!options[i].disabled) return i;
    }
    return from;
  };
  const openList = () => {
    setOpen(true);
    setActive(selectedIndex >= 0 ? selectedIndex : move(-1, 1));
  };
  const choose = (i: number) => {
    if (options[i]?.disabled) return;
    onChange?.(options[i].value);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled) return;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); setActive((a) => move(a, 1)); break;
      case 'ArrowUp': e.preventDefault(); setActive((a) => move(a, -1)); break;
      case 'Home': e.preventDefault(); setActive(move(-1, 1)); break;
      case 'End': e.preventDefault(); setActive(move(options.length, -1)); break;
      case 'Enter': case ' ': e.preventDefault(); choose(active); break;
      case 'Escape': case 'Tab': setOpen(false); break;
      default:
        if (e.key.length === 1) {
          const i = options.findIndex((o) => !o.disabled && o.label.toLowerCase().startsWith(e.key.toLowerCase()));
          if (i >= 0) setActive(i);
        }
    }
  };

  return (
    <div ref={rootRef} className={cn('relative flex w-full flex-col gap-xs', className)}>
      <FieldLabel id={`${id}-label`}>{label}</FieldLabel>
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label`}
        aria-activedescendant={open && active >= 0 ? `${id}-opt-${active}` : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? `${id}-msg` : undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={cn(fieldBox({ error: !!error, disabled }), 'text-left focus-visible:outline-none', open && !error && 'border-w-md border-border-focus')}
      >
        <span className={cn('min-w-0 flex-1 truncate', !selected && 'text-text-secondary')}>
          {selected ? selected.label : placeholder}
        </span>
        <Icon name="arrow-down" size={24} className={cn('transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="absolute top-full z-10 mt-xs flex max-h-72 w-full flex-col gap-xxs overflow-auto rounded-md bg-background-surface p-xxs shadow-md"
        >
          {options.map((o, i) => {
            const isSelected = i === selectedIndex;
            return (
              <li
                key={o.value}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={isSelected}
                aria-disabled={o.disabled || undefined}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(i)}
                className={cn(
                  'flex cursor-pointer items-center justify-between gap-xs rounded-md px-sm py-3 type-label-200',
                  isSelected
                    ? 'bg-option-selected text-text-on-color'
                    : i === active
                      ? 'bg-option-hover text-text-primary'
                      : 'bg-option-default text-text-primary',
                  i === active && 'outline-2 outline-border-focus -outline-offset-2',
                  o.disabled && 'cursor-not-allowed opacity-50',
                )}
              >
                {o.label}
                {isSelected && (
                  // Check mark so selection is not shown by color alone (WCAG 1.4.1).
                  <Icon
                    name="checkbox-checked"
                    size={24}
                    style={{ ['--icon-inner' as string]: 'var(--ds-color-option-selected)' }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}

      {message && (
        <FieldMessage id={`${id}-msg`} error={!!error}>
          {message}
        </FieldMessage>
      )}
    </div>
  );
}
