import type { SVGProps } from 'react';
import { iconPaths, type IconName } from './icons';

export type { IconName };
export const iconNames = Object.keys(iconPaths) as IconName[];

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  /** Which icon to show. See `iconNames` for the full list. */
  name: IconName;
  /** Size in px. Figma provides 16, 24 and 32. Default 24. */
  size?: 16 | 24 | 32;
  /**
   * Accessible name. Give a label when the icon is the ONLY content of a control
   * or conveys meaning on its own. Leave empty for decorative icons next to text.
   */
  label?: string;
}

/**
 * Icon from the design system. Color follows the surrounding text color
 * (`currentColor`), so set color with a text class: `<Icon className="text-state-error" … />`.
 */
export function Icon({ name, size = 24, label, className, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      className={['shrink-0', className].filter(Boolean).join(' ')}
      dangerouslySetInnerHTML={{ __html: iconPaths[name] }}
      {...rest}
    />
  );
}
