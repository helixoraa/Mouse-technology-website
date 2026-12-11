import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import type { Segment } from '@/lib/types';
import { cn } from '@/lib/cn';
import { Icon, type IconName } from '@/components/ds/Icon';
import { plain, SplitHeader } from '@/components/ds/Text';

interface Pillar {
  icon: string;
  word: string;
  title: string;
  text: string;
  /** The gradient action pill under the honeycomb ("Tap card"). */
  action?: string;
  /** The status card: what is happening and its state ("Processing route tap fare", "Working…"). */
  activity?: string;
  state?: string;
}

export interface PillarsContent {
  header: { title: Segment[] | string; subtitle: string; description: string };
  items: Pillar[];
}

const ICONS: Record<string, IconName> = { move: 'bus', pay: 'send', trade: 'bag' };
const FALLBACK_ICONS: IconName[] = ['bus', 'send', 'bag'];

/** interactive.md "Focus honeycomb" texts per state. */
const DEFAULTS: Pick<Pillar, 'action' | 'activity' | 'state'>[] = [
  { action: 'Tap card', activity: 'Processing route tap fare', state: 'Working…' },
  { action: 'Send money', activity: 'Reviewing transfer details', state: 'Working…' },
  { action: 'Browse', activity: 'Listing seller products', state: 'Planned' },
];

/**
 * Cell positions in honeycomb units (pointy-top hexagons, odd rows offset by half a cell). Rows of 3/4/3; the three
 * pillars form the triangle in the middle. On phones the two outer cells of the middle row are hidden and the comb is
 * shifted half a cell so it is three cells wide.
 */
const DECOR: { x: number; y: number; edge?: boolean }[] = [
  { x: 0.5, y: 0 },
  { x: 1.5, y: 0 },
  { x: 2.5, y: 0 },
  { x: 0, y: 1, edge: true },
  { x: 3, y: 1, edge: true },
  { x: 0.5, y: 2 },
  { x: 2.5, y: 2 },
];
const SLOTS = [
  { x: 1, y: 1 },
  { x: 2, y: 1 },
  { x: 1.5, y: 2 },
];

const HEX = 'polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)';
const pos = (x: number, y: number): CSSProperties => ({
  left: `calc((${x} + var(--ox)) * var(--u))`,
  top: `calc(${y} * var(--u) * 0.87)`,
});

/**
 * our-focus.md "Move, pay and trade" + interactive.md "Focus honeycomb": white hexagons with a soft glow; three of them
 * are tabs (Transportation, Payments, Commerce). The active one grows, with a blue icon and a navy label; under the
 * comb an action pill, a status card and the pillar's text. Hover, focus or click selects a pillar.
 */
export function Pillars({ content }: { content: PillarsContent }) {
  const items = content.items.slice(0, 3);
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = { ...DEFAULTS[active], ...items[active] };
  const planned = (current.state ?? '').toLowerCase() === 'planned';

  const onKey = (e: KeyboardEvent) => {
    const n = items.length;
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? (active + 1) % n
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? (active - 1 + n) % n
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="ds-section bg-ds-muted" aria-labelledby="focus-pillars">
      <div className="ds-container flex flex-col gap-12">
        <SplitHeader
          id="focus-pillars"
          eyebrow={plain(content.header.title)}
          title={content.header.subtitle}
          intro={content.header.description}
        />
        <div className="flex flex-col items-center gap-10">
          <div
            role="tablist"
            aria-label={plain(content.header.subtitle)}
            onKeyDown={onKey}
            className="relative h-[calc(var(--u)*2.81)] w-[calc(var(--u)*2.94)] [--ox:-0.5] [--u:min(104px,calc((100vw_-_40px)/2.94))] sm:w-[calc(var(--u)*3.94)] sm:[--ox:0] sm:[--u:128px] lg:[--u:140px]"
          >
            {DECOR.map((c, i) => (
              <div
                key={i}
                aria-hidden
                style={{ ...pos(c.x, c.y), clipPath: HEX }}
                className={cn(
                  'absolute h-[calc(var(--u)*1.078)] w-[calc(var(--u)*0.9375)] bg-gradient-to-b from-white/90 to-white/50',
                  c.edge && 'max-sm:hidden',
                )}
              />
            ))}
            {items.map((p, i) => {
              const on = i === active;
              return (
                <div
                  key={p.title}
                  style={pos(SLOTS[i].x, SLOTS[i].y)}
                  className="absolute z-10 h-[calc(var(--u)*1.078)] w-[calc(var(--u)*0.9375)]"
                >
                  <button
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`focus-tab-${i}`}
                    aria-selected={on}
                    aria-controls="focus-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    className={cn(
                      'group size-full transition-transform duration-300',
                      on
                        ? 'scale-[1.07] drop-shadow-[0_14px_28px_rgba(59,108,246,0.28)]'
                        : 'scale-[0.97] drop-shadow-[0_8px_18px_rgba(10,20,48,0.08)] hover:scale-100',
                    )}
                  >
                    <span
                      style={{ clipPath: HEX }}
                      className={cn(
                        'flex size-full flex-col items-center justify-center gap-2 px-1',
                        on ? 'bg-[radial-gradient(circle_at_50%_40%,rgb(228,235,254)_0%,#FFFFFF_70%)]' : 'bg-white',
                        'group-focus-visible:bg-ds-tintBlue',
                      )}
                    >
                      <Icon
                        name={ICONS[p.icon] ?? FALLBACK_ICONS[i]}
                        size={28}
                        strokeWidth={1.4}
                        className={on ? 'text-ds-blueText' : 'text-ds-grey'}
                      />
                      <span className={cn('text-[11px] font-semibold sm:text-[13px]', on ? 'text-ds-navy' : 'text-ds-label')}>
                        {p.title}
                      </span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <div aria-hidden className="flex flex-col items-center gap-6">
            <span
              className="inline-flex h-[50px] items-center rounded-full px-7 text-[15px] font-medium text-white shadow-[0_10px_24px_rgba(59,108,246,0.32)]"
              style={{ backgroundImage: 'var(--accent-gradient)' }}
            >
              {current.action}
            </span>
            <div className="flex w-[min(520px,calc(100vw_-_40px))] flex-col items-center gap-2.5">
              <div className="flex w-full items-center gap-3 rounded-[18px] bg-[#F7F8FA] px-4 py-3.5 shadow-ds-sm">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E6E8EC]">
                  <span className="size-3.5 rounded-full bg-white" />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-0.5 text-[13px] text-ds-navy">
                  <span className="truncate">{current.activity}</span>
                  <span className="h-3.5 w-0.5 shrink-0 animate-pulse bg-ds-blue/80" />
                </span>
                <span className="shrink-0 text-xs text-ds-label">{current.state}</span>
                <span className={cn('size-2 shrink-0 rounded-full', planned ? 'bg-ds-violet' : 'bg-[#F59E0B]')} />
              </div>
              <div className="flex w-[95%] items-center gap-3 rounded-2xl bg-[#F3F4F7] px-4 py-3 opacity-80 shadow-ds-xs">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#E6E8EC]">
                  <span className="size-3 rounded-full bg-white" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <span className="h-1.5 w-1/3 rounded-full bg-[#DDE0E6]" />
                  <span className="h-1.5 w-2/3 rounded-full bg-[#E6E8EC]" />
                </span>
                <span className="text-xs text-[#A3ABBD]">Done</span>
                <span className="size-2 shrink-0 rounded-full bg-ds-mint" />
              </div>
            </div>
          </div>

          <div
            id="focus-panel"
            role="tabpanel"
            aria-labelledby={`focus-tab-${active}`}
            className="flex max-w-[460px] flex-col items-center gap-2 text-center"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ds-label">
              {String(active + 1).padStart(2, '0')} · {current.word}
            </p>
            <h3 className="text-[22px] font-semibold leading-[1.5] tracking-[-0.02em] text-ds-navy">{current.title}</h3>
            <p className="text-[15px] leading-[1.55] text-ds-body">{current.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
