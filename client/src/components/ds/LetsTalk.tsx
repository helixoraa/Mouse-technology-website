import { Button } from './Button';
import { Chip } from './Text';

export interface CtaContent {
  eyebrow: string;
  lines: string[];
  text: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}

/** "Let's talk" casing of the CMS eyebrow (stored upper case for the old design). */
const sentence = (s: string) => (s === s.toUpperCase() ? s.charAt(0) + s.slice(1).toLowerCase() : s);

/**
 * "Section / Let's talk" (sections.md): black band, two dotted robot hands reaching to the centre, a glow orb,
 * chip + two-line heading (second line in the gradient) + text + Contact / Explore buttons. Content: each page's `cta`.
 */
export function LetsTalk({ content }: { content: CtaContent }) {
  const [first, ...rest] = content.lines;
  return (
    <section aria-labelledby="talk-heading" className="relative isolate overflow-hidden bg-black text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[30px]"
          style={{ background: 'radial-gradient(closest-side, rgba(59,108,246,0.35), rgba(106,76,224,0.12) 60%, transparent)' }}
        />
        <img
          src="/design/hand-left.webp"
          alt=""
          width={262}
          height={200}
          loading="lazy"
          className="absolute left-0 top-4 w-[180px] -translate-x-[12%] opacity-80 sm:w-[260px] lg:top-1/2 lg:w-[432px] lg:-translate-y-1/2 lg:translate-x-0 lg:opacity-100"
        />
        <img
          src="/design/hand-right.webp"
          alt=""
          width={250}
          height={180}
          loading="lazy"
          className="absolute bottom-4 right-0 w-[180px] translate-x-[12%] opacity-80 sm:w-[260px] lg:bottom-auto lg:top-1/2 lg:w-[432px] lg:-translate-y-1/2 lg:translate-x-0 lg:opacity-100"
        />
        <img
          src="/design/talk-orb.webp"
          alt=""
          width={225}
          height={227}
          loading="lazy"
          className="absolute right-[18%] top-[10%] hidden w-[165px] opacity-80 xl:block"
        />
      </div>
      <div className="ds-container flex min-h-[520px] flex-col items-center justify-center pb-36 pt-36 text-center sm:pb-44 sm:pt-44 lg:min-h-[587px] lg:py-20">
        <div className="flex max-w-[672px] flex-col items-center gap-6">
          <Chip tone="dark" dot="mint" className="h-[31px] text-xs">
            {sentence(content.eyebrow)}
          </Chip>
          <h2 id="talk-heading" className="t-h2 text-white">
            <span className="block">{first}</span>
            {rest.map((l) => (
              <span key={l} className="text-accent-dark block pb-1">
                {l}
              </span>
            ))}
          </h2>
          <p className="max-w-[480px] text-[15px] leading-[1.6] text-white/85">{content.text}</p>
          <div className="mt-1 flex flex-wrap justify-center gap-3">
            <Button href={content.primary.href} variant="white" icon="arrow-right" className="min-h-[45px] px-6 text-sm">
              {content.primary.label}
            </Button>
            <Button href={content.secondary.href} variant="outline-dark" className="min-h-[47px] px-[25px] text-sm">
              {content.secondary.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
