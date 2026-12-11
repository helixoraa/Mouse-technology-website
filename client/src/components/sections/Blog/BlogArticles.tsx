import { useEffect, useLayoutEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { mediaUrl, retinaSrcSet, usePosts } from '@/lib/api';
import { cn } from '@/lib/cn';
import type { Post } from '@/lib/types';
import { formatDate } from '@/lib/date';
import { SegmentedToggle } from '@/components/ds/SegmentedToggle';

export interface BlogArticlesContent {
  /** Toggle labels in order: All, Product explainers, Company news. */
  filters: string[];
  /** No longer shown (the design has no read link while articles are not published); kept for stored content. */
  readLabel?: string;
  /** Status line on the featured article (design: "Full article coming soon"). */
  comingSoonLabel?: string;
  /** Chip on the featured image (design: "Latest"). */
  latestLabel?: string;
  emptyTitle: string;
  emptyText: string;
  /** No longer used (stored content still has it): the page size is fixed at POSTS_PER_PAGE. */
  pageSize?: number;
  prevLabel?: string;
  nextLabel?: string;
}

/** The pager only appears once a filtered list has more than this many posts, and then pages by the same number. */
export const POSTS_PER_PAGE = 9;

type Kind = 'explainer' | 'introduction' | 'news' | 'other';
/** Category text from the admin → design kind ("Company News" and "Company news" are the same). */
const kindOf = (category: string): Kind => {
  const c = category.trim().toLowerCase();
  if (c.startsWith('product explainer')) return 'explainer';
  if (c.startsWith('product introduction')) return 'introduction';
  if (c === 'company news') return 'news';
  return 'other';
};

const FILTERS = [
  { id: 'all', fallback: 'All', test: () => true },
  { id: 'product-explainers', fallback: 'Product explainers', test: (k: Kind) => k === 'explainer' || k === 'introduction' },
  { id: 'company-news', fallback: 'Company news', test: (k: Kind) => k === 'news' },
] as const;
type FilterId = (typeof FILTERS)[number]['id'];

const PILL: Record<Kind, string> = {
  explainer: 'bg-ds-blue/10 text-ds-blueText',
  news: 'bg-ds-violet/10 text-ds-violet',
  introduction: 'bg-ds-mint/15 text-ds-green',
  other: 'bg-ds-tintPale text-ds-steel',
};

function Meta({ post }: { post: Post }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span
        className={cn(
          'inline-flex h-[25px] items-center whitespace-nowrap rounded-full px-3 text-xs font-semibold',
          PILL[kindOf(post.category)],
        )}
      >
        {post.category}
      </span>
      <time dateTime={post.publishedAt} className="text-[13px] text-ds-label">
        {formatDate(post.publishedAt)}
      </time>
    </div>
  );
}

/** React 18 doesn't know the camelCase fetchPriority prop (it warns); the lowercase HTML attribute passes through. */
const HIGH_PRIORITY = { fetchpriority: 'high' } as ImgHTMLAttributes<HTMLImageElement>;

function Featured({ post, latest, comingSoon }: { post: Post; latest: string; comingSoon: string }) {
  const src = mediaUrl(post.image);
  return (
    <article
      id={post.slug}
      className="grid scroll-mt-24 overflow-hidden rounded-ds-xl bg-white shadow-ds-lg lg:grid-cols-[minmax(0,689fr)_minmax(0,551fr)]"
    >
      <div className="relative bg-ds-tintCool lg:min-h-[400px]">
        {/* The page's largest image (LCP): load it first, never lazily. */}
        <img
          src={src}
          srcSet={retinaSrcSet(src)}
          alt=""
          width={689}
          height={400}
          {...HIGH_PRIORITY}
          className="aspect-[689/400] w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
        />
        <span className="absolute left-5 top-5 inline-flex h-[25px] items-center rounded-full bg-white/90 px-3 text-xs font-semibold text-ds-navy">
          {latest}
        </span>
      </div>
      <div className="flex flex-col justify-center gap-5 p-6 md:p-10 lg:px-12">
        <Meta post={post} />
        <h2 className="text-[28px] font-semibold leading-[1.13] tracking-[-0.03em] text-ds-navy md:text-[38px]">{post.title}</h2>
        <p className="text-base leading-[1.6] text-ds-body">{post.excerpt}</p>
        <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-ds-label">
          <span aria-hidden className="size-1.5 rounded-full bg-ds-blue" />
          {comingSoon}
        </p>
      </div>
    </article>
  );
}

function Card({ post, large }: { post: Post; large: boolean }) {
  const src = mediaUrl(post.image);
  return (
    <article id={post.slug} className="flex scroll-mt-24 flex-col overflow-hidden rounded-ds-lg bg-white shadow-ds-sm">
      <div className="bg-ds-tintCool">
        <img
          src={src}
          srcSet={retinaSrcSet(src)}
          alt=""
          width={large ? 608 : 397}
          height={large ? 380 : 248}
          loading="lazy"
          decoding="async"
          className={cn('w-full object-cover', large ? 'aspect-[608/380]' : 'aspect-[397/248]')}
        />
      </div>
      <div className="flex flex-col gap-3 px-6 pb-7 pt-6">
        <Meta post={post} />
        <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-ds-navy">{post.title}</h3>
        <p className="text-[15px] leading-[1.55] text-ds-body">{post.excerpt}</p>
      </div>
    </article>
  );
}

function Pager({
  page,
  pages,
  onChange,
  prev,
  next,
}: {
  page: number;
  pages: number;
  onChange: (p: number) => void;
  prev: string;
  next: string;
}) {
  const btn =
    'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm font-semibold transition-colors disabled:opacity-50';
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className={cn(btn, 'border-ds-line bg-white text-ds-steel hover:bg-ds-tintPale')}
      >
        <span aria-hidden>←</span>&nbsp;{prev}
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`Page ${n}`}
          aria-current={n === page ? 'page' : undefined}
          onClick={() => onChange(n)}
          className={cn(
            btn,
            n === page ? 'border-ds-navy bg-ds-navy text-white' : 'border-ds-line bg-white text-ds-navy hover:bg-ds-tintPale',
          )}
        >
          {n}
        </button>
      ))}
      <button
        type="button"
        disabled={page === pages}
        onClick={() => onChange(page + 1)}
        className={cn(btn, 'border-ds-line bg-white text-ds-steel hover:bg-ds-tintPale')}
      >
        {next}&nbsp;<span aria-hidden>→</span>
      </button>
    </nav>
  );
}

/**
 * Blog outline "section#articles": category toggle (state in ?category=), featured article, two large cards, then
 * rows of three, a "More articles soon" box, and a pager only for long lists. Every article keeps its slug as its
 * id, so /blog#<slug> links still land on it.
 */
export function BlogArticles({ content }: { content?: BlogArticlesContent }) {
  const { data: posts = [] } = usePosts();
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();
  const [page, setPage] = useState(1);
  const filter: FilterId = FILTERS.find((f) => f.id === params.get('category'))?.id ?? 'all';
  useEffect(() => setPage(1), [filter]);

  // A /blog#<slug> link: show the page holding that article, then bring it into view.
  const target = hash ? decodeURIComponent(hash.slice(1)) : '';
  useEffect(() => {
    if (!target) return;
    const list = posts.filter((p) => FILTERS.find((f) => f.id === filter)!.test(kindOf(p.category)));
    const at = list.findIndex((p) => p.slug === target);
    if (at >= 0) setPage(Math.floor(at / POSTS_PER_PAGE) + 1);
  }, [target, posts, filter]);
  const scrolled = useRef('');
  useLayoutEffect(() => {
    if (!target || scrolled.current === target) return;
    const el = document.getElementById(target);
    if (!el) return;
    scrolled.current = target;
    el.scrollIntoView();
  }, [target, page, posts.length]);

  if (!content) return null;
  // Stored labels are used only when they line up with the three design filters (older content had four).
  const labels = FILTERS.map((f, i) => (content.filters?.length === FILTERS.length ? content.filters[i] : f.fallback));
  const lists = FILTERS.map((f) => posts.filter((p) => f.test(kindOf(p.category))));
  const list = lists[FILTERS.findIndex((f) => f.id === filter)];
  const pages = Math.max(1, Math.ceil(list.length / POSTS_PER_PAGE));
  const current = Math.min(page, pages);
  const slice = list.slice((current - 1) * POSTS_PER_PAGE, current * POSTS_PER_PAGE);
  const [featured, ...rest] = slice;
  const pair = rest.slice(0, 2);
  const rows = rest.slice(2);

  const setFilter = (id: string) => {
    const next = new URLSearchParams(params);
    if (id === 'all') next.delete('category');
    else next.set('category', id);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <section id="articles" aria-label="Articles" className="scroll-mt-20 bg-ds-canvas pb-20 pt-12 md:pb-24 md:pt-16">
      <div className="ds-container">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-8 md:gap-10">
          <SegmentedToggle
            className="self-center"
            label="Filter articles"
            value={filter}
            onChange={setFilter}
            items={FILTERS.map((f, i) => ({ id: f.id, label: labels[i], badge: String(lists[i].length), controls: 'articles-panel' }))}
          />
          <div id="articles-panel" role="tabpanel" aria-labelledby={`tab-${filter}`} className="flex flex-col gap-8 md:gap-10">
            {featured && (
              <Featured
                post={featured}
                latest={content.latestLabel ?? 'Latest'}
                comingSoon={content.comingSoonLabel ?? 'Full article coming soon'}
              />
            )}
            {pair.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                {pair.map((p) => (
                  <Card key={p.id} post={p} large />
                ))}
              </div>
            )}
            {rows.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rows.map((p) => (
                  <Card key={p.id} post={p} large={false} />
                ))}
              </div>
            )}
            {list.length === 0 && <p className="text-center text-ds-body">No articles in this category yet.</p>}
            {current === pages && (
              <div className="flex flex-col items-center gap-2 rounded-ds-lg border border-ds-slash px-6 py-10 text-center">
                <p className="text-[17px] font-semibold text-ds-navy">{content.emptyTitle}</p>
                <p className="max-w-[448px] text-[15px] leading-[1.55] text-ds-body">{content.emptyText}</p>
              </div>
            )}
            {pages > 1 && (
              <Pager
                page={current}
                pages={pages}
                onChange={setPage}
                prev={content.prevLabel ?? 'Prev'}
                next={content.nextLabel ?? 'Next'}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default BlogArticles;
