import { useRef, type KeyboardEvent } from 'react';
import { cn } from '@/lib/cn';

export interface ToggleItem {
  id: string;
  label: string;
  /** Small count badge ("2", "6") or index ("01"). */
  badge?: string;
  /** Coloured dot before the label of inactive items (projects: blue / violet / mint). */
  dot?: 'blue' | 'violet' | 'mint';
  /** id of the panel this tab controls. */
  controls?: string;
}

/**
 * Segmented pill toggle (toggles.md): white pill, 6px padding, active segment navy. Behaves as an ARIA tab list
 * (arrow keys / Home / End move between tabs). Scrolls sideways inside its pill on narrow screens.
 */
export function SegmentedToggle({
  items,
  value,
  onChange,
  label,
  size = 'lg',
  className,
}: {
  items: ToggleItem[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  size?: 'md' | 'lg';
  className?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent, i: number) => {
    const last = items.length - 1;
    const next =
      e.key === 'ArrowRight'
        ? i === last
          ? 0
          : i + 1
        : e.key === 'ArrowLeft'
          ? i === 0
            ? last
            : i - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : -1;
    if (next < 0) return;
    e.preventDefault();
    onChange(items[next].id);
    refs.current[next]?.focus();
  };
  return (
    <div
      className={cn('max-w-full rounded-[26px] bg-white p-1.5 shadow-ds-lg sm:overflow-x-auto sm:rounded-full sm:no-scrollbar', className)}
    >
      <div role="tablist" aria-label={label} className="flex flex-wrap justify-center gap-1 sm:w-max sm:flex-nowrap">
        {items.map((it, i) => {
          const active = it.id === value;
          return (
            <button
              key={it.id}
              ref={(el) => (refs.current[i] = el)}
              id={`tab-${it.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={it.controls}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(it.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                'inline-flex items-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors',
                size === 'lg' ? 'h-[46px] px-4 text-[15px] sm:px-6' : 'h-[38px] px-4 text-sm sm:px-5',
                active ? 'bg-ds-navy text-white' : 'text-ds-steel hover:bg-ds-canvas hover:text-ds-navy',
              )}
            >
              {it.dot && (
                <span
                  aria-hidden
                  className={cn(
                    'size-1.5 rounded-full',
                    it.dot === 'blue' && 'bg-ds-blue',
                    it.dot === 'violet' && 'bg-ds-violet',
                    it.dot === 'mint' && 'bg-ds-mint',
                  )}
                />
              )}
              {it.label}
              {it.badge && (
                <span
                  className={cn(
                    'inline-flex h-5 min-w-[19px] items-center justify-center rounded-full px-1.5 font-mono text-[11px] font-semibold',
                    active ? 'bg-white/15 text-white' : 'bg-ds-tintPale text-ds-label',
                  )}
                >
                  {it.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
