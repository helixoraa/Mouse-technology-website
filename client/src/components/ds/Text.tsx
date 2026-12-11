import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { Segment } from '@/lib/types';

/** Segments with accent words rendered in the design's gradient (light or dark background). */
export function Accent({ parts, dark = false, solid = false }: { parts: Segment[] | string | undefined; dark?: boolean; solid?: boolean }) {
  if (!parts) return null;
  if (typeof parts === 'string') return <>{parts}</>;
  const accent = solid ? (dark ? 'text-ds-sky' : 'text-ds-blueText') : dark ? 'text-accent-dark' : 'text-accent';
  return (
    <>
      {parts.map((p, i) =>
        p.accent ? (
          <span key={i} className={accent}>
            {p.text}
          </span>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}

/** Plain text of a segmented title (for aria labels, alt text). */
export const plain = (parts: Segment[] | string | undefined) =>
  typeof parts === 'string' ? parts : (parts ?? []).map((p) => p.text).join('');

/**
 * Status / label chip with a coloured dot. "light": white pill with a hairline (section chips on light backgrounds);
 * "dark": glass pill on navy (hero chips); "blue": tint pill (FAQ).
 */
export function Chip({
  children,
  tone = 'light',
  dot = 'blue',
  className,
  as: Tag = 'p',
}: {
  children: ReactNode;
  tone?: 'light' | 'dark' | 'glass' | 'blue';
  dot?: 'blue' | 'mint' | 'violet' | 'none';
  className?: string;
  as?: ElementType;
}) {
  return (
    <Tag
      className={cn(
        'inline-flex w-fit items-center gap-2 rounded-full text-xs font-semibold',
        tone === 'light' && 'h-7 border border-ds-line bg-white px-3 text-ds-steel shadow-ds-xs',
        tone === 'dark' && 'h-8 border border-white/25 bg-white/5 px-3.5 text-[13px] text-white',
        tone === 'glass' && 'h-8 border border-white/60 bg-black/40 px-3 text-white backdrop-blur-sm',
        tone === 'blue' && 'h-[30px] bg-ds-tintBlue px-3 text-ds-blueText',
        className,
      )}
    >
      {dot !== 'none' && (
        <span
          aria-hidden
          className={cn(
            'size-1.5 shrink-0 rounded-full',
            dot === 'blue' && 'bg-ds-blue',
            dot === 'mint' && 'bg-ds-mint',
            dot === 'violet' && 'bg-ds-violet',
          )}
        />
      )}
      {children}
    </Tag>
  );
}

/** Mono upper-case label above section headings ("WHAT WE ARE GOING TO DEVELOP"). */
export function Eyebrow({
  children,
  className,
  tone = 'subtle',
}: {
  children: ReactNode;
  className?: string;
  tone?: 'subtle' | 'muted' | 'blue' | 'sky';
}) {
  return (
    <p
      className={cn(
        't-eyebrow',
        tone === 'subtle' && 'text-ds-label',
        tone === 'muted' && 'text-ds-grey',
        tone === 'blue' && 'text-ds-blueText',
        tone === 'sky' && 'text-ds-sky',
        className,
      )}
    >
      {children}
    </p>
  );
}

/** "01 / 02" product counter (mono 12). */
export function Counter({ index, total, className }: { index: number; total: number; className?: string }) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <p className={cn('font-mono text-xs font-semibold text-ds-label', className)} aria-label={`${index} of ${total}`}>
      <span className="text-accent">{pad(index)}</span>
      <span className="mx-1.5 text-ds-slash">/</span>
      {pad(total)}
    </p>
  );
}

/**
 * Inner-section header (about.md "Areas we work in", products "What we are going to develop"): eyebrow + heading on
 * the left, a short intro on the right, bottom-aligned on desktop.
 */
export function SplitHeader({
  eyebrow,
  title,
  intro,
  id,
  as: H = 'h2',
  className,
  titleClass = 't-h2-sm',
  dark = false,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  as?: ElementType;
  className?: string;
  titleClass?: string;
  dark?: boolean;
}) {
  return (
    <div className={cn('flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12', className)}>
      <div className="flex max-w-[707px] flex-col gap-3">
        {eyebrow && <Eyebrow tone={dark ? 'sky' : 'subtle'}>{eyebrow}</Eyebrow>}
        <H id={id} className={cn(titleClass, dark ? 'text-white' : 'text-ds-navy')}>
          {title}
        </H>
      </div>
      {intro && <p className={cn('max-w-[416px] text-[15px] leading-[1.6]', dark ? 'text-white/80' : 'text-ds-body')}>{intro}</p>}
    </div>
  );
}
