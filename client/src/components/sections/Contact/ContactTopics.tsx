import { cn } from '@/lib/cn';

export interface ContactTopicsContent {
  /** Optional section heading; the design's "What to contact us about" when the CMS has none. */
  title?: string;
  items: { number: string; title: string; text: string }[];
}

const ICONS = ['/design/icon-phone-3d.webp', '/design/icon-briefcase-3d.webp', '/design/icon-handshake-3d.webp'];

/**
 * Desktop positions of the three glass cards around the ring (Contact outline, "What to contact us about" 1000×560),
 * as left/top percentages of the stage, plus the curved connector from the centre tile to each card.
 */
const SPOTS = [
  { card: 'lg:left-0 lg:top-[96px]', path: 'M 456 380 C 360 380 300 330 290 246' },
  { card: 'lg:left-1/2 lg:top-0 lg:-translate-x-1/2', path: 'M 500 336 L 500 150' },
  { card: 'lg:right-0 lg:top-[112px]', path: 'M 544 380 C 640 380 700 340 710 262' },
];

/**
 * "What to contact us about" (Contact outline): centred heading over the faint icon backdrop, the glowing ring with a
 * gradient tile in its centre, and three glass cards (one per topic). Clicking a card picks that topic in the form.
 */
export function ContactTopics({ content, onPick }: { content?: ContactTopicsContent; onPick?: (title: string) => void }) {
  if (!content?.items.length) return null;
  return (
    <section aria-labelledby="topics-heading" className="relative isolate overflow-hidden bg-ds-canvas py-16 md:py-20 lg:py-24">
      <img
        src="/design/contact-icons-bg.webp"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[520px] w-[900px] max-w-[160%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70"
        style={{ background: 'radial-gradient(closest-side, rgba(59,108,246,0.14), rgba(59,108,246,0))' }}
      />
      <div className="ds-container flex flex-col items-center gap-10 lg:gap-6">
        <h2
          id="topics-heading"
          className="text-center text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-ds-navy md:text-[43px]"
        >
          {content.title ?? 'What to contact us about'}
        </h2>
        <div className="relative w-full max-w-[1000px] lg:h-[560px]">
          {/* Ring, connectors and tile: desktop only (the cards stack on smaller screens). */}
          <img
            src="/design/contact-ring.webp"
            alt=""
            aria-hidden
            width={1000}
            height={560}
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 hidden size-full lg:block"
          />
          <svg aria-hidden viewBox="0 0 1000 560" className="pointer-events-none absolute inset-0 hidden size-full lg:block" fill="none">
            {SPOTS.slice(0, content.items.length).map((s, i) => (
              <path key={i} d={s.path} stroke="#3B6CF6" strokeWidth={1.6} strokeDasharray="4 6" strokeLinecap="round" opacity={0.55} />
            ))}
          </svg>
          <div
            aria-hidden
            className="absolute left-1/2 top-[380px] hidden size-[88px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-ds-xl lg:flex"
            style={{
              background: 'linear-gradient(145deg, #7AA8FF 0%, #3B6CF6 55%, #2F5DE0 100%)',
              boxShadow: '0 18px 40px -8px rgba(59,108,246,0.55), 0 0 60px rgba(59,108,246,0.45)',
            }}
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth={1.9}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 6h16v10H8l-4 3V6Z" />
            </svg>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:block">
            {content.items.map((it, i) => (
              <li key={it.number} className={cn('lg:absolute lg:w-[300px]', SPOTS[i]?.card)}>
                <button
                  type="button"
                  onClick={() => onPick?.(it.title)}
                  className="group flex size-full flex-col gap-2.5 rounded-ds-sm border border-white bg-white/70 px-[21px] py-[17px] text-left shadow-ds-md backdrop-blur-md transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-ds-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-blue motion-reduce:hover:translate-y-0"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex size-[46px] shrink-0 items-center justify-center rounded-[16px] bg-white shadow-ds-sm">
                      {ICONS[i] && (
                        <img src={ICONS[i]} alt="" width={31} height={31} loading="lazy" decoding="async" className="size-[31px]" />
                      )}
                    </span>
                    <span className="text-[19px] font-semibold leading-[1.5] text-ds-blueText">{it.title}</span>
                  </span>
                  <span className="text-[13px] leading-[1.5] text-ds-body">{it.text}</span>
                  <span className="sr-only">: choose this topic in the inquiry form</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ContactTopics;
