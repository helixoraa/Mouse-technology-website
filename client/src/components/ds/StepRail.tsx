import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface RailStep {
  title: ReactNode;
  text?: ReactNode;
  /** Small status line under the title (our-focus.md "Now · In development"). */
  meta?: ReactNode;
  visual?: ReactNode;
}

/**
 * Numbered journey (products "From top-up to history in four steps", our-focus "Where we begin"): 48px numbered
 * circles joined by a #C9D3E6 line, title + text, then the visual. 4–5 columns on desktop, a swipeable row on tablets,
 * a vertical list on phones.
 */
export function StepRail({ steps, className, as: List = 'ol' }: { steps: RailStep[]; className?: string; as?: 'ol' | 'ul' }) {
  const cols = steps.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4';
  return (
    <List className={cn('relative grid gap-10 sm:grid-cols-2 lg:gap-5', cols, className)}>
      <span aria-hidden className="absolute left-6 right-6 top-6 hidden h-px bg-ds-rule lg:block" />
      {steps.map((s, i) => (
        <li key={i} className="relative flex flex-col gap-4">
          <span className="relative flex size-12 items-center justify-center rounded-full border border-ds-line bg-white font-mono text-base font-semibold shadow-ds-xs">
            <span className="text-accent">{i + 1}</span>
          </span>
          <div className="flex flex-col gap-2 pr-4">
            <h4 className="t-h3 text-ds-navy">{s.title}</h4>
            {s.meta}
            {s.text && <p className="max-w-[272px] text-sm leading-[1.6] text-ds-body">{s.text}</p>}
          </div>
          {s.visual && <div className="mt-auto pt-2">{s.visual}</div>}
        </li>
      ))}
    </List>
  );
}
