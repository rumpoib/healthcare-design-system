import { useEffect, useId, useRef, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';

export interface ModalProps {
  open: boolean;
  /** Called on close button, Esc, or click on the backdrop. */
  onClose: () => void;
  /** Dialog title (rendered as <h2>, also the accessible name). */
  title: string;
  children: ReactNode;
  /** `md` ≈ 560px (confirmations, short forms), `lg` ≈ 920px (multi-column forms). Default `md`. */
  size?: 'md' | 'lg';
  className?: string;
}

/**
 * Modal dialog. Figma: Desktop Dashboard › Patients › "Register a Patient".
 * Uses the native <dialog>: focus is trapped inside, Esc closes, focus returns to the opener.
 */
export function Modal({ open, onClose, title, children, size = 'md', className }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === ref.current && onClose()}
      className={cn(
        'm-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-auto rounded-md bg-background-surface p-0 text-text-primary shadow-lg backdrop:bg-overlay',
        size === 'lg' ? 'max-w-[920px]' : 'max-w-[560px]',
        className,
      )}
    >
      {open && (
        <div className="flex flex-col gap-md p-sm tablet:p-md">
          <header className="flex items-start justify-between gap-sm">
            <h2 id={titleId} className="type-heading-semibold-m">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex shrink-0 items-center justify-center rounded-xs bg-element-button p-xxs text-text-on-color transition-colors hover:bg-action-primary-hover hover:text-action-primary-hover-text"
            >
              <Icon name="close" size={24} />
            </button>
          </header>
          {children}
        </div>
      )}
    </dialog>
  );
}
