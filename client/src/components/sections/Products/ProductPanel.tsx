import type { Segment } from '@/lib/types';
import { cn } from '@/lib/cn';
import { BackgroundVideo, type ClipName } from '@/components/ds/BackgroundVideo';
import { StepRail } from '@/components/ds/StepRail';
import { Chip, Counter, Eyebrow, SplitHeader, plain } from '@/components/ds/Text';
import { bentoMock, journeyVisual, type ProductKind } from './ProductMocks';

/** CMS content of one product (`products.busFare` / `products.payment`). */
export interface ProductContent {
  status: string;
  title: Segment[];
  subtitle: string;
  description: string;
  /** Eyebrow of the capability bento ("What we are going to develop"). */
  listTitle: string;
  /** Bento heading, one entry per line ("One fare system, built for" / "riders and bus operators"). */
  listHeading?: string[];
  listIntro?: string;
  items: { title: string; text: string; /** Small label in the card header ("Passengers"). */ audience?: string }[];
  journeyTitle: string;
  /** Journey heading ("From top-up to history in four steps"). */
  journeyHeading?: string;
  /** Step titles. */
  steps: string[];
  /** One line under each step title. */
  stepTexts?: string[];
  /** Looping clip in the video frame. */
  video?: ClipName;
  /** Label in the product toggle ("Bus fare platform"). */
  tabLabel?: string;
}

/**
 * Design copy for the fields added with the redesign, used until the CMS has them (the content-fix step writes them;
 * anything set in the admin wins).
 */
const DEFAULTS: Record<
  ProductKind,
  Pick<ProductContent, 'listHeading' | 'listIntro' | 'journeyHeading' | 'stepTexts'> & { audiences: string[] }
> = {
  bus: {
    listHeading: ['One fare system, built for', 'riders and bus operators'],
    listIntro: 'Five parts that work together, from the card in a rider’s pocket to the reports an operator closes each day.',
    journeyHeading: 'From top-up to history in four steps',
    stepTexts: [
      'Top up your transit card through the supported top-up process.',
      'Present your supported transit card to the reader when you board.',
      'The fare is processed and a clear payment outcome is shown at once.',
      'Check your balance and every fare and top-up in your own history.',
    ],
    audiences: ['Passengers', 'Operators', 'Passengers', 'Passengers', 'Operators'],
  },
  money: {
    listHeading: ['Sending money, with every', 'step easy to follow'],
    listIntro: 'Five capabilities that take a transfer from sign-up to a confirmed payment you can track.',
    journeyHeading: 'From recipient to status in five steps',
    stepTexts: [
      'Pick someone you have sent to before or add a new recipient.',
      'Type how much you want to send.',
      'Check the transaction details and charges first.',
      'Approve the payment when everything looks right.',
      'See where your transfer is until it arrives.',
    ],
    audiences: ['Account', 'Before sending', 'Sending', 'Before confirming', 'After sending'],
  },
};

/**
 * One product tab (products-bus-fare.md / products-money-transfer.md "section#bus-fare"): counter, title, subtitle,
 * description and the 658×493 video frame; then "What we are going to develop" (split header + a five-card navy bento
 * with a UI mock in each card); then the journey rail with a phone per step.
 */
export function ProductPanel({
  content: cms,
  kind,
  id,
  index,
  total,
  tabId,
}: {
  content: ProductContent;
  kind: ProductKind;
  id: string;
  index: number;
  total: number;
  tabId: string;
}) {
  const { audiences, ...defaults } = DEFAULTS[kind];
  const content: ProductContent = {
    ...defaults,
    ...cms,
    items: cms.items.map((it, i) => ({ ...it, audience: it.audience ?? audiences[i] })),
  };
  const video = content.video ?? (kind === 'bus' ? 'pay-card-on-bus' : 'pay-phone-cashless');
  const heading = content.listHeading;
  return (
    <section
      id={id}
      role="tabpanel"
      aria-labelledby={tabId}
      className="scroll-mt-[calc(var(--header-h)+16px)] bg-ds-canvas pb-20 pt-12 md:pt-16 lg:pb-[120px] lg:pt-20"
    >
      <div className="ds-container flex flex-col gap-16 lg:gap-20">
        {/* Intro + video */}
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,598fr)_minmax(0,658fr)] lg:gap-16">
          <div className="flex flex-col gap-4">
            <Counter index={index} total={total} />
            <h2 className="text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] text-ds-navy sm:text-[42px] xl:text-[51px]">
              {plain(content.title)}
            </h2>
            <p className="text-lg font-semibold leading-snug text-ds-blueText md:text-[22px]">{content.subtitle}</p>
            <p className="max-w-[576px] text-base leading-[1.65] text-ds-steel">{content.description}</p>
          </div>
          <div className="relative isolate aspect-[658/493] w-full overflow-hidden rounded-[28px] bg-ds-navy shadow-ds-lg">
            <BackgroundVideo name={video} />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/20" />
            <Chip tone="glass" dot="mint" className="absolute left-4 top-4 md:left-5 md:top-5">
              {content.status}
            </Chip>
            <p className="absolute inset-x-5 bottom-5 text-[15px] font-semibold text-white">{content.subtitle}</p>
          </div>
        </div>

        {/* Capabilities bento */}
        <div className="flex flex-col gap-8 lg:gap-10">
          <SplitHeader
            as="h3"
            id={`${id}-capabilities`}
            eyebrow={content.listTitle}
            title={
              heading && heading.length > 0
                ? heading.map((line, i) => (
                    <span key={i} className="lg:block">
                      {line}
                      {i < heading.length - 1 ? ' ' : ''}
                    </span>
                  ))
                : plain(content.title)
            }
            intro={content.listIntro}
          />
          <ul className="grid gap-px overflow-hidden rounded-[20px] bg-[#1C2438] shadow-ds-lg md:grid-cols-2 lg:grid-cols-3">
            {content.items.map((it, i) => (
              <li key={it.title} className={cn('flex flex-col gap-6 bg-ds-navy p-6 text-white md:p-7', i === 0 && 'md:col-span-2')}>
                <div className="flex flex-col gap-3">
                  <p className="flex items-center gap-2.5 font-mono text-[11px] text-white/60">
                    <span className="text-white">{String(i + 1).padStart(2, '0')}</span>
                    <span aria-hidden className="h-px w-5 bg-white/20" />
                    {it.audience && <span>{it.audience}</span>}
                  </p>
                  <h4 className="t-h3 text-white">{it.title}</h4>
                  <p className={cn('text-[15px] leading-[1.55] text-white/70', i === 0 && 'max-w-[480px]')}>{it.text}</p>
                </div>
                <div aria-hidden className="mt-auto">
                  {bentoMock(kind, i)}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Journey */}
        <div className="flex flex-col gap-10 lg:gap-12">
          <div className="flex max-w-[768px] flex-col gap-3">
            <Eyebrow tone="subtle">{content.journeyTitle}</Eyebrow>
            <h3 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-ds-navy md:text-[34px] xl:text-[40px]">
              {content.journeyHeading ?? `${content.steps.length} steps`}
            </h3>
          </div>
          <StepRail
            steps={content.steps.map((title, i) => ({
              title,
              text: content.stepTexts?.[i],
              visual: journeyVisual(kind, i),
            }))}
          />
        </div>
      </div>
    </section>
  );
}
