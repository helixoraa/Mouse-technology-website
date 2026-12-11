import { Accent, Chip } from '@/components/ds/Text';
import type { BusFareContent } from './types';

const MAP_ALT =
  'Route map of the cashless bus fare platform: passengers top up their transit card, tap it on the bus reader and see the fare accepted with the remaining balance, while bus operators manage routes, vehicles, fares and daily revenue.';

/**
 * "section#overview" (home.md): chip + "Cashless bus fare platform" with the lead and the "Scroll to follow the route"
 * hint, then the route map (passenger, bus and operator story) and the "Tap on the bus" street strip.
 */
export function BusFareSection({ content }: { content: BusFareContent }) {
  return (
    <section id="overview" aria-labelledby="overview-heading" className="overflow-hidden bg-[#F3F4F6]">
      <div className="bg-ds-canvas pb-10 pt-4 lg:pb-12">
        <div className="ds-container">
          <div className="mx-auto flex max-w-ds-narrow flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="flex flex-col gap-4">
              <Chip>{content.chip ?? 'Product overview'}</Chip>
              <h2 id="overview-heading" className="t-h2 max-w-[677px] text-ds-navy">
                <Accent parts={content.title} solid />
              </h2>
            </div>
            <div className="flex max-w-[384px] flex-col gap-3">
              <p className="text-[15px] leading-[1.6] text-ds-steel">{content.lead}</p>
              <p className="flex items-center gap-2 text-[13px] font-semibold text-ds-blueText">
                {content.hint ?? 'Scroll to follow the route'}
                <span aria-hidden className="flex size-5 items-center justify-center rounded-full bg-ds-blue/10 motion-safe:animate-bounce">
                  ↓
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="h-12" style={{ background: 'linear-gradient(180deg, #F6F7FB, #F3F4F6)' }} />
      <div className="ds-container">
        <figure className="relative mx-auto max-w-[1100px] overflow-hidden rounded-ds-lg sm:rounded-none">
          <img
            src="/design/route-map-v2-1100.webp"
            srcSet="/design/route-map-v2-1100.webp 1100w, /design/route-map-v2.webp 2186w"
            sizes="(min-width: 1180px) 1100px, 100vw"
            alt={content.mapAlt ?? MAP_ALT}
            width={1100}
            height={781}
            loading="lazy"
            decoding="async"
            className="-mt-[3px] aspect-[4/5] w-full object-cover object-[50%_45%] sm:aspect-auto sm:object-contain"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 sm:block"
            style={{ background: 'linear-gradient(90deg, #F3F4F6, rgba(243,244,246,0))' }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 sm:block"
            style={{ background: 'linear-gradient(270deg, #F3F4F6, rgba(243,244,246,0))' }}
          />
        </figure>
      </div>
      <div className="relative mt-6 pb-14 lg:mt-10 lg:pb-20">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-32"
          style={{ background: 'linear-gradient(180deg, #F3F4F6, rgba(243,244,246,0))' }}
        />
        <div className="ds-container">
          <img
            src="/design/route-strip-1080.webp"
            srcSet="/design/route-strip-1080.webp 1080w, /design/route-strip.webp 2160w"
            sizes="(min-width: 1150px) 1068px, 100vw"
            alt=""
            width={1068}
            height={220}
            loading="lazy"
            decoding="async"
            className="mx-auto h-[120px] w-full max-w-[1068px] object-cover sm:h-auto"
          />
        </div>
      </div>
    </section>
  );
}
