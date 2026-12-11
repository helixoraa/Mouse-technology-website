import type { SVGProps } from 'react';

/**
 * Line icons used by the redesign (16px grid, 1.33–1.6px strokes as in the Figma vectors). Decorative by default
 * (aria-hidden); give the surrounding control an accessible name.
 */
const PATHS = {
  'arrow-right': 'M3 8h10M9 4l4 4-4 4',
  'arrow-left': 'M13 8H3M7 4 3 8l4 4',
  'arrow-down': 'M8 3v10M4 9l4 4 4-4',
  'arrow-up-right': 'M5 11 11 5M6 5h5v5',
  check: 'M3.5 8.5 6.5 11.5 12.5 4.5',
  plus: 'M8 3v10M3 8h10',
  minus: 'M3 8h10',
  'chevron-down': 'M4 6l4 4 4-4',
  mail: 'M2.5 4.5h11v7h-11zM2.5 4.5 8 9l5.5-4.5',
  pin: 'M8 14s4.5-4.2 4.5-7.5a4.5 4.5 0 0 0-9 0C3.5 9.8 8 14 8 14zM8 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  phone: 'M5.6 2.5H3.8c-.7 0-1.3.6-1.2 1.3.6 5 4.6 9 9.6 9.6.7.1 1.3-.5 1.3-1.2v-1.8l-2.6-1-1.3 1.3c-1.6-.8-2.9-2.1-3.7-3.7L7.2 5.7z',
  bus: 'M4 12.5V3.8C4 3 4.6 2.5 5.3 2.5h5.4c.7 0 1.3.5 1.3 1.3v8.7M4 8h8M5.5 12.5v1.2M10.5 12.5v1.2M4 12.5h8M6 10.3h.01M10 10.3h.01',
  send: 'M13.5 2.5 2.5 7l4.5 1.8L8.8 13.5zM7 8.8l6.5-6.3',
  bag: 'M3.5 5.5h9l-.8 8h-7.4zM6 5.5V4.5a2 2 0 0 1 4 0v1',
  receipt: 'M4 2.5h8v11l-2-1.2-2 1.2-2-1.2-2 1.2zM6 5.5h4M6 8h4',
  menu: 'M2.5 4.5h11M2.5 8h11M2.5 11.5h11',
  close: 'M4 4l8 8M12 4l-8 8',
  card: 'M2 4.5h12v7H2zM2 7h12',
  user: 'M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3 13.5c.6-2.3 2.6-3.5 5-3.5s4.4 1.2 5 3.5',
  chart: 'M3 13V9M6.5 13V5M10 13V7.5M13.5 13V3',
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({
  name,
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: { name: IconName; size?: number; strokeWidth?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      {...rest}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
