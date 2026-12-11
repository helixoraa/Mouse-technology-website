import { Link } from 'react-router-dom';
import { mediaUrl } from '@/lib/api';
import { cn } from '@/lib/cn';

/**
 * Header/footer brand (navigation.md, footer.md): the 32px "twin peaks" mark (public/brand, from the design pack's
 * logo/ folder) + "Maouaj" in SemiBold 18 (header) / 22 (footer). A logo uploaded in the admin (site.logoUrl) replaces both.
 */
export function Logo({
  siteName = 'MAOUAJ Technology',
  logoUrl,
  tone = 'dark',
  size = 'md',
  className,
}: {
  siteName?: string;
  logoUrl?: string | null;
  tone?: 'dark' | 'light';
  size?: 'md' | 'lg';
  className?: string;
}) {
  return (
    <Link to="/" className={cn('inline-flex min-h-11 shrink-0 items-center gap-2.5', className)} aria-label={`${siteName} home`}>
      {logoUrl ? (
        <img src={mediaUrl(logoUrl)} alt="" height={40} className="h-10 w-auto" />
      ) : (
        <>
          <img src="/brand/maouaj-icon.svg" alt="" width={32} height={32} className="size-8" />
          <span
            aria-hidden
            className={cn(
              'font-semibold tracking-[-0.02em]',
              size === 'lg' ? 'text-[22px]' : 'text-lg',
              tone === 'dark' ? 'text-white' : 'text-ds-navy',
            )}
          >
            Maouaj
          </span>
        </>
      )}
    </Link>
  );
}
