import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@/components/ds/Icon';
import { Accent, Chip } from '@/components/ds/Text';
import { mediaUrl, retinaSrcSet, useServices } from '@/lib/api';
import { cn } from '@/lib/cn';
import { isExternalUrl } from '@/lib/links';
import type { Service } from '@/lib/types';
import type { ProjectsContent } from './types';

/** Status dot per service category: in development → blue, planned → violet, running business → mint. */
const DOT: Record<Service['category'], string> = { product: 'bg-ds-blue', planned: 'bg-ds-violet', business: 'bg-ds-mint' };

/** Card size by distance from the active card (interactive.md "Portfolio carousel": 320×440, 277×398, 241×350). */
const SIZE = [
  'h-[400px] w-[min(290px,76vw)] sm:h-[440px] sm:w-[320px]',
  'h-[360px] w-[250px] sm:h-[398px] sm:w-[277px]',
  'h-[320px] w-[216px] sm:h-[350px] sm:w-[241px]',
];

function image2x(s: Service): string | undefined {
  const extra = s.extra as { image2x?: string } | null;
  return extra?.image2x ? `${mediaUrl(s.image)} 1x, ${mediaUrl(extra.image2x)} 2x` : s.image ? retinaSrcSet(mediaUrl(s.image)) : undefined;
}

function LearnMore({ href, label, title }: { href: string; label: string; title: string }) {
  const cls = 'group inline-flex min-h-6 w-fit items-center gap-1.5 text-[13px] font-semibold text-white';
  const inner = (
    <>
      <span className="underline-offset-4 group-hover:underline">
        {label}
        <span className="sr-only">: {title}</span>
      </span>
      <Icon name="arrow-up-right" size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
  return isExternalUrl(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link to={href} className={cls}>
      {inner}
    </Link>
  );
}

/**
 * "Portfolio carousel" (home.md / interactive.md): chip + "Our Portfolio" + lead, then a cover-flow of every service
 * (products, planned platforms, running businesses) from the admin: the active card is the largest and shows its
 * summary and "Learn more"; prev / next buttons, dots, swipe and the arrow keys move it.
 */
export function ProjectsSection({ content }: { content: ProjectsContent }) {
  const { data: services = [] } = useServices();
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const n = services.length;
  const go = (i: number) => n && setActive(((i % n) + n) % n);

  // Up to five cards around the active one, nearest first in size.
  const before = Math.min(2, Math.floor((n - 1) / 2));
  const after = Math.min(2, n - 1 - before);
  const offsets = Array.from({ length: before + after + 1 }, (_, k) => k - before);

  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="overflow-hidden bg-ds-canvas py-16 md:py-24 xl:py-[100px]">
      <div className="ds-container flex flex-col items-center gap-10 lg:gap-12">
        <div className="flex max-w-[672px] flex-col items-center gap-4 text-center">
          <Chip className="h-8">{content.chip ?? 'What we build and run'}</Chip>
          <h2
            id="portfolio-heading"
            className="font-semibold text-ds-navy"
            style={{ fontSize: 'clamp(30px, 3.35vw, 48px)', lineHeight: 1.08, letterSpacing: '-0.04em' }}
          >
            <Accent parts={content.title} solid />
          </h2>
          <p className="max-w-[520px] text-base leading-[1.6] text-ds-steel">{content.lead}</p>
        </div>

        {n > 0 && (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label={content.title.map((s) => s.text).join('')}
            className="flex w-full flex-col items-center gap-8"
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') go(active - 1);
              if (e.key === 'ArrowRight') go(active + 1);
            }}
          >
            <div
              className="flex h-[400px] w-full items-center justify-center gap-3 sm:h-[460px] sm:gap-4 lg:h-[500px]"
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
                touchX.current = null;
              }}
            >
              {offsets.map((o) => {
                const idx = (((active + o) % n) + n) % n;
                const s = services[idx];
                const d = Math.abs(o);
                const isActive = o === 0;
                const media = (
                  <>
                    {s.image && (
                      <img
                        src={mediaUrl(s.image)}
                        srcSet={image2x(s)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                    <div
                      aria-hidden
                      className="absolute inset-0 -z-10"
                      style={{
                        background: 'linear-gradient(180deg, rgba(5,10,24,0) 30%, rgba(5,10,24,0.55) 60%, rgba(5,10,24,0.92) 100%)',
                      }}
                    />
                  </>
                );
                const chip = (
                  <span className="inline-flex h-6 w-fit items-center gap-1.5 rounded-full bg-white/15 px-2.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                    <span aria-hidden className={cn('size-1.5 rounded-full', DOT[s.category])} />
                    {s.status}
                  </span>
                );
                const cls = cn(
                  'group relative isolate flex shrink-0 flex-col justify-end overflow-hidden rounded-[26px] bg-ds-navy text-left shadow-ds-lg transition-[width,height,opacity] duration-500',
                  SIZE[d],
                  d === 2 && 'max-md:hidden',
                  d === 1 && 'max-sm:opacity-60',
                );
                return isActive ? (
                  <article key={s.id} aria-roledescription="slide" aria-label={`${idx + 1} of ${n}: ${s.title}`} className={cls}>
                    {media}
                    <div className="flex flex-col gap-2 p-6">
                      {chip}
                      <h3 className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-white [overflow-wrap:anywhere]">
                        {s.title}
                      </h3>
                      <div className="flex flex-col gap-3 pb-0.5 pt-2">
                        <p className="line-clamp-4 text-sm leading-[1.55] text-white/90">{s.summary}</p>
                        {s.ctaHref && <LearnMore href={s.ctaHref} label={content.linkLabel ?? 'Learn more'} title={s.title} />}
                      </div>
                    </div>
                  </article>
                ) : (
                  <button key={s.id} type="button" onClick={() => go(idx)} aria-label={`Show ${s.title}`} className={cls}>
                    {media}
                    <span className="flex flex-col gap-1.5 p-5">
                      {chip}
                      <span className="text-lg font-semibold leading-[1.25] tracking-[-0.02em] text-white [overflow-wrap:anywhere] sm:text-[21px]">
                        {s.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => go(active - 1)}
                aria-label="Previous"
                className="flex size-11 items-center justify-center rounded-full border border-ds-line bg-white text-ds-navy shadow-ds-xs transition-colors hover:border-ds-blue hover:text-ds-blueText"
              >
                <Icon name="arrow-left" size={16} />
              </button>
              <div className="flex items-center">
                {services.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={s.title}
                    aria-current={i === active ? 'true' : undefined}
                    className="group flex h-6 min-w-6 items-center justify-center"
                  >
                    <span
                      className={cn(
                        'block h-1.5 rounded-full transition-all duration-300',
                        i === active ? 'w-6 bg-ds-blue' : 'w-1.5 bg-ds-dot group-hover:bg-ds-subtle',
                      )}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(active + 1)}
                aria-label="Next"
                className="flex size-11 items-center justify-center rounded-full border border-ds-line bg-white text-ds-navy shadow-ds-xs transition-colors hover:border-ds-blue hover:text-ds-blueText"
              >
                <Icon name="arrow-right" size={16} />
              </button>
            </div>
            <p className="sr-only" aria-live="polite">
              {services[active]?.title}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
