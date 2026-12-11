import { BackgroundVideo } from '@/components/ds/BackgroundVideo';
import { Button } from '@/components/ds/Button';
import type { HeroContent } from './types';

const AVATARS = [1, 2, 3, 4, 5].map((n) => `/design/avatar-${n}.webp`);

/** Hand-drawn swoosh under the last gradient word ("trade"). */
function Swoosh() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 198 7"
      fill="none"
      preserveAspectRatio="none"
      className="absolute -bottom-[0.06em] left-[2%] h-[0.09em] w-[96%]"
    >
      <defs>
        <linearGradient id="hero-swoosh" x1="0" x2="198" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7AA8FF" />
          <stop offset="1" stopColor="#9D8BFF" />
        </linearGradient>
      </defs>
      <path d="M1.5 5.5C40 1.8 120 0.6 196.5 3.2" stroke="url(#hero-swoosh)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Home hero (home.md "Frame" 1440×900): the street clip (bus-street, blurred so no lettering is readable) full bleed under navy gradients, avatars + audience line,
 * the 81px headline with gradient accent words (a swoosh under the last), the lead and two pill buttons.
 */
export function HeroSection({ content }: { content: HeroContent }) {
  const lastAccent = content.headline.map((s) => !!s.accent).lastIndexOf(true);
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ds-navy text-white lg:min-h-[900px]"
    >
      <BackgroundVideo name="bus-street" full priority className="-z-20" />
      <div aria-hidden className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(90deg, rgba(5,10,24,0.92) 0%, rgba(5,10,24,0.7) 45%, rgba(5,10,24,0.15) 100%)' }}
        />
        <div
          className="absolute inset-x-0 top-0 h-48"
          style={{ background: 'linear-gradient(180deg, rgba(5,10,24,0.7), rgba(5,10,24,0))' }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-2/3"
          style={{ background: 'linear-gradient(0deg, rgba(5,10,24,0.95), rgba(5,10,24,0))' }}
        />
      </div>

      <div className="ds-container flex flex-1 flex-col justify-end gap-7 pb-14 pt-[121px] sm:pb-20 lg:gap-8 lg:px-20 lg:pb-[104px] xl:px-20">
        <div className="flex flex-wrap items-center gap-3.5">
          <ul className="flex" aria-hidden>
            {AVATARS.map((src, i) => (
              <li key={src} className={i ? '-ml-4' : undefined}>
                <img
                  src={src}
                  alt=""
                  width={48}
                  height={48}
                  className="size-10 rounded-full border-2 border-ds-navy object-cover sm:size-12"
                />
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-0.5">
            <p className="text-[15px] font-semibold leading-6 sm:text-base">{content.audienceTitle ?? 'Built for people on the move'}</p>
            <p className="text-[13px] font-semibold leading-4 text-white/80">{content.audienceText ?? 'Riders, senders and businesses'}</p>
          </div>
        </div>

        <h1 id="hero-heading" className="t-display max-w-[1064px] [text-wrap:balance]">
          {content.headline.map((s, i) =>
            s.accent ? (
              <span key={i} className={i === lastAccent ? 'relative inline-block pb-[0.08em] text-accent-dark' : 'text-accent-dark'}>
                {s.text}
                {i === lastAccent && <Swoosh />}
              </span>
            ) : (
              <span key={i}>{s.text}</span>
            ),
          )}
        </h1>

        <p className="max-w-[640px] text-base leading-[1.6] text-white/90 sm:text-lg lg:text-[19px]">{content.lead}</p>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="white" size="lg" href={content.primaryCta.href} circleIcon="arrow-right" className="shadow-ds-md">
            {content.primaryCta.label}
          </Button>
          <Button variant="outline-dark" href={content.secondaryCta.href} className="min-h-[53px] bg-black/25">
            {content.secondaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
