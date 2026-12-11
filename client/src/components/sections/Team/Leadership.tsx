import type { Segment } from '@/lib/types';
import { mediaUrl, retinaSrcSet } from '@/lib/api';
import { plain, SplitHeader } from '@/components/ds/Text';

export interface LeadershipContent {
  header: { title: Segment[] | string; subtitle: string; description?: string };
  image: string;
  /** 2x version of `image` (srcset). */
  image2x?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt: string;
  name?: string;
  title?: string;
  /** The white chip on the photo (team.md "Founder"). */
  badge?: string;
  paragraphs: string[];
}

export const leaderSrcSet = (content: LeadershipContent) => {
  const src = mediaUrl(content.image);
  return content.image2x ? `${src} 1x, ${mediaUrl(content.image2x)} 2x` : retinaSrcSet(src);
};

/**
 * team.md "Our leadership": split header, then the founder card (1180×664): photo on the left with a "Founder" chip,
 * role, 40px name and the paragraphs on the right. Stacked below 1024.
 */
export function Leadership({ content, intro }: { content: LeadershipContent; intro?: string }) {
  const src = mediaUrl(content.image);
  return (
    <div className="flex flex-col gap-12">
      <SplitHeader
        id="team-leadership"
        eyebrow={plain(content.header.title)}
        title={content.header.subtitle}
        intro={content.header.description ?? intro}
      />
      <article className="grid overflow-hidden rounded-ds-xl bg-white shadow-ds-md lg:grid-cols-[531fr_649fr]">
        <div className="relative aspect-[531/664] bg-ds-tintCool max-lg:max-h-[560px] max-lg:w-full">
          <img
            src={src}
            srcSet={leaderSrcSet(content)}
            alt={content.imageAlt}
            width={content.imageWidth ?? 531}
            height={content.imageHeight ?? 664}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover object-top"
          />
          <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ds-navy">
            {content.badge ?? 'Founder'}
          </span>
        </div>
        <div className="flex flex-col justify-center gap-4 p-7 sm:p-10 lg:px-12 xl:px-[48px]">
          {content.title && <p className="t-eyebrow text-ds-blueText">{content.title}</p>}
          {content.name && (
            <h3 className="text-[32px] font-semibold leading-[1.5] tracking-[-0.03em] text-ds-navy sm:text-[40px]">{content.name}</h3>
          )}
          <div className="flex flex-col gap-4 text-base leading-[1.6] text-ds-body">
            {content.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
