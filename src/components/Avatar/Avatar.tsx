import { cn } from '../../lib/cn';

export type AvatarSize = 32 | 40 | 48 | 64;

export interface AvatarProps {
  /** Person's name. Used as the image's alt text. Required (accessibility). */
  name: string;
  /** Photo URL. Without it, the generic account icon is shown. */
  src?: string;
  /** Size in px. Figma: 64. Default 64. */
  size?: AvatarSize;
  className?: string;
}

/**
 * User / patient avatar. Figma: Components / Navigation / "avatar"
 * (no photo → account icon; has photo → round photo).
 */
export function Avatar({ name, src, size = 64, className }: AvatarProps) {
  if (src) {
    return (
      <span className={cn('inline-flex shrink-0 items-center justify-center', className)} style={{ width: size, height: size }}>
        {/* Figma: photo circle is inset 10.45% inside the 64px frame (≈ 50.6px). */}
        <img src={src} alt={name} className="size-[79.1%] rounded-full object-cover" />
      </span>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="currentColor"
      role="img"
      aria-label={name}
      className={cn('shrink-0 text-text-primary', className)}
    >
      {/* Figma: avatar / size=no-64x64 / account. The inner disc fills the gap
          between the ring and the figure (background/default), so no "hole" shows. */}
      <circle cx="32" cy="32" r="25.5" className="fill-background-default" />
      <path d="M53.3111 32.0013C53.3111 20.2319 43.7705 10.6895 32.0012 10.6888C20.2314 10.6888 10.6887 20.2315 10.6887 32.0013C10.6894 43.7706 20.2318 53.3112 32.0012 53.3112V57.3112L30.6965 57.2774C17.755 56.6209 7.37905 46.2449 6.72257 33.3034L6.68872 32.0013C6.68872 18.0223 18.0222 6.68881 32.0012 6.68881L33.3033 6.72267C46.6765 7.40104 57.3111 18.4595 57.3111 32.0013L57.2773 33.3034C56.5989 46.6762 45.5425 57.3105 32.0012 57.3112V53.3112C43.77 53.3105 53.3104 43.7701 53.3111 32.0013Z" />
      <path d="M40.0846 24.8021C40.0846 29.2671 36.4649 32.8867 31.9999 32.8867C27.5349 32.8867 23.9153 29.2671 23.9153 24.8021C23.9153 20.3371 27.5349 16.7175 31.9999 16.7175C36.4649 16.7175 40.0846 20.3371 40.0846 24.8021Z" />
      <path d="M32.0025 37.7149C40.1292 37.7153 47.2034 42.2027 50.8957 48.832C46.2603 54.0317 39.5151 57.3108 32.0012 57.3112C24.4862 57.3112 17.7398 54.0328 13.1041 48.832C16.7965 42.2017 23.8749 37.7149 32.0025 37.7149Z" />
    </svg>
  );
}
