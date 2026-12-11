import type { CSSProperties } from 'react';
import type { Segment } from '@/lib/types';
import { cn } from '@/lib/cn';
import { plain } from '@/components/ds/Text';

export interface Portrait {
  src: string;
  srcSet?: string;
  name: string;
  role: string;
}

/** Desktop positions of the floating portraits (team.md hero: one top-left, one top-right, one bottom-right). */
const SPOTS: { tile: CSSProperties; pill: CSSProperties; size: number }[] = [
  // Kept above the heading's band (it sits around y 330–480 of the 820px hero). On desktop the hero is never taller than
  // the window (700–820px), and the third portrait is anchored to its bottom, so all three portraits and their pills
  // stay in view at 1366×768 as well as 1440×900.
  { tile: { left: '6%', top: 96 }, pill: { left: 'calc(6% + 96px)', top: 262 }, size: 205 },
  { tile: { right: '7%', top: 88 }, pill: { right: 'calc(7% + 120px)', top: 260 }, size: 205 },
  { tile: { right: '19%', bottom: 46 }, pill: { right: 'calc(19% - 70px)', bottom: 20 }, size: 223 },
];

/**
 * team.md hero (1440×820): navy with a central glow and the faint grid, up to three portraits floating in glass frames
 * with glass name/role pills (the design's empty dark card is left out: with real photos it read as a missing one), the 144px gradient "Meet the Team" and the small caps line. On
 * phones and tablets the portraits become a row of small avatars above the heading.
 */
export function TeamHero({ title, eyebrow, portraits }: { title: Segment[] | string; eyebrow?: string; portraits: Portrait[] }) {
  const shown = portraits.slice(0, 3);
  return (
    <section className="relative isolate overflow-hidden bg-ds-navy text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 top-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[40px]"
          style={{ background: 'radial-gradient(closest-side, rgba(59,108,246,0.45), rgba(106,76,224,0.18) 60%, rgba(5,10,24,0) 100%)' }}
        />
        <img
          src="/design/hero-grid.webp"
          alt=""
          className="absolute inset-0 size-full object-cover opacity-[0.07]"
          width={1440}
          height={828}
        />
      </div>

      {/* Floating portraits (decorative: the team section below names everyone). */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
        {shown.map((p, i) => {
          const s = SPOTS[i];
          return (
            <div key={p.name}>
              <div className="absolute rounded-[26px] bg-white/10 p-1.5 shadow-ds-lg backdrop-blur-sm" style={s.tile}>
                <img
                  src={p.src}
                  srcSet={p.srcSet}
                  alt=""
                  width={s.size - 13}
                  height={s.size - 13}
                  className="rounded-[20px] object-cover"
                  style={{ width: s.size - 13, height: s.size - 13 }}
                />
              </div>
              <div
                className="absolute flex flex-col rounded-full border border-white/40 bg-white/[0.08] px-5 py-2.5 shadow-ds-md backdrop-blur-md"
                style={s.pill}
              >
                <span className="whitespace-nowrap text-sm font-semibold">{p.role}</span>
                <span className="whitespace-nowrap text-xs text-white/85">{p.name}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="ds-container relative flex min-h-[520px] flex-col items-center justify-center gap-6 pb-20 pt-[132px] text-center md:min-h-[640px] xl:min-h-[max(700px,min(820px,100svh))] xl:pb-0 xl:pt-20">
        {shown.length > 0 && (
          <ul aria-hidden className="flex -space-x-3 xl:hidden">
            {shown.map((p) => (
              <li key={p.name} className="rounded-full bg-white/10 p-1">
                <img
                  src={p.src}
                  srcSet={p.srcSet}
                  alt=""
                  width={72}
                  height={72}
                  className="size-16 rounded-full object-cover md:size-[72px]"
                />
              </li>
            ))}
          </ul>
        )}
        <h1
          className={cn(
            'max-w-[1024px] font-semibold leading-[0.95] tracking-[-0.045em]',
            // The design's three words at 144px; a longer title from the CMS steps down so it stays clear of the portraits.
            plain(title).length > 16 ? 'text-[clamp(40px,6vw,80px)] xl:max-w-[760px]' : 'text-[clamp(52px,10vw,144px)]',
          )}
        >
          <span className="text-accent-dark">{plain(title)}</span>
        </h1>
        {eyebrow && <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white">{eyebrow}</p>}
      </div>
    </section>
  );
}
