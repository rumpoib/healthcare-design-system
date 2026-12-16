import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Avatar } from '../Avatar/Avatar';
import { Icon, type IconName } from '../Icon/Icon';
import { Logo } from '../Logo/Logo';

export interface SideNavItem {
  id: string;
  label: string;
  icon: IconName;
  href: string;
}

export interface SideNavProps {
  items: SideNavItem[];
  /** `id` of the current page's item. */
  activeId: string;
  /** Signed-in user shown under the logo. */
  user?: { name: string; role?: string; avatarSrc?: string };
  /** Optional content at the bottom, e.g. a call-to-action or the dashboard owner. */
  footer?: ReactNode;
  /** Called on item click (for client-side routing). Links still work without it. */
  onNavigate?: (item: SideNavItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

/**
 * Vertical app navigation. Figma: Components / Navigation / "menu-nav"
 * + menu items (home, appointments, patients, payments, medications, reports) inactive / active.
 * Width 303px on desktop; use inside a layout that hides or collapses it on small screens.
 */
export function SideNav({ items, activeId, user, footer, onNavigate, className }: SideNavProps) {
  return (
    <aside className={cn('flex h-full w-[303px] shrink-0 flex-col justify-between gap-lg bg-background-surface p-md', className)}>
      <div className="flex flex-col gap-md">
        <Logo size={48} />
        {user && (
          <div className="flex items-center gap-3">
            <Avatar name={user.name} src={user.avatarSrc} size={48} />
            <div className="flex flex-col gap-xxs type-body-regular-m text-text-primary">
              <span className="type-heading-semibold-s">{user.name}</span>
              {user.role && <span className="text-text-secondary">{user.role}</span>}
            </div>
          </div>
        )}
        <nav aria-label="Main">
          <ul className="flex flex-col gap-sm">
            {items.map((item) => {
              const active = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={onNavigate ? (e) => onNavigate(item, e) : undefined}
                    className={cn(
                      'flex items-center gap-xs rounded-md p-xs type-heading-semibold-s transition-colors',
                      active
                        ? 'border-r-8 border-solid border-nav-active-indicator bg-nav-active text-nav-active-text'
                        : 'text-text-primary hover:bg-option-default',
                    )}
                  >
                    <Icon name={item.icon} size={32} />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      {footer}
    </aside>
  );
}
