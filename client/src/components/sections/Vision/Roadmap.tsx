import type { ReactNode } from 'react';
import type { Segment } from '@/lib/types';
import { cn } from '@/lib/cn';
import { Icon } from '@/components/ds/Icon';
import { MockRow, Phone, PhoneStage } from '@/components/ds/Phone';
import { StepRail } from '@/components/ds/StepRail';
import { plain, SplitHeader } from '@/components/ds/Text';

export interface RoadmapContent {
  header: { title: Segment[] | string; subtitle: string; description: string };
  items: { number: string; title: string; text: string; status: string }[];
}

const isPlanned = (status: string) => status.trim().toLowerCase() === 'planned';

function Concept() {
  return <p className="mt-auto pb-3 text-center text-[10px] text-ds-dim">Concept screen · Planned</p>;
}

/** our-focus.md concept screens, one per step: fare accepted, transfer status, ride, shop. */
const SCREENS: (() => ReactNode)[] = [
  () => (
    <>
      <div className="mt-6 flex flex-col items-center gap-2 text-center">
        <span className="relative flex size-16 items-center justify-center rounded-full bg-ds-mint text-white shadow-[0_8px_20px_rgba(61,220,151,0.4)]">
          <span className="absolute -inset-4 rounded-full bg-ds-mint/20" />
          <Icon name="check" size={28} strokeWidth={2} />
        </span>
        <p className="mt-2 text-[17px] font-semibold text-ds-navy">Fare accepted</p>
        <p className="text-[11px] text-ds-dim">Payment recorded</p>
      </div>
      <div className="flex flex-col rounded-2xl bg-white">
        <MockRow label="Type" value="Route tap" className="border-b border-ds-tint px-3 py-2.5" />
        <MockRow label="Status" value="Accepted" valueClass="text-ds-green" className="border-b border-ds-tint px-3 py-2.5" />
        <MockRow label="Remaining balance" value="320.00" className="px-3 py-2.5" />
      </div>
      <span className="flex h-[43px] items-center justify-center rounded-2xl bg-ds-navy text-[13px] font-semibold text-white">Done</span>
    </>
  ),
  () => (
    <>
      <p className="text-sm font-semibold text-ds-navy">Transfer status</p>
      <div className="flex flex-col gap-1 rounded-2xl bg-white p-3.5">
        <span className="text-[10px] text-ds-dim">To Omar Haddad</span>
        <span className="text-xl font-semibold text-ds-navy">250.00</span>
        <span className="inline-flex w-fit items-center gap-1 rounded-full bg-ds-sky/15 px-2 py-0.5 text-[10px] font-semibold text-ds-blueText">
          <span className="size-1.5 rounded-full bg-ds-blue" />
          On its way
        </span>
      </div>
      <ol className="flex flex-col">
        {['Submitted', 'Processing', 'Delivered'].map((s, i) => (
          <li key={s} className="relative flex h-[43px] gap-3">
            {i < 2 && <span className="absolute left-[9px] top-[19px] h-6 w-px bg-[#DDE3EE]" />}
            <span className={cn('size-[19px] shrink-0 rounded-full', i < 2 ? 'bg-ds-mint' : 'border-2 border-ds-blue bg-white')} />
            <span className="text-[11px] font-semibold text-ds-navy">{s}</span>
          </li>
        ))}
      </ol>
      <span className="flex h-[43px] items-center justify-center rounded-2xl bg-ds-navy text-[13px] font-semibold text-white">
        View history
      </span>
    </>
  ),
  () => (
    <>
      <p className="text-sm font-semibold text-ds-navy">Ride</p>
      <div className="relative h-[150px] overflow-hidden rounded-2xl bg-[#E6EBF4] shadow-ds-xs">
        <span className="absolute -left-4 top-10 h-3 w-[140%] -rotate-12 bg-white/80" />
        <span className="absolute left-14 top-0 h-full w-3 rotate-6 bg-white/80" />
        <span className="absolute left-8 top-[92px] size-3 rounded-full border-2 border-white bg-ds-mint" />
        <span className="absolute right-8 top-6 size-3 rounded-full border-2 border-white bg-ds-navy" />
      </div>
      <div className="flex flex-col gap-1.5 rounded-2xl bg-white p-3 text-[11px] text-ds-navy">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-ds-mint" />
          Pickup
        </span>
        <span className="ml-[3px] h-3 w-px bg-[#DDE3EE]" />
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-ds-navy" />
          Destination
        </span>
      </div>
      <span className="flex h-[43px] items-center justify-center rounded-2xl bg-ds-blue text-[13px] font-semibold text-white shadow-ds-sm">
        Request ride
      </span>
      <Concept />
    </>
  ),
  () => (
    <>
      <p className="text-sm font-semibold text-ds-navy">Shop</p>
      <span className="flex h-[33px] items-center rounded-xl bg-white px-3 text-[11px] text-ds-dim shadow-ds-xs">Search products</span>
      <div className="grid grid-cols-2 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="flex h-[84px] flex-col gap-1.5 rounded-xl bg-white p-1.5 shadow-ds-xs">
            <span className="h-[50px] rounded-lg bg-gradient-to-br from-[#E9EEFB] to-[#CFD9F3]" />
            <span className="h-1.5 w-4/5 rounded-full bg-[#DDE3EE]" />
            <span className="h-1.5 w-2/5 rounded-full bg-ds-tint" />
          </span>
        ))}
      </div>
      <span className="flex h-[43px] items-center justify-center rounded-2xl bg-ds-navy text-[13px] font-semibold text-white">
        View cart
      </span>
      <Concept />
    </>
  ),
];

/**
 * our-focus.md "From vision to products": split header, then the four products as a numbered rail, each with its
 * status ("Now · In development", "Next · Planned") and a concept phone screen.
 */
export function Roadmap({ content }: { content: RoadmapContent }) {
  return (
    <section className="ds-section bg-white" aria-labelledby="focus-roadmap">
      <div className="ds-container flex flex-col gap-12">
        <SplitHeader
          id="focus-roadmap"
          eyebrow={plain(content.header.title)}
          title={content.header.subtitle}
          intro={content.header.description}
        />
        <StepRail
          steps={content.items.map((r, i) => {
            const planned = isPlanned(r.status);
            const screen = SCREENS[i % SCREENS.length];
            return {
              title: r.title,
              meta: (
                <p className={cn('flex items-center gap-2 text-[13px] font-semibold', planned ? 'text-ds-label' : 'text-ds-blueText')}>
                  <span aria-hidden className={cn('size-1.5 rounded-full', planned ? 'bg-ds-violet' : 'bg-ds-blue')} />
                  {planned ? 'Next' : 'Now'} · {r.status}
                </p>
              ),
              visual: (
                <PhoneStage>
                  <Phone>{screen()}</Phone>
                </PhoneStage>
              ),
            };
          })}
        />
      </div>
    </section>
  );
}
