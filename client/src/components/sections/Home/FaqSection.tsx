import { useState } from 'react';
import { ArrowLink } from '@/components/ds/Button';
import { Icon } from '@/components/ds/Icon';
import { Accent } from '@/components/ds/Text';
import { useFaqs } from '@/lib/api';
import { cn } from '@/lib/cn';
import type { Segment } from '@/lib/types';
import type { FaqContent } from './types';

const DEFAULT_TITLE: Segment[] = [{ text: 'Frequently asked ' }, { text: 'questions', accent: true }];

/** The old content kept one line per segment with the accent on the first ("Frequently" / "asked questions"). */
function titleOf(content: FaqContent): Segment[] {
  if (content.title?.length) return content.title;
  const lines = content.titleLines?.map((l) => l.text.trim()).filter(Boolean);
  if (!lines?.length) return DEFAULT_TITLE;
  const words = lines.join(' ').split(/\s+/);
  const last = words.pop() ?? '';
  return [{ text: `${words.join(' ')} ` }, { text: last, accent: true }];
}

/**
 * "FAQ accordion" (home.md / interactive.md): chip, "Frequently asked questions", lead and the contact link on the
 * left; the questions from the FAQ collection on the right, the first one open. One item open at a time.
 */
export function FaqSection({ content }: { content: FaqContent }) {
  const { data: faqs = [] } = useFaqs();
  const [openId, setOpenId] = useState<string | null | undefined>(undefined);
  const active = openId === undefined ? faqs[0]?.id : openId;

  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-y border-ds-soft bg-white py-16 lg:py-[65px]">
      <div className="ds-container grid gap-10 lg:grid-cols-[minmax(0,448px)_minmax(0,643px)] lg:justify-between lg:gap-16">
        <div className="flex flex-col items-start gap-5">
          <p className="inline-flex h-[30px] items-center gap-2 rounded-full bg-ds-tintBlue pl-2 pr-3 text-xs font-semibold text-ds-blueText">
            <span aria-hidden className="flex size-4 items-center justify-center rounded-[5px] bg-ds-blue text-[10px] font-bold text-white">
              ?
            </span>
            {content.chip ?? 'Frequently asked questions'}
          </p>
          <h2 id="faq-heading" className="t-h2 max-w-[448px] text-ds-navy">
            <Accent parts={titleOf(content)} solid />
          </h2>
          <p className="max-w-[384px] text-base leading-[1.6] text-ds-slate">{content.lead}</p>
          <ArrowLink href={content.contactHref ?? '/contact-us'}>{content.contactLabel ?? 'Still have a question? Contact us'}</ArrowLink>
        </div>

        <ul className="flex flex-col gap-3">
          {faqs.map((f) => {
            const open = active === f.id;
            return (
              <li
                key={f.id}
                className={cn(
                  'rounded-ds-lg border transition-colors duration-200',
                  open ? 'border-[#DCE4FB] bg-[#F5F7FE]' : 'border-[#ECEFF5] bg-[#F7F8FB] hover:border-[#DCE4FB]',
                )}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-${f.id}`}
                    id={`faq-q-${f.id}`}
                    onClick={() => setOpenId(open ? null : f.id)}
                    className="flex min-h-[68px] w-full items-center justify-between gap-4 px-5 py-[18px] text-left sm:px-7"
                  >
                    <span className="text-base font-semibold leading-[1.5] text-ds-navy sm:text-lg">{f.question}</span>
                    <span
                      aria-hidden
                      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ds-blue text-white shadow-ds-md"
                    >
                      <Icon name={open ? 'minus' : 'plus'} size={14} strokeWidth={1.8} />
                    </span>
                  </button>
                </h3>
                {open && f.answer && (
                  <div id={`faq-${f.id}`} role="region" aria-labelledby={`faq-q-${f.id}`} className="px-5 pb-6 sm:px-7">
                    <p className="max-w-[560px] text-[15px] leading-[1.6] text-ds-slate">{f.answer}</p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
