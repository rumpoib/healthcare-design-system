import { useId, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { fieldBox, FieldLabel, FieldMessage } from '../Field/Field';
import { Icon, type IconName } from '../Icon/Icon';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Visible label above the field. Always provide one (accessibility). */
  label: string;
  /** Helper text below the field. */
  help?: string;
  /** Error message. When set, the field turns red and the message replaces `help`. */
  error?: string;
  /** Optional trailing icon, e.g. "calendar" for a date field. */
  icon?: IconName;
}

/**
 * Text input with label, help and error message. Figma: Components / Fields / "input".
 * Width is fluid (fills its container) — control width with the parent layout.
 */
export function Input({ label, help, error, icon, disabled, className, id, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const msgId = `${inputId}-msg`;
  const message = error ?? help;
  return (
    <div className={cn('flex w-full flex-col gap-xs', className)}>
      <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
      <div className={fieldBox({ error: !!error, disabled })}>
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? msgId : undefined}
          className="min-w-0 flex-1 bg-transparent text-inherit outline-none placeholder:text-text-secondary disabled:cursor-not-allowed"
          {...rest}
        />
        {icon && <Icon name={icon} size={24} className="text-text-primary" />}
      </div>
      {message && (
        <FieldMessage id={msgId} error={!!error}>
          {message}
        </FieldMessage>
      )}
    </div>
  );
}
