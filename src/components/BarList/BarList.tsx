import { cn } from '../../lib/cn';

export interface BarListItem {
  label: string;
  value: number;
  /** Text shown at the end of the bar, e.g. "€ 1,450" or "42%". Defaults to the value. */
  display?: string;
}

export interface BarListProps {
  /** Describes the chart for screen readers, e.g. "Admissions by reason". */
  label: string;
  items: BarListItem[];
  /** Value that fills the whole bar. Defaults to the largest value. */
  max?: number;
  className?: string;
}

/**
 * Horizontal bar chart for comparing a few named values (up to ~10).
 * Not in Figma yet — added for the Reports screen. Every value is also written as text.
 */
export function BarList({ label, items, max, className }: BarListProps) {
  const top = max ?? Math.max(1, ...items.map((i) => i.value));
  return (
    <figure className={cn('flex flex-col gap-xs', className)}>
      <figcaption className="sr-only">{label}</figcaption>
      <ul className="flex flex-col gap-sm">
        {items.map((i) => (
          <li key={i.label} className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-sm tablet:grid-cols-[minmax(0,12rem)_1fr_auto]">
            <span className="truncate type-body-regular-s">{i.label}</span>
            <span className="h-3 overflow-hidden rounded-full bg-chart-track" aria-hidden="true">
              <span className="block h-full rounded-full bg-chart-fill" style={{ width: `${Math.max(2, (i.value / top) * 100)}%` }} />
            </span>
            <span className="type-body-semibold-m tabular-nums whitespace-nowrap">{i.display ?? i.value}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
