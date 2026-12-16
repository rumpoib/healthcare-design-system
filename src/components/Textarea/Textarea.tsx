import { useId, type TextareaHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { fieldBox, FieldLabel, FieldMessage } from '../Field/Field';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Visible label above the field. */
  label: string;
  help?: string;
  /** Error message; turns the field red. */
  error?: string;
}

/**
 * Multi-line text field. Figma: Register a Patient › Address, Special Note.
 * Same look as Input; default 4 rows.
 */
export function Textarea({ label, help, error, disabled, rows = 4, className, id, ...rest }: TextareaProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const msgId = `${fieldId}-msg`;
  const message = error ?? help;
  return (
    <div className={cn('flex w-full flex-col gap-xs', className)}>
      <FieldLabel htmlFor={fieldId}>{label}</FieldLabel>
      <div className={cn(fieldBox({ error: !!error, disabled }), 'h-auto items-start py-3')}>
        <textarea
          id={fieldId}
          rows={rows}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? msgId : undefined}
          className="min-w-0 flex-1 resize-y bg-transparent text-inherit outline-none placeholder:text-text-secondary disabled:cursor-not-allowed"
          {...rest}
        />
      </div>
      {message && (
        <FieldMessage id={msgId} error={!!error}>
          {message}
        </FieldMessage>
      )}
    </div>
  );
}
