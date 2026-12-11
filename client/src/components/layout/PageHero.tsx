import type { ReactNode } from 'react';
import type { Segment } from '@/lib/types';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ds/Button';
import { Accent, Chip } from '@/components/ds/Text';

export interface HeroAction {
  label: string;
  href: string;
}

/**
 * Inner-page hero (products/projects/focus/about/blog/contact outlines, "Section" 1440×828): navy with two blue
 * glows and the faint grid, a mint-dot chip, a SemiBold 64–77 heading whose accent words use the gradient, an 18px
 * lead and up to two pill buttons (white + navy circle, outline + glass circle).
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  primary,
  secondary,
  children,
  className,
  titleClass,
}: {
  eyebrow?: ReactNode;
  title: Segment[] | string;
  lead?: string;
  /** Usually an in-page anchor ("#bus-fare"): shown with a down arrow. */
  primary?: HeroAction;
  secondary?: HeroAction;
  children?: ReactNode;
  className?: string;
  titleClass?: string;
}) {
  return (
    <section className={cn('relative isolate overflow-hidden bg-ds-navy text-white', className)}>
      <HeroBackdrop />
      <div className="ds-container relative flex min-h-[560px] flex-col justify-center pb-20 pt-[132px] md:min-h-[680px] lg:min-h-[828px] lg:pb-28 lg:pt-[160px]">
        <div className="flex max-w-[832px] flex-col items-start gap-6 lg:gap-7">
          {eyebrow && (
            <Chip tone="dark" dot="mint">
              {eyebrow}
            </Chip>
          )}
          <h1 className={cn('t-hero max-w-[992px] text-white', titleClass)}>
            <Accent parts={title} dark />
          </h1>
          {lead && <p className="max-w-[576px] text-base leading-[1.65] text-white/90 md:text-lg">{lead}</p>}
          {(primary || secondary) && (
            <div className="mt-2 flex flex-wrap gap-3">
              {primary && (
                <Button
                  href={primary.href}
                  variant="white"
                  circleIcon={primary.href.startsWith('#') ? 'arrow-down' : 'arrow-right'}
                  className="min-h-12"
                >
                  {primary.label}
                </Button>
              )}
              {secondary && (
                <Button href={secondary.href} variant="outline-dark" circleIcon="arrow-right" className="min-h-[50px]">
                  {secondary.label}
                </Button>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Glows + grid shared by the inner-page heroes. */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div
        className="absolute -right-[180px] -top-[260px] h-[911px] w-[1080px] rounded-full opacity-80 blur-[40px] max-md:-right-[420px]"
        style={{ background: 'radial-gradient(closest-side, rgba(59,108,246,0.42), rgba(59,108,246,0) 100%)' }}
      />
      <div
        className="absolute -bottom-[220px] left-[20%] h-[580px] w-[648px] rounded-full opacity-70 blur-[30px]"
        style={{ background: 'radial-gradient(closest-side, rgba(106,76,224,0.35), rgba(106,76,224,0) 100%)' }}
      />
      <img
        src="/design/hero-grid.webp"
        alt=""
        className="absolute inset-0 size-full object-cover opacity-[0.07]"
        width={1440}
        height={828}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ds-navy" />
    </div>
  );
}
