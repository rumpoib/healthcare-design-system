import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { IconButton } from '../IconButton/IconButton';
import { Logo } from '../Logo/Logo';

export interface AppShellProps {
  /** The navigation, normally a <SideNav>. */
  nav: ReactNode;
  /** Page title shown in the header (Figma: "Dashboard", "Appointments" …). Rendered as the page <h1>. */
  title: string;
  /** Header actions on the right, e.g. <IconButton icon="notify" label="Notifications" />. */
  actions?: ReactNode;
  /** Page content. Use <Card>, <Table> etc. inside. */
  children: ReactNode;
  className?: string;
}

/**
 * Full application layout. Figma: UI Kit / Desktop Dashboard.
 *
 * - Desktop (≥ 1280px): navigation fixed on the left, content on the right.
 * - Tablet / mobile: top bar with logo + menu button; the navigation opens as a drawer
 *   (Esc or clicking outside closes it, focus moves into it and back).
 *
 * Every screen of the app should be wrapped in AppShell.
 */
export function AppShell({ nav, title, actions, children, className }: AppShellProps) {
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    drawerRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      menuBtnRef.current?.focus();
    };
  }, [open]);

  return (
    <div className={cn('min-h-screen bg-background-default text-text-primary desktop:grid desktop:grid-cols-[303px_1fr]', className)}>
      {/* Desktop navigation */}
      <div className="hidden bg-background-surface desktop:block">
        <div className="sticky top-0 h-screen">{nav}</div>
      </div>

      {/* Mobile / tablet top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between gap-sm bg-background-surface px-sm py-xs shadow-sm desktop:hidden">
        <Logo size={32} />
        <IconButton
          ref={menuBtnRef}
          icon="menu"
          label="Open menu"
          aria-expanded={open}
          aria-controls={drawerId}
          onClick={() => setOpen(true)}
        />
      </div>

      {/* Mobile / tablet drawer */}
      {open && (
        <div className="fixed inset-0 z-40 desktop:hidden">
          <div className="absolute inset-0 bg-primary-900/50" onClick={() => setOpen(false)} aria-hidden="true" />
          <div
            ref={drawerRef}
            id={drawerId}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute inset-y-0 left-0 flex max-w-[85vw] shadow-lg"
            onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}
          >
            {nav}
            <IconButton icon="close" label="Close menu" onClick={() => setOpen(false)} className="absolute right-xs top-xs" />
          </div>
        </div>
      )}

      {/* Page */}
      <div className="flex min-w-0 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-sm px-sm pt-md tablet:px-md desktop:px-lg desktop:pt-lg">
          <h1 className="type-heading-semibold-m desktop:type-heading-semibold-l">{title}</h1>
          {actions && <div className="flex items-center gap-xs">{actions}</div>}
        </header>
        <main className="flex flex-col gap-md p-sm tablet:p-md desktop:p-lg">{children}</main>
      </div>
    </div>
  );
}
