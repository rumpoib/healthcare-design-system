import { useId } from 'react';
import { cn } from '../../lib/cn';

export type LogoSize = 24 | 32 | 40 | 48;

export interface LogoProps {
  /** Figma: logo-text 24x24 / 32x32 / 40x40 / 48x48. Default 32. */
  size?: LogoSize;
  /** Show the "DocPortal" word mark next to the symbol. Default true. */
  showText?: boolean;
  className?: string;
}

// Figma: mark size and text size per variant (40 uses the 48px mark).
const markSize: Record<LogoSize, number> = { 24: 24, 32: 32, 40: 48, 48: 48 };
const textSize: Record<LogoSize, string> = { 24: '14px', 32: '16px', 40: '20px', 48: '24px' };
const strokeW: Record<LogoSize, number> = { 24: 6, 32: 6, 40: 5, 48: 6 }; // in 48-unit viewBox

/**
 * DocPortal logo. Figma: Components / Navigation / "logo-text".
 * Brand colors are fixed (logos are exempt from WCAG contrast rules).
 */
export function Logo({ size = 32, showText = true, className }: LogoProps) {
  const uid = useId().replace(/:/g, '');
  const m = markSize[size];
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <svg width={m} height={m} viewBox="0 0 48 48" fill="none" role="img" aria-label={showText ? undefined : 'DocPortal'} aria-hidden={showText || undefined}>
        <rect x="18.9627" y="3" width="10.0744" height="42" rx="5.03721" strokeWidth={strokeW[size]} stroke={`url(#${uid}a)`} />
        <rect x="3" y="18.9628" width="42" height="10.0744" rx="5.03721" strokeWidth={strokeW[size]} stroke={`url(#${uid}b)`} />
        <defs>
          <linearGradient id={`${uid}a`} x1="36.8512" y1="45.5627" x2="13.8766" y2="1.78098" gradientUnits="userSpaceOnUse">
            <stop offset="0.361821" stopColor="#136FC3" />
            <stop offset="0.865267" stopColor="#4AE3BD" />
          </linearGradient>
          <linearGradient id={`${uid}b`} x1="48" y1="15.9628" x2="-3.9157" y2="28.2252" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4DA1F1" />
            <stop offset="0.515141" stopColor="#4AE3BD" />
          </linearGradient>
        </defs>
      </svg>
      {showText && (
        <span className="font-secondary font-bold leading-none text-element-logo-text" style={{ fontSize: textSize[size] }}>
          DocPortal
        </span>
      )}
    </span>
  );
}
