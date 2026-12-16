import { useId, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Visible label next to the box. Required. */
  label: string;
}

/**
 * Checkbox with label. Figma: Register a Patient › Patient Information (International, Insurance, JCV, VIP).
 * A real <input type="checkbox"> (keyboard + screen reader), drawn with the design-system icons.
 */
export function Checkbox({ label, className, id, disabled, ...rest }: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <label
      htmlFor={inputId}
      className={cn(
        'inline-flex items-center gap-xs type-body-regular-s text-text-primary',
        disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
        className,
      )}
    >
      <input id={inputId} type="checkbox" disabled={disabled} className="peer sr-only" {...rest} />
      <span className="inline-flex rounded-xs text-text-primary peer-checked:hidden peer-focus-visible:outline-2 peer-focus-visible:outline-border-focus">
        <Icon name="checkbox" size={24} />
      </span>
      <span className="hidden rounded-xs text-element-button peer-checked:inline-flex peer-focus-visible:outline-2 peer-focus-visible:outline-border-focus">
        <Icon name="checkbox-checked" size={24} />
      </span>
      {label}
    </label>
  );
}
