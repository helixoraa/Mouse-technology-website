import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';
import { RichText } from '@/components/ui/RichText';

export interface PolicyContent {
  title: string;
  /** One paragraph, or several (RichText blocks: **bold**, [links](/path), "- " lists). */
  intro: string | string[];
  sidebarTitle: string;
  /** Each paragraph is a RichText block. */
  articles: { number: string; title: string; paragraphs: string[] }[];
}

/** The fixed navbar is 81px tall: a section counts as current once its top passes just below it. */
const SPY_OFFSET = 120;

/**
 * Readable policy layout (Terms and Privacy): heading + intro, a sticky "On this page" card with scroll-spy, and
 * numbered article cards. `anchorPrefix` keeps each page's existing section anchors (#policy-section-3, #policy-3).
 */
export function PolicyArticles({ content, anchorPrefix = 'policy-section-' }: { content: PolicyContent; anchorPrefix?: string }) {
  const anchor = (n: string) => `${anchorPrefix}${n}`;
  const [active, setActive] = useState(content.articles[0]?.number);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      let current = content.articles[0]?.number;
      for (const a of content.articles) {
        const el = document.getElementById(`${anchorPrefix}${a.number}`);
        if (el && el.getBoundingClientRect().top <= SPY_OFFSET) current = a.number;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [content.articles, anchorPrefix]);

  return (
    <section className="bg-ds-canvas py-16 md:py-20 lg:py-24" aria-labelledby="policy-heading">
      <div className="ds-container">
        <div className="mx-auto max-w-ds">
          <h2 id="policy-heading" className="t-h2-sm text-ds-navy">
            {content.title}
          </h2>
          <div className="mt-5 flex max-w-[860px] flex-col gap-3 text-base leading-[1.6] text-ds-body">
            <RichText blocks={content.intro} />
          </div>
          <div className="mt-10 flex flex-col gap-8 lg:mt-14 lg:grid lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-start lg:gap-10">
            <nav
              aria-label={content.sidebarTitle}
              className="w-full rounded-ds-lg border border-ds-line bg-white p-3 shadow-ds-xs lg:sticky lg:top-[105px] lg:max-h-[calc(100vh-129px)] lg:overflow-y-auto"
            >
              <p className="px-3 pb-3 pt-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ds-label">
                {content.sidebarTitle}
              </p>
              <ul className="grid gap-1 md:grid-cols-2 lg:flex lg:flex-col">
                {content.articles.map((a) => {
                  const on = a.number === active;
                  return (
                    <li key={a.number}>
                      <a
                        href={`#${anchor(a.number)}`}
                        aria-current={on ? 'true' : undefined}
                        onClick={() => setActive(a.number)}
                        className={cn(
                          'flex min-h-11 items-center gap-3 rounded-ds-sm px-3 py-2 text-sm leading-[1.35] transition-colors',
                          on ? 'bg-ds-tintBlue font-semibold text-ds-blueText' : 'text-ds-steel hover:bg-ds-canvas hover:text-ds-navy',
                        )}
                      >
                        <span className="w-7 shrink-0 font-mono text-xs font-medium">{a.number}</span>
                        <span>{a.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="flex min-w-0 flex-col gap-5">
              {content.articles.map((a) => (
                <article
                  key={a.number}
                  id={anchor(a.number)}
                  data-number={a.number}
                  className="scroll-mt-[105px] rounded-ds-lg border border-ds-line bg-white px-5 py-6 md:px-8 md:py-8"
                >
                  <header className="mb-4 flex items-center gap-4">
                    <span
                      className={cn(
                        'flex size-9 shrink-0 items-center justify-center rounded-ds-sm font-mono text-xs font-medium transition-colors',
                        a.number === active ? 'bg-ds-blue text-white' : 'bg-ds-tintPale text-ds-steel',
                      )}
                    >
                      {a.number}
                    </span>
                    <h3 className="text-xl font-semibold leading-[1.3] tracking-[-0.01em] text-ds-navy md:text-[24px]">{a.title}</h3>
                  </header>
                  <div className="max-w-[820px] text-[15px] leading-[1.65] text-ds-body [&>*+*]:mt-4">
                    <RichText blocks={a.paragraphs} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
