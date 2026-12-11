import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

/**
 * Decorative looping clip (DESIGN.md "Videos"). Files live in public/media, re-encoded from the design pack:
 * `<name>-<width>.mp4` (H.264, no audio, faststart) with `<name>-<width>.webp` / `.jpg` posters.
 *
 * - Renders the poster first; the <video> (muted, autoplay, loop, playsinline, preload="metadata", poster) is only
 *   mounted when the clip is near the viewport, so off-screen clips cost nothing.
 * - Stays a still image under prefers-reduced-motion, Save-Data, or a 2G/slow-2G connection.
 * - Pauses while off screen.
 */
export type ClipName = 'bus-street' | 'pay-card-on-bus' | 'pay-phone-cashless';
const WIDTHS: Record<ClipName, number[]> = { 'bus-street': [720, 1280], 'pay-card-on-bus': [720, 1280], 'pay-phone-cashless': [720] };
/**
 * File stem in public/media for each clip (the clip names are stored in page content, so they stay stable).
 * - bus-street: the whole frame is blurred (sigma 7) so no bus board, sign, plate or badge is readable.
 * - pay-card-on-bus -> bus-fare-tap: the reader's screen is blurred for the whole clip (tracked) and the passenger's
 *   transit card while it is in view, so no third-party text or logo is readable. New stem so cached copies of the
 *   old file are never shown.
 */
const FILE: Record<ClipName, string> = {
  'bus-street': 'bus-street',
  'pay-card-on-bus': 'bus-fare-tap',
  'pay-phone-cashless': 'pay-phone-cashless',
};

interface NetworkInformation {
  saveData?: boolean;
  effectiveType?: string;
}

function prefersStill(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  const c = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  return !!c && (c.saveData === true || c.effectiveType === '2g' || c.effectiveType === 'slow-2g');
}

/** Largest width the screen needs: 1280 for full-width heroes on large/hi-dpi screens, else 720. */
function pickWidth(name: ClipName, full: boolean): number {
  const widths = WIDTHS[name];
  const need = (full ? window.innerWidth : Math.min(window.innerWidth, 700)) * Math.min(window.devicePixelRatio || 1, 2);
  return widths.find((w) => w >= need * 0.85) ?? widths[widths.length - 1];
}

export function BackgroundVideo({
  name,
  full = false,
  className,
  priority = false,
}: {
  name: ClipName;
  /** Full-width (hero) clip: may use the 1280 file. */
  full?: boolean;
  className?: string;
  /** Above the fold: load the poster eagerly with high priority (it is the LCP image). */
  priority?: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [width, setWidth] = useState(() => (typeof window === 'undefined' ? 720 : pickWidth(name, full)));
  const [play, setPlay] = useState(false);

  useEffect(() => {
    setWidth(pickWidth(name, full));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      if (prefersStill()) setPlay(false);
    };
    reduce.addEventListener('change', update);
    if (prefersStill()) return () => reduce.removeEventListener('change', update);
    const el = wrap.current;
    if (!el || !('IntersectionObserver' in window)) {
      setPlay(true);
      return () => reduce.removeEventListener('change', update);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!prefersStill()) setPlay(true);
          void video.current?.play().catch(() => undefined);
        } else video.current?.pause();
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      reduce.removeEventListener('change', update);
    };
  }, [name, full]);

  const file = `/media/${FILE[name] ?? name}-${width}`;
  const poster = `${file}.webp`;
  return (
    <div ref={wrap} aria-hidden className={cn('absolute inset-0 overflow-hidden', className)}>
      <picture>
        <source srcSet={poster} type="image/webp" />
        <img
          src={`${file}.jpg`}
          alt=""
          width={width}
          height={Math.round((width * 9) / 16)}
          className="absolute inset-0 size-full object-cover"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          {...(priority ? { fetchpriority: 'high' } : {})}
        />
      </picture>
      {play && (
        <video
          ref={video}
          className="absolute inset-0 size-full object-cover"
          src={`${file}.mp4`}
          poster={poster}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          tabIndex={-1}
        />
      )}
    </div>
  );
}
