import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';

export interface TableColumn<Row> {
  /** Property of the row to show (and to sort by). */
  key: keyof Row & string;
  /** Header text. */
  header: string;
  /** Show the sort button in the header. Figma: Header / "has icon". */
  sortable?: boolean;
  /** Custom cell content, e.g. a <Badge>. Defaults to the raw value. */
  render?: (row: Row) => ReactNode;
  /** Text alignment. Use 'right' for numbers and money. */
  align?: 'left' | 'right';
  /** Hide this column on mobile (< 768px) to keep the table readable. */
  hideOnMobile?: boolean;
}

export interface TableProps<Row> {
  /** Describes the table for screen readers, e.g. "Patient list". Shown visually only if `showCaption`. */
  caption: string;
  showCaption?: boolean;
  columns: TableColumn<Row>[];
  rows: Row[];
  /** Unique key per row. */
  rowKey: (row: Row) => string;
  /** `filled` = grey header row (Figma: Tables page). `plain` = white header with a line (Figma: dashboard screens). Default `filled`. */
  header?: 'filled' | 'plain';
  /** Shown when `rows` is empty. */
  emptyText?: string;
  className?: string;
}

type Sort = { key: string; dir: 'asc' | 'desc' } | null;

/**
 * Data table. Figma: Tables page / Header + Cell + Column (as used in the Dashboard screens).
 * Sorting is built in for columns with `sortable`. Scrolls horizontally on small screens.
 */
export function Table<Row extends object>({
  caption,
  showCaption,
  columns,
  rows,
  rowKey,
  emptyText = 'No data',
  header = 'filled',
  className,
}: TableProps<Row>) {
  const [sort, setSort] = useState<Sort>(null);
  // When the table is wider than its box (phones), the box scrolls sideways. Make it focusable then,
  // so keyboard users can scroll it with the arrow keys (WCAG 2.1.1).
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const check = () => setScrollable(el.scrollWidth > el.clientWidth + 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [rows.length, columns.length]);

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const factor = sort.dir === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const x = a[sort.key as keyof Row] as unknown;
      const y = b[sort.key as keyof Row] as unknown;
      if (typeof x === 'number' && typeof y === 'number') return (x - y) * factor;
      return String(x).localeCompare(String(y), undefined, { numeric: true }) * factor;
    });
  }, [rows, sort]);

  const toggleSort = (key: string) =>
    setSort((s) => (s?.key === key ? (s.dir === 'asc' ? { key, dir: 'desc' } : null) : { key, dir: 'asc' }));

  return (
    <div
      ref={scrollRef}
      className={cn('w-full overflow-x-auto rounded-sm bg-background-surface', className)}
      {...(scrollable ? { tabIndex: 0, role: 'region', 'aria-label': `${caption} (scrolls sideways)` } : {})}
    >
      <table className="w-full border-collapse text-left">
        <caption className={cn('text-left type-heading-semibold-s', showCaption ? 'pb-sm' : 'sr-only')}>{caption}</caption>
        <thead>
          <tr className={header === 'plain' ? 'border-b border-text-secondary' : 'bg-table-header'}>
            {columns.map((c, ci) => {
              const active = sort?.key === c.key;
              const ariaSort = active ? (sort!.dir === 'asc' ? 'ascending' : 'descending') : c.sortable ? 'none' : undefined;
              return (
                <th
                  key={`${c.key}-${ci}`}
                  scope="col"
                  aria-sort={ariaSort}
                  className={cn(
                    'h-10 px-3 py-xs whitespace-nowrap text-text-primary',
                    header === 'plain' ? 'type-body-semibold-m' : 'type-body-semibold-s',
                    c.align === 'right' && 'text-right',
                    c.hideOnMobile && 'hidden tablet:table-cell',
                  )}
                >
                  {c.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(c.key)}
                      className={cn('inline-flex w-full items-center gap-xs rounded-xs', c.align === 'right' ? 'justify-end' : 'justify-between')}
                    >
                      {c.header}
                      <Icon
                        name={active && sort!.dir === 'desc' ? 'arrow-down' : 'arrow-up'}
                        size={24}
                        className={active ? '' : 'opacity-50'}
                      />
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-3 py-md text-center type-body-regular-s text-text-secondary">
                {emptyText}
              </td>
            </tr>
          ) : (
            sorted.map((row) => (
              <tr key={rowKey(row)} className="border-b border-border-default transition-colors last:border-b-0 hover:bg-table-row-hover">
                {columns.map((c, ci) => (
                  <td
                    key={`${c.key}-${ci}`}
                    className={cn(
                      'h-11 px-3 py-xs type-body-regular-s text-text-primary',
                      c.align === 'right' && 'text-right tabular-nums',
                      c.hideOnMobile && 'hidden tablet:table-cell',
                    )}
                  >
                    {c.render ? c.render(row) : String(row[c.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
