import { useEffect, useRef, useState } from 'react';
import { Accent } from '@/components/ds/Text';
import { cn } from '@/lib/cn';
import type { PaymentContent } from './types';

/** Step texts from the design, used when the CMS step has none. */
const STEP_TEXT: Record<string, string> = {
  '01': 'Add the person you are sending money to and their details.',
  '02': 'Type in how much you want to send.',
  '03': 'See the applicable fees and the total to pay before you confirm.',
  '04': 'Confirm, then follow the transfer from processing to completed.',
};

/**
 * Circle centres on the arc around the globe (desktop frame 686×680): an arc of radius 310 centred on the globe, so the
 * numbered circles follow its curve.
 */
const ARC = [
  { x: 129, y: 50 },
  { x: 316, y: 250 },
  { x: 316, y: 430 },
  { x: 129, y: 630 },
];

/**
 * "section#how-it-works" (home.md): navy band with a blue glow; chip + "Send money in just four steps" + lead on the
 * left; the globe with the four numbered steps on a curved path on the right. The step nearest the middle of the
 * screen is lit, the others dimmed (hover / focus also lights a step).
 */
export function PaymentSection({ content }: { content: PaymentContent }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const steps = content.steps.slice(0, 4);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = refs.current.indexOf(e.target as HTMLLIElement);
          if (i >= 0) setActive(i);
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [steps.length]);

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="relative isolate overflow-hidden bg-ds-navy py-20 text-white lg:py-28 xl:min-h-[904px] xl:py-[112px]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-120px] top-[-120px] size-[480px] rounded-full bg-[#3C6EF5]/20 blur-[120px]" />
        <div
          className="absolute inset-x-0 bottom-0 h-48"
          style={{ background: 'linear-gradient(0deg, rgba(5,10,24,1), rgba(5,10,24,0))' }}
        />
      </div>
      <div className="ds-container grid items-center gap-12 lg:grid-cols-[minmax(0,410px)_minmax(0,1fr)] lg:gap-6">
        <div className="flex flex-col gap-6">
          <p className="w-fit rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-ds-navy">
            {content.chip ?? `${steps.length} easy steps`}
          </p>
          <h2
            id="how-heading"
            className="max-w-[410px] font-semibold"
            style={{ fontSize: 'clamp(34px, 3.9vw, 56px)', lineHeight: 1.04, letterSpacing: '-0.04em' }}
          >
            <Accent parts={content.title} dark />
          </h2>
          <p className="max-w-[410px] text-base leading-[1.6] text-white/90">{content.lead}</p>
        </div>

        <div className="relative lg:h-[680px]">
          <img
            src="/design/globe.webp"
            alt=""
            width={440}
            height={440}
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute left-1/2 top-0 hidden size-[440px] -translate-x-1/2 lg:left-[-20px] lg:top-1/2 lg:block lg:-translate-y-1/2 lg:translate-x-0 xl:left-0"
          />
          <svg aria-hidden viewBox="0 0 686 680" fill="none" className="absolute right-0 top-0 hidden h-[680px] w-[686px] lg:block">
            <path d="M129 50A310 310 0 0 1 129 630" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeDasharray="6 8" />
          </svg>
          <ol className="relative ml-6 flex flex-col gap-8 border-l border-dashed border-white/20 pl-6 sm:pl-8 lg:ml-0 lg:absolute lg:right-0 lg:top-0 lg:block lg:h-[680px] lg:w-[686px] lg:border-0 lg:p-0">
            {steps.map((s, i) => {
              const on = active === i;
              return (
                <li
                  key={s.no}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  onMouseEnter={() => setActive(i)}
                  className="relative flex items-center gap-5 lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:w-[370px] lg:-translate-y-1/2"
                  style={{ ['--x' as string]: `${ARC[i].x - 32}px`, ['--y' as string]: `${ARC[i].y}px` }}
                >
                  <span
                    aria-hidden
                    className={cn(
                      'flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-white bg-white text-base font-semibold text-ds-navy shadow-ds-md transition-[box-shadow,transform] duration-300 max-lg:-ml-[48px] sm:max-lg:-ml-[56px] lg:size-16 lg:text-lg',
                      on && 'scale-105 shadow-[0_0_0_8px_rgba(59,108,246,0.25)]',
                    )}
                  >
                    {s.no}
                  </span>
                  <div
                    className={cn('flex max-w-[330px] flex-col gap-2 transition-opacity duration-300', on ? 'opacity-100' : 'opacity-50')}
                  >
                    <h3 className="text-xl font-semibold leading-[1.4] tracking-[-0.02em] lg:text-2xl">{s.label}</h3>
                    {(s.text ?? STEP_TEXT[s.no]) && <p className="text-base leading-[1.55] text-white">{s.text ?? STEP_TEXT[s.no]}</p>}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
