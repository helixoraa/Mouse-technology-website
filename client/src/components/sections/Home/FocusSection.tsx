import { Button } from '@/components/ds/Button';
import { Accent, Chip } from '@/components/ds/Text';
import { cn } from '@/lib/cn';
import type { FocusContent } from './types';

/** Card art per pillar icon (design "img / move.png", "pay.png", "trade.png"). */
const ART: Record<string, { src: string; w: number; h: number }> = {
  move: { src: '/design/focus-move.webp', w: 680, h: 225 },
  pay: { src: '/design/focus-pay.webp', w: 560, h: 258 },
  trade: { src: '/design/focus-trade.webp', w: 720, h: 296 },
};

function PillarText({ pillar }: { pillar: FocusContent['pillars'][number] }) {
  return (
    <div className="flex max-w-[368px] flex-col gap-3">
      <p className="flex items-center gap-2 text-xs font-semibold text-ds-sky">
        <span aria-hidden className="size-1.5 rounded-full bg-ds-mint" />
        {pillar.word}
      </p>
      <h3 className="text-[28px] font-semibold leading-[1.45] tracking-[-0.03em] text-white lg:text-[34px]">{pillar.title}</h3>
      <p className="text-[15px] leading-[1.6] text-white/85">{pillar.text}</p>
    </div>
  );
}

/**
 * "section#focus" (home.md): navy band; chip + "Practical technology for everyday movement, payments and trade." + text,
 * then two dark pillar cards (Move, Pay) and a wide Trade card with the "Explore our products" button.
 */
export function FocusSection({ content }: { content: FocusContent }) {
  const [first, second, ...rest] = content.pillars;
  const wide = rest[0];
  const cta = content.cta ?? { label: 'Explore our products', href: '/our-products' };
  const card = 'relative isolate overflow-hidden rounded-[28px] border border-white/10 bg-ds-card';
  return (
    <section id="focus" aria-labelledby="focus-heading" className="bg-ds-navy pb-16 pt-8 text-white lg:pb-16 lg:pt-8">
      <div className="ds-container flex flex-col gap-10 lg:gap-11">
        <div className="flex max-w-[768px] flex-col gap-5">
          <Chip tone="dark" className="h-8 bg-white/[0.04] text-xs">
            {content.chip ?? 'Our Focus'}
          </Chip>
          <h2
            id="focus-heading"
            className="font-semibold"
            style={{ fontSize: 'clamp(30px, 3.35vw, 48px)', lineHeight: 1.08, letterSpacing: '-0.04em' }}
          >
            <Accent parts={content.title} dark />
          </h2>
          <p className="max-w-[640px] text-base leading-[1.6] text-white/90">{content.description}</p>
        </div>

        <ul className="grid gap-4 md:grid-cols-2">
          {[first, second].filter(Boolean).map((p, i) => {
            const art = ART[p.icon];
            return (
              <li key={p.title} className={cn(card, 'flex min-h-[340px] flex-col lg:min-h-[400px]')}>
                <div className="relative z-10 p-7 sm:p-10">
                  <PillarText pillar={p} />
                </div>
                {art && (
                  <img
                    src={art.src}
                    alt=""
                    width={art.w}
                    height={art.h}
                    loading="lazy"
                    decoding="async"
                    className={cn('mt-auto block h-auto', i === 0 ? 'w-full' : 'ml-auto w-[82%]')}
                  />
                )}
              </li>
            );
          })}
          {wide && (
            <li className={cn(card, 'flex flex-col md:col-span-2 lg:min-h-[304px] lg:flex-row lg:items-stretch')}>
              <div className="relative z-10 flex flex-col items-start gap-6 p-7 sm:p-10 lg:w-[448px] lg:justify-between">
                <PillarText pillar={wide} />
                <Button variant="white" size="sm" href={cta.href} circleIcon="arrow-right">
                  {cta.label}
                </Button>
              </div>
              {ART[wide.icon] && (
                <img
                  src={ART[wide.icon].src}
                  alt=""
                  width={ART[wide.icon].w}
                  height={ART[wide.icon].h}
                  loading="lazy"
                  decoding="async"
                  className="mt-auto block h-auto w-full lg:ml-auto lg:w-[52%] lg:max-w-[685px] lg:self-end"
                />
              )}
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
