import { Link } from 'react-router-dom';
import type { Service } from '@/lib/types';
import { mediaUrl, retinaSrcSet } from '@/lib/api';
import { cn } from '@/lib/cn';
import { isExternalUrl } from '@/lib/links';
import { Icon } from '@/components/ds/Icon';

/** extra.image2x is a 2x copy of `image` named "<image name>-2x.<ext>"; ignored once `image` is replaced in the admin. */
function image2x(s: Service): string | undefined {
  const x2 = (s.extra as { image2x?: unknown } | null)?.image2x;
  if (!s.image || typeof x2 !== 'string') return undefined;
  return x2.replace(/-2x(\.\w+)$/, '$1') === s.image ? x2 : undefined;
}

function srcSetOf(s: Service): string | undefined {
  if (!s.image) return undefined;
  const x2 = image2x(s);
  if (x2) return `${mediaUrl(s.image)} 1x, ${mediaUrl(x2)} 2x`;
  return retinaSrcSet(mediaUrl(s.image));
}

/** Tag pills: `extra.tags` from the admin, else the design's tags for the two products. */
function tagsOf(s: Service): string[] {
  const t = (s.extra as { tags?: unknown } | null)?.tags;
  if (Array.isArray(t)) return t.filter((x): x is string => typeof x === 'string' && x.trim() !== '');
  if (/(^|-)bus(-|$)/i.test(s.slug)) return ['Transit', 'Payments'];
  if (/(^|-)payment(-|$)/i.test(s.slug)) return ['Payments', 'Transfers'];
  return [];
}

const DOT: Record<Service['category'], string> = { product: 'bg-ds-blue', planned: 'bg-ds-violet', business: 'bg-ds-mint' };

/**
 * Project card (Projects outline, card screenshot 8b8f9400): white card radius 29 with an inset photo (radius 24),
 * status dot + label, title, summary, tag pills, and a round arrow button at the top right of the text area that
 * turns navy on hover. The whole card is clickable through the arrow link (stretched over the card).
 */
export function ProjectCard({ s, priority = false }: { s: Service; priority?: boolean }) {
  const href = s.ctaHref || '/our-products';
  const external = isExternalUrl(href);
  const tags = tagsOf(s);
  const linkLabel = `${s.ctaLabel || 'Learn more'} about ${s.title}${external ? ' (opens in a new tab)' : ''}`;
  const linkCls =
    'flex size-12 shrink-0 items-center justify-center rounded-full bg-ds-tintPale text-ds-navy transition-colors duration-200 group-hover:bg-ds-navy group-hover:text-white after:absolute after:inset-0 after:rounded-ds-2xl after:content-[""] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ds-blue focus-visible:after:ring-offset-2';
  const icon = <Icon name={external ? 'arrow-up-right' : 'arrow-right'} size={18} strokeWidth={1.7} />;
  return (
    <li className="group relative flex flex-col rounded-ds-2xl border border-ds-line bg-white p-2 shadow-ds-sm transition-shadow duration-200 hover:shadow-ds-md md:p-2.5">
      <div
        className="aspect-[1009/630] w-full overflow-hidden rounded-ds-xl bg-ds-tintCool"
        style={s.gradient && !s.image ? { backgroundImage: s.gradient } : undefined}
      >
        {s.image && (
          <img
            src={mediaUrl(s.image)}
            srcSet={srcSetOf(s)}
            sizes="(min-width: 1024px) 590px, 100vw"
            alt=""
            width={590}
            height={368}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 px-4 pb-5 pt-6 md:px-6 md:pb-7 md:pt-7">
        <div className="flex items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2.5 text-[15px] font-medium text-ds-slate">
            <span aria-hidden className={cn('size-1.5 rounded-full', DOT[s.category])} />
            {s.status}
          </p>
          {external ? (
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={linkLabel} className={linkCls}>
              {icon}
            </a>
          ) : (
            <Link to={href} aria-label={linkLabel} className={linkCls}>
              {icon}
            </Link>
          )}
        </div>
        <h3 className="break-words text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-ds-navy md:text-[30px]">{s.title}</h3>
        <p className="text-base leading-[1.55] text-ds-body md:text-[17px]">{s.summary}</p>
        {tags.length > 0 && (
          <ul className="mt-1 flex flex-wrap gap-2.5" aria-label="Tags">
            {tags.map((t) => (
              <li
                key={t}
                className="inline-flex h-9 items-center rounded-full border border-ds-line px-4 text-sm font-medium text-ds-steel"
              >
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
