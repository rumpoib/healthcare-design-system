import { cn } from '../../lib/cn';

export interface GaugeProps {
  /** Progress 0–100. */
  value: number;
  /** Accessible description, e.g. "Sales goal: 72% reached". */
  label: string;
  /** Text in the middle. Defaults to "<value>%". */
  centerText?: string;
  className?: string;
}

/**
 * Half-circle progress gauge. Figma: Cards / "sales-goal" (72%).
 * Scales to the width of its container.
 */
export function Gauge({ value, label, centerText, className }: GaugeProps) {
  const v = Math.max(0, Math.min(100, value));
  const r = 160;
  const cx = 200;
  const cy = 190;
  const angle = Math.PI * (1 - v / 100);
  const knobX = cx + r * Math.cos(angle);
  const knobY = cy - r * Math.sin(angle);
  const arc = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  const length = Math.PI * r;
  return (
    <svg viewBox="0 0 400 220" role="img" aria-label={label} className={cn('w-full', className)}>
      <path d={arc} fill="none" stroke="var(--ds-color-chart-track)" strokeWidth="32" strokeLinecap="round" />
      <path
        d={arc}
        fill="none"
        stroke="var(--ds-color-chart-fill)"
        strokeWidth="32"
        strokeLinecap="round"
        strokeDasharray={`${(length * v) / 100} ${length}`}
      />
      <circle cx={knobX} cy={knobY} r="22" fill="var(--ds-color-chart-fill)" stroke="var(--ds-color-background-surface)" strokeWidth="6" />
      <text
        x={cx}
        y={cy - 10}
        textAnchor="middle"
        fill="var(--ds-color-text-primary)"
        style={{ font: '700 72px var(--ds-font-family-secondary)' }}
      >
        {centerText ?? `${Math.round(v)}%`}
      </text>
    </svg>
  );
}
