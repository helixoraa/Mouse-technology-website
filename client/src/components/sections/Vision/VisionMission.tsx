import type { ReactNode } from 'react';
import type { Segment } from '@/lib/types';
import { cn } from '@/lib/cn';
import { Accent, Chip, Eyebrow } from '@/components/ds/Text';

interface Stat {
  value: string;
  title: string;
  text: string;
}

export interface VisionMissionContent {
  /** our-focus.md "VISION & MISSION" eyebrow and the 54px heading above the bento. */
  eyebrow?: string;
  heading?: Segment[] | string;
  vision: { label: string; text: string };
  mission: { label: string; text: string };
  /** The three figure cards: everyday needs, in development, planned next. */
  stats?: Stat[];
  /** The two photos: [move, pay]. */
  photos?: { src: string; alt: string; label: string }[];
}

const STATS: Stat[] = [
  { value: '3', title: 'Everyday needs', text: 'Move, pay and trade. Transport, payments and commerce shape everything we build.' },
  { value: '2', title: 'In development', text: 'Cashless bus travel and digital money transfers come first.' },
  { value: '2', title: 'Planned next', text: 'Ride-hailing and e-commerce, each with its own service proposition.' },
];

const PHOTOS = [
  { src: '/design/focus-bus-v2.webp', alt: 'A city bus in service', label: 'Move' },
  { src: '/design/focus-terminal-v2.webp', alt: 'A card payment at a terminal', label: 'Pay' },
];

function Photo({ photo, className }: { photo: { src: string; alt: string; label: string }; className?: string }) {
  return (
    <figure className={cn('relative min-h-[220px] overflow-hidden rounded-ds-xl bg-ds-tintCool', className)}>
      <img
        src={photo.src}
        alt={photo.alt}
        width={1306}
        height={708}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
      <Chip as="figcaption" tone="glass" dot="none" className="absolute left-5 top-5 h-7">
        {photo.label}
      </Chip>
    </figure>
  );
}

/** A bento card: big Medium 58 figure at the top, title + text at the bottom. */
function Card({
  value,
  title,
  text,
  tone,
  className,
}: {
  value: string;
  title: string;
  text: ReactNode;
  tone: 'navy' | 'tint' | 'gradient';
  className?: string;
}) {
  const dark = tone !== 'tint';
  return (
    <article
      className={cn(
        'flex min-h-[200px] flex-col justify-between gap-10 rounded-ds-xl p-7',
        tone === 'navy' && 'bg-ds-navy text-white',
        tone === 'tint' && 'bg-ds-tint text-ds-navy',
        tone === 'gradient' && 'text-white',
        className,
      )}
      style={tone === 'gradient' ? { background: 'linear-gradient(165deg, #3B6CF6 0%, #6A4CE0 100%)' } : undefined}
    >
      <p aria-hidden className="text-[58px] font-medium leading-none tracking-[-0.04em]">
        {value}
      </p>
      <div className="flex flex-col gap-2">
        <h3 className="t-h3">{title}</h3>
        <p className={cn('text-[15px] leading-[1.55]', dark ? 'text-white/90' : 'text-ds-body')}>{text}</p>
      </div>
    </article>
  );
}

/** The white mark of the logo (the blue tile in the bento). */
function Mark() {
  return (
    <svg viewBox="0 0 120 120" width={56} height={56} aria-hidden>
      <g transform="translate(0,5)">
        <g fill="none" stroke="#fff" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 94 L41 30 L64 94" />
          <path d="M56 94 L79 30 L102 94" opacity=".6" />
        </g>
        <circle cx="79" cy="14" r="6" fill="#fff" />
      </g>
    </svg>
  );
}

/**
 * our-focus.md section#vision: eyebrow, 54px heading and a 1320-wide bento (photo, vision, mission, logo tile, figure
 * cards, photo). From 1280 the design's grid (columns 208/208/208/320/320, rows 354/228/354); below that a two-column
 * grid without the decorative tiles; one column on phones.
 */
export function VisionMission({ content }: { content: VisionMissionContent }) {
  const stats = STATS.map((s, i) => ({ ...s, ...content.stats?.[i] }));
  const photos = PHOTOS.map((p, i) => ({ ...p, ...content.photos?.[i] }));
  return (
    <section id="vision" className="ds-section scroll-mt-20 bg-white">
      <div className="ds-container flex flex-col gap-10 lg:gap-12">
        <div className="flex max-w-[768px] flex-col gap-3">
          <Eyebrow>{content.eyebrow ?? 'Vision & mission'}</Eyebrow>
          <h2 className="t-h2 text-ds-navy">
            <Accent parts={content.heading ?? 'Practical technology for everyday life'} />
          </h2>
        </div>
        <div
          className={cn(
            'grid gap-3.5 md:grid-cols-2',
            'xl:grid-cols-[208fr_208fr_210fr_320fr_320fr] xl:grid-rows-[354px_228px_354px]',
            "xl:[grid-template-areas:'bus_bus_bus_vis_mis'_'logo_grey_needs_vis_dev'_'plan_plan_needs_pay_pay']",
          )}
        >
          <Photo photo={photos[0]} className="md:col-span-2 md:min-h-[300px] xl:col-span-1 xl:[grid-area:bus]" />
          <Card tone="navy" value="01" title={content.vision.label} text={content.vision.text} className="xl:[grid-area:vis]" />
          <Card tone="tint" value="02" title={content.mission.label} text={content.mission.text} className="xl:[grid-area:mis]" />
          <div aria-hidden className="hidden items-center justify-center rounded-ds-xl bg-ds-blue xl:flex xl:[grid-area:logo]">
            <Mark />
          </div>
          <div aria-hidden className="hidden rounded-ds-xl bg-ds-tint xl:block xl:[grid-area:grey]" />
          <Card tone="gradient" {...stats[0]} className="md:col-span-2 xl:col-span-1 xl:[grid-area:needs]" />
          <Card tone="tint" {...stats[1]} className="xl:[grid-area:dev]" />
          <Card tone="tint" {...stats[2]} className="xl:[grid-area:plan]" />
          <Photo photo={photos[1]} className="md:col-span-2 md:min-h-[300px] xl:col-span-1 xl:[grid-area:pay]" />
        </div>
      </div>
    </section>
  );
}
