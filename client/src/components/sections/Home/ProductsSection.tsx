import { BackgroundVideo, type ClipName } from '@/components/ds/BackgroundVideo';
import { Button } from '@/components/ds/Button';
import { Icon } from '@/components/ds/Icon';
import { Accent, Chip, Counter } from '@/components/ds/Text';
import { cn } from '@/lib/cn';
import type { ProductItem, ProductsContent } from './types';

const pad = (n: number) => String(n).padStart(2, '0');

/** Faint 36px grid behind the text column of a product card (the card's "img / Frame"). */
const GRID = {
  backgroundImage: 'linear-gradient(#EEF1F6 1px, transparent 1px), linear-gradient(90deg, #EEF1F6 1px, transparent 1px)',
  backgroundSize: '36px 36px',
  maskImage: 'linear-gradient(90deg, #000 30%, transparent 48%)',
  WebkitMaskImage: 'linear-gradient(90deg, #000 30%, transparent 48%)',
};

/** "In development" glass chip with a pulsing mint dot. */
export function LiveChip({ children, className }: { children: string; className?: string }) {
  return (
    <Chip tone="glass" dot="none" className={className}>
      <span aria-hidden className="relative flex size-1.5">
        <span className="absolute -inset-[1.5px] animate-ping rounded-full bg-ds-mint/60 motion-reduce:hidden" />
        <span className="relative size-1.5 rounded-full bg-ds-mint" />
      </span>
      {children}
    </Chip>
  );
}

function ProductCard({ item, index, total }: { item: ProductItem; index: number; total: number }) {
  const clip: ClipName = item.key === 'payment' ? 'pay-phone-cashless' : 'pay-card-on-bus';
  const wide = item.key === 'payment';
  const id = `product-${item.key}`;
  return (
    <article
      aria-labelledby={id}
      className="rounded-[30px] p-px shadow-ds-lg"
      style={{ backgroundImage: 'linear-gradient(135deg, rgba(59,108,246,0.45), rgba(227,232,243,0.9) 40%, rgba(106,76,224,0.35))' }}
    >
      <div
        className={cn(
          'relative grid overflow-hidden rounded-[29px] bg-white lg:min-h-[540px]',
          wide ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,534px)]' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,608px)]',
        )}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0" style={GRID} />
        <div className="relative flex flex-col justify-center gap-5 p-6 sm:p-10 lg:pr-12">
          <Counter index={index} total={total} />
          <h3
            id={id}
            className={cn(
              'text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-ds-navy sm:text-[37px]',
              wide ? 'max-w-[568px]' : 'max-w-[494px]',
            )}
          >
            {item.title}
          </h3>
          <p className={cn('text-base leading-[1.55] text-ds-steel', wide ? 'max-w-[568px]' : 'max-w-[494px]')}>{item.text}</p>
          <ol className={cn('flex flex-wrap gap-2', wide ? 'max-w-[568px]' : 'max-w-[494px]')}>
            {item.journey.map((step, i) => (
              <li
                key={step}
                className="flex h-[34px] items-center gap-2 rounded-full border border-ds-line bg-white py-1 pl-[5px] pr-3.5 text-[13px] font-semibold text-ds-ink"
              >
                <span aria-hidden className="bg-step flex size-6 items-center justify-center rounded-full text-[11px] text-white">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <ul className="flex flex-col gap-3">
            {item.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-[15px] leading-[1.45] text-ds-ink">
                <span
                  aria-hidden
                  className="mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#3CDD9A]/15 text-ds-green shadow-ds-xs"
                >
                  <Icon name="check" size={10} strokeWidth={2} />
                </span>
                {f}
              </li>
            ))}
          </ul>
          <Button variant="dark" size="sm" href={item.cta.href} circleIcon="arrow-up-right" className="mt-1 w-fit shadow-ds-md">
            {item.cta.label}
            <span className="sr-only">: {item.title}</span>
          </Button>
        </div>
        <div className="relative min-h-[300px] overflow-hidden sm:min-h-[420px] lg:min-h-0">
          <BackgroundVideo name={clip} />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(5,10,24,0.35) 0%, rgba(5,10,24,0) 35%, rgba(5,10,24,0) 60%, rgba(5,10,24,0.45) 100%)',
            }}
          />
          <LiveChip className="absolute left-5 top-5">{item.status ?? 'In development'}</LiveChip>
        </div>
      </div>
    </article>
  );
}

/** "section#products" (home.md): chip + "Our Products" and the intro with the count, then one card per product. */
export function ProductsSection({ content }: { content: ProductsContent }) {
  const total = content.items.length;
  return (
    <section id="products" aria-labelledby="products-heading" className="bg-ds-canvas py-16 md:py-24 xl:py-[88px]">
      <div className="ds-container">
        <div className="mx-auto flex max-w-ds-narrow flex-col gap-10 lg:gap-12">
          <div className="flex flex-col gap-6 border-b border-ds-line pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="flex flex-col gap-4">
              <Chip>{content.chip ?? 'What we build'}</Chip>
              <h2 id="products-heading" className="t-h2 text-ds-navy">
                <Accent parts={content.title} solid />
              </h2>
            </div>
            <div className="flex max-w-[541px] flex-col gap-4 lg:flex-row lg:items-end lg:gap-6 lg:pb-1.5">
              <p className="max-w-[436px] text-base leading-[1.6] text-ds-steel">{content.intro}</p>
              <p className="shrink-0 text-[13px] font-semibold text-ds-label">
                <span className="text-ds-navy">{pad(total)}</span> {content.countLabel ?? 'products'}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-8 lg:gap-10">
            {content.items.map((item, i) => (
              <ProductCard key={item.key} item={item} index={i + 1} total={total} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
