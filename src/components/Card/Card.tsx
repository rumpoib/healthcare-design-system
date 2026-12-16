import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';

/* ---------- Card ---------- */

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Optional title (Heading/SemiBold/S). */
  title?: string;
  /** Optional element on the right of the title, e.g. a Button or icon button. */
  action?: ReactNode;
  children?: ReactNode;
}

/**
 * Base container for dashboard content. Figma: Cards page (white surface, 12px radius, 24px padding).
 * Build specific cards by composing content inside it.
 */
export function Card({ title, action, children, className, ...rest }: CardProps) {
  return (
    <section className={cn('flex flex-col gap-sm rounded-md bg-background-surface p-md text-text-primary', className)} {...rest}>
      {(title || action) && (
        <header className="flex flex-wrap items-center justify-between gap-sm">
          {title && <h2 className="type-heading-semibold-s">{title}</h2>}
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

/* ---------- StatCard ---------- */

export interface StatCardProps {
  /** e.g. "Total patients" */
  title: string;
  /** Main number, already formatted, e.g. "10,421". */
  value: string;
  /** Change, already formatted, e.g. "+15.2%". */
  change?: string;
  /** Is the change good or bad? Controls color AND arrow (not color alone). */
  trend?: 'positive' | 'negative';
  /** Small note, e.g. "Data obtained for the last 7 days". */
  description?: string;
  className?: string;
}

/** KPI card. Figma: Cards / "cards-dashboard" (increase / decrease). */
export function StatCard({ title, value, change, trend = 'positive', description, className }: StatCardProps) {
  return (
    <Card className={className}>
      <h2 className="type-heading-semibold-s">{title}</h2>
      <div className="flex flex-wrap items-center gap-sm">
        <span className="type-heading-semibold-l">{value}</span>
        {change && (
          <span className={cn('inline-flex items-center type-body-regular-s', trend === 'positive' ? 'text-state-success' : 'text-state-error')}>
            <Icon name={trend === 'positive' ? 'arrow-up' : 'arrow-down'} size={16} />
            {change}
            <span className="sr-only">{trend === 'positive' ? '(increase)' : '(decrease)'}</span>
          </span>
        )}
      </div>
      {description && <p className="type-body-regular-s">{description}</p>}
    </Card>
  );
}

/* ---------- AppointmentCard ---------- */

export interface AppointmentCardProps {
  patientName: string;
  /** Appointment type, e.g. "Consultation". */
  type: string;
  /** Formatted time, e.g. "11:00 AM". */
  time: string;
  /** Formatted price, e.g. "€ 40". */
  price?: string;
  /** Shows the round call button. */
  onCall?: () => void;
  /** Shows the "more" (…) button. */
  onMore?: () => void;
  className?: string;
}

const roundIconBtn =
  'inline-flex items-center justify-center rounded-lg bg-element-button p-xxs text-text-on-color transition-colors hover:bg-action-primary-hover hover:text-action-primary-hover-text';

/** One upcoming appointment. Figma: Cards / "patients" (used in "Upcoming Appointments"). */
export function AppointmentCard({ patientName, type, time, price, onCall, onMore, className }: AppointmentCardProps) {
  return (
    <article className={cn('flex flex-col gap-xs bg-background-surface p-md text-text-primary', className)}>
      <div className="flex items-center justify-between gap-sm">
        <div className="flex flex-col gap-xs">
          <span className="type-body-regular-s">{patientName}</span>
          <h3 className="type-heading-semibold-s">{type}</h3>
        </div>
        {onCall && (
          <button type="button" onClick={onCall} className={roundIconBtn} aria-label={`Call ${patientName}`}>
            <Icon name="phone" size={24} />
          </button>
        )}
      </div>
      <div className="flex items-end justify-between gap-sm">
        <div className="flex items-center gap-lg type-body-regular-s">
          <span className="inline-flex items-center gap-xs">
            <Icon name="time" size={32} className="text-element-button" />
            {time}
          </span>
          {price && <span>{price}</span>}
        </div>
        {onMore && (
          <button type="button" onClick={onMore} className="rounded-xs" aria-label={`More options for ${patientName}`}>
            <Icon name="ellipsis" size={24} />
          </button>
        )}
      </div>
    </article>
  );
}
