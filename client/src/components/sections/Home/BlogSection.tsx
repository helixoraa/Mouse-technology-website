import { Link } from 'react-router-dom';
import { Button } from '@/components/ds/Button';
import { Icon } from '@/components/ds/Icon';
import { Accent } from '@/components/ds/Text';
import { mediaUrl, retinaSrcSet, usePosts } from '@/lib/api';
import { cn } from '@/lib/cn';
import { formatDate } from '@/lib/date';
import type { Post } from '@/lib/types';
import type { BlogContent } from './types';

/** Grid rhythm of the design: wide, narrow, narrow / narrow, narrow, wide (652 / 318 on a 4-column 1320 grid). */
const isWide = (i: number) => i % 6 === 0 || i % 6 === 5;

function Tile({ post, wide, href, readLabel }: { post: Post; wide: boolean; href: string; readLabel: string }) {
  const src = mediaUrl(post.image);
  return (
    <li className={cn(wide && 'sm:col-span-2')}>
      <Link
        to={href}
        className="group relative isolate flex h-[300px] flex-col justify-between overflow-hidden rounded-ds-xl bg-ds-navy p-6 text-white shadow-ds-md sm:h-[320px]"
      >
        {src && (
          <img
            src={src}
            srcSet={retinaSrcSet(src)}
            alt=""
            width={wide ? 652 : 318}
            height={320}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,10,24,0.55) 0%, rgba(5,10,24,0.15) 35%, rgba(5,10,24,0.35) 60%, rgba(5,10,24,0.88) 100%)',
          }}
        />
        <p className="text-[11px] font-semibold uppercase tracking-[0.06em]">
          {post.category}
          <span aria-hidden className="mx-1.5">
            •
          </span>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </p>
        <div className="flex flex-col items-start gap-4">
          <h3
            className={cn(
              'text-[21px] font-semibold leading-[1.18] tracking-[-0.02em] sm:text-[23px]',
              wide ? 'max-w-[313px]' : 'max-w-[270px]',
            )}
          >
            {post.title}
          </h3>
          <span className="inline-flex h-[35px] items-center gap-2 rounded-lg bg-white px-3.5 text-[13px] font-semibold text-ds-navy shadow-ds-xs transition-colors group-hover:bg-ds-muted">
            {readLabel}
            <Icon name="arrow-up-right" size={12} strokeWidth={1.7} />
          </span>
        </div>
      </Link>
    </li>
  );
}

/** "section#blog" (home.md): "Blog & Updates." + lead + "View all updates", then up to six image tiles. */
export function BlogSection({ content }: { content: BlogContent }) {
  const { data: posts = [] } = usePosts();
  const picked = content.postSlugs?.length
    ? content.postSlugs.map((s) => posts.find((p) => p.slug === s)).filter((p): p is Post => !!p)
    : posts;
  const shown = picked.slice(0, 6);
  return (
    <section id="blog" aria-labelledby="blog-heading" className="bg-ds-canvas py-16 md:py-24 xl:py-16">
      <div className="ds-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-3">
            <h2
              id="blog-heading"
              className="font-semibold text-ds-navy"
              style={{ fontSize: 'clamp(32px, 3.55vw, 51px)', lineHeight: 1.06, letterSpacing: '-0.04em' }}
            >
              <Accent parts={content.title} solid />
            </h2>
            <p className="max-w-[384px] text-base leading-[1.6] text-ds-slate">{content.lead}</p>
          </div>
          <Button variant="outline" size="sm" href={content.linkHref} circleIcon="arrow-right" className="w-fit bg-white">
            {content.linkLabel}
          </Button>
        </div>
        {shown.length > 0 && (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {shown.map((p, i) => (
              <Tile
                key={p.id}
                post={p}
                wide={isWide(i)}
                href={`${content.linkHref}#${p.slug}`}
                readLabel={content.readLabel ?? 'Read article'}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
