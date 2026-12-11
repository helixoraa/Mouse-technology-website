import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Segment } from '@/lib/types';
import { cn } from '@/lib/cn';
import { Icon } from '@/components/ds/Icon';
import { MockRow } from '@/components/ds/Phone';
import { plain, SplitHeader } from '@/components/ds/Text';

interface Area {
  number: string;
  status: string;
  title: string;
  text: string;
  /** Where the card links to (about.md: the two products and hossainandmoallema.com are links). */
  href?: string;
}

export interface AreasContent {
  header: { title: Segment[] | string; subtitle: string; description: string };
  items: Area[];
}

/** Default links, by title: the two products and the spice export business. */
const defaultHref = (title: string) =>
  /\bbus\b/i.test(title)
    ? '/our-products'
    : /payment|money/i.test(title)
      ? '/our-products?product=money-transfer'
      : /hossain/i.test(title)
        ? 'https://hossainandmoallema.com/'
        : undefined;

const panel = 'rounded-[14px] border border-ds-line bg-white shadow-ds-sm';

/** The mini illustrations at the bottom of each card (about.md), in card order. */
const ART: (() => ReactNode)[] = [
  () => (
    <div className="relative h-full w-full max-w-[330px]">
      <div
        className="absolute left-0 top-9 flex h-[140px] w-[208px] -rotate-6 flex-col justify-between rounded-xl p-3.5 text-white shadow-ds-md"
        style={{ background: 'linear-gradient(135deg, #3B6CF6 0%, #6A4CE0 100%)' }}
      >
        <span className="text-[7px] font-semibold tracking-[0.2em]">TRANSIT</span>
        <span className="h-[22px] w-[29px] rounded bg-gradient-to-br from-[#F4D78B] to-[#C9A24A]" />
        <span className="flex items-end justify-between">
          <span className="text-[7px]">•••• 0042</span>
          <span className="text-[9px] font-semibold">Maouaj</span>
        </span>
      </div>
      <div className={cn(panel, 'absolute right-0 top-4 w-[193px] rounded-none rounded-t-[14px] p-0 pt-2')}>
        <p className="px-3.5 text-[11px] text-ds-dim">Balance</p>
        <p className="px-3.5 pb-2 text-xl font-medium text-ds-navy">320.00</p>
        <MockRow label="Route tap" value="−30.00" valueClass="font-normal" className="border-t border-ds-tint px-3.5 py-2" />
        <MockRow label="Top-up" value="+50.00" valueClass="font-normal text-ds-green" className="border-t border-ds-tint px-3.5 py-2" />
      </div>
    </div>
  ),
  () => (
    <div className={cn(panel, 'mt-4 flex w-[230px] flex-col gap-3 self-start rounded-b-none p-4 pb-5')}>
      <p className="flex items-baseline justify-between">
        <span className="text-xs font-semibold text-ds-navy">Review transfer</span>
        <span className="text-[10px] text-ds-dim">To Omar H.</span>
      </p>
      <span className="h-px bg-ds-slash" />
      <MockRow label="Amount" value="250.00" valueClass="font-normal" />
      <MockRow label="Charges" value="2.50" valueClass="font-normal" />
      <span className="h-px bg-ds-slash" />
      <p className="flex items-center justify-between text-ds-navy">
        <span className="text-[11px] font-semibold">Total</span>
        <span className="text-lg font-semibold">252.50</span>
      </p>
      <span className="flex h-9 items-center justify-center rounded-xl bg-ds-blue text-xs font-semibold text-white">Confirm</span>
    </div>
  ),
  () => (
    <div className={cn(panel, 'relative mt-4 h-[206px] w-[min(391px,100%)] self-start overflow-hidden rounded-b-none bg-[#E6EBF4]')}>
      <span className="absolute -left-6 top-16 h-4 w-[130%] -rotate-[8deg] bg-white/90" />
      <span className="absolute left-[38%] -top-4 h-[130%] w-4 rotate-[14deg] bg-white/90" />
      <span className="absolute bottom-6 left-[20%] h-3 w-1/2 rotate-[24deg] bg-white/70" />
      <svg viewBox="0 0 200 120" className="absolute inset-0 size-full" preserveAspectRatio="none" aria-hidden>
        <path d="M40 92 C 80 70, 110 80, 150 30" fill="none" stroke="#3B6CF6" strokeWidth="3" strokeDasharray="1 6" strokeLinecap="round" />
      </svg>
      <span className="absolute left-[18%] top-[72%] size-3.5 rounded-full border-[3px] border-white bg-ds-mint shadow-ds-xs" />
      <span className="absolute left-[74%] top-[20%] size-3.5 rounded-full border-[3px] border-white bg-ds-navy shadow-ds-xs" />
      <span className="absolute right-3 top-3 rounded-xl bg-white px-3 py-1 text-[11px] font-semibold text-ds-body shadow-ds-xs">
        Concept · Planned
      </span>
    </div>
  ),
  () => (
    <div className={cn(panel, 'mt-4 flex w-[min(391px,100%)] flex-col gap-3 self-start rounded-b-none p-4')}>
      <p className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ds-navy">Products</span>
        <span className="rounded-md border border-ds-line px-2 py-0.5 text-[11px] text-ds-body">Cart</span>
      </p>
      <div className="grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="flex flex-col gap-2 rounded-[10px] border border-ds-tint p-1.5">
            <span className="aspect-square rounded-md bg-gradient-to-br from-[#E9EEFB] to-[#CFD9F3]" />
            <span className="h-1.5 w-4/5 rounded-full bg-[#DDE3EE]" />
            <span className="h-1.5 w-2/5 rounded-full bg-ds-tint" />
          </span>
        ))}
      </div>
    </div>
  ),
  () => (
    <div className="flex h-full items-end gap-3 px-6">
      {[
        [1, 150],
        [2, 174],
        [3, 138],
        [4, 162],
        [5, 126],
      ].map(([n, h]) => (
        <img
          key={n}
          src={`/design/textile-${n}.webp`}
          alt=""
          width={63}
          height={h}
          loading="lazy"
          className="rounded-t-[10px] object-cover shadow-ds-sm"
        />
      ))}
    </div>
  ),
  () => (
    <div className={cn(panel, 'mt-4 flex w-[240px] flex-col gap-3 self-start rounded-b-none p-4 pb-5')}>
      <p className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ds-navy">Export shipment</span>
        <span className="rounded-full bg-[#3CDD9A]/15 px-2 py-0.5 text-[10px] font-semibold text-ds-green">Wholesale</span>
      </p>
      <span className="h-px bg-ds-slash" />
      <MockRow label="Product" value="Green cardamom" />
      <MockRow label="Origin" value="Guatemala" />
      <MockRow label="Range" value="Spices & agri" />
      <span className="flex h-8 items-end gap-0.5">
        {Array.from({ length: 34 }, (_, i) => (
          <span key={i} className={cn('w-1 bg-ds-navy', i % 3 === 0 && 'opacity-50')} style={{ height: [32, 19, 27, 13][i % 4] }} />
        ))}
      </span>
    </div>
  ),
];

function Card({ area, art, href }: { area: Area; art?: () => ReactNode; href?: string }) {
  const external = href?.startsWith('http');
  const body = (
    <>
      <div className="flex flex-col gap-2 px-7 pt-7">
        <h3 className="t-h3 flex items-start justify-between gap-3 text-ds-navy">
          <span className="min-w-0 break-words">{area.title}</span>
          {href && (
            <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-ds-tint text-ds-navy transition-colors group-hover:bg-ds-blue group-hover:text-white">
              <Icon name="arrow-up-right" size={14} />
            </span>
          )}
        </h3>
        <p className="text-[15px] leading-[1.55] text-ds-body">{area.text}</p>
      </div>
      <div
        aria-hidden
        className="mt-auto flex h-[230px] justify-center overflow-hidden px-6"
        style={{ background: 'linear-gradient(180deg, #F4F6FB 0%, #E6ECF8 100%)' }}
      >
        {art?.()}
      </div>
    </>
  );
  const cls = 'group flex h-full flex-col gap-6 bg-white';
  if (!href) return <div className={cls}>{body}</div>;
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cn(cls, 'transition-colors hover:bg-ds-canvas')}>
        {body}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  return (
    <Link to={href} className={cn(cls, 'transition-colors hover:bg-ds-canvas')}>
      {body}
    </Link>
  );
}

/**
 * about.md section#about-work: split header, then six cards in a 1px #E3E8F3 frame (3×2 on desktop), each with a mini
 * illustration of the product or business. The products and hossainandmoallema.com are links.
 */
export function Areas({ content, heading, children }: { content: AreasContent; heading: ReactNode; children?: ReactNode }) {
  return (
    <section id="about-work" className="ds-section scroll-mt-20 bg-ds-canvas" aria-labelledby="about-work-title">
      <div className="ds-container flex flex-col gap-12">
        <SplitHeader id="about-work-title" eyebrow={plain(content.header.title)} title={heading} intro={content.header.description} />
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-px overflow-hidden rounded-[20px] border border-ds-line bg-ds-line shadow-ds-sm md:grid-cols-2 lg:grid-cols-3">
          {content.items.map((a, i) => (
            <li key={a.number || a.title}>
              <Card area={a} art={ART[i]} href={a.href ?? defaultHref(a.title)} />
            </li>
          ))}
        </ul>
        {children}
      </div>
    </section>
  );
}
