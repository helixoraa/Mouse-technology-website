import { Link } from 'react-router-dom';
import { useSite } from '@/lib/api';
import { mailHref, officesOf, telHref } from '@/lib/contact';
import { isExternalUrl } from '@/lib/links';
import type { NavLink as NavItem } from '@/lib/types';
import { Logo } from './Logo';

const CONTACT_HREF = '/contact-us';
const linkCls = 'inline-flex min-h-6 items-center text-sm text-white/90 transition-colors hover:text-ds-sky max-lg:min-h-10';

function FooterLink({ link }: { link: NavItem }) {
  if (isExternalUrl(link.href) || /^(mailto|tel):/i.test(link.href))
    return (
      <a href={link.href} className={linkCls}>
        {link.label}
      </a>
    );
  return (
    <Link to={link.href} className={linkCls}>
      {link.label}
    </Link>
  );
}

/**
 * Site footer (footer.md): logo + tagline, the link columns from site.footer with a "Contact" column (email, office
 * phones, Contact Us) before the last one, the copyright line and the large "Maouaj" word-mark cut off at the bottom.
 */
export function Footer() {
  const { data: site } = useSite();
  if (!site) return <footer className="min-h-[526px] bg-ds-navy" />;
  const { footer } = site;
  const contactLabel = site.nav.find((l) => l.href === CONTACT_HREF)?.label ?? 'Contact Us';
  const contactLinks: NavItem[] = [
    ...(mailHref(site.email) ? [{ label: site.email, href: mailHref(site.email)! }] : []),
    ...officesOf(site)
      .filter((o) => telHref(o.phone))
      .map((o) => ({ label: o.phone, href: telHref(o.phone)! })),
    { label: contactLabel, href: CONTACT_HREF },
  ];
  // The Contact column carries the Contact Us link, so it is not repeated in the other columns.
  const columns = footer.columns.map((c) => ({ ...c, links: c.links.filter((l) => l.href !== CONTACT_HREF) }));
  const at = Math.max(columns.length - 1, 0);
  const all = [...columns.slice(0, at), { title: 'Contact', links: contactLinks }, ...columns.slice(at)];

  return (
    <footer className="relative isolate overflow-hidden bg-ds-navy text-white">
      {/* Glow behind the word-mark (footer.md: 1728×474 gradient, radius 50). */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[260px] left-1/2 -z-10 h-[474px] w-[1728px] -translate-x-1/2 rounded-[50%] opacity-70 blur-[90px]"
        style={{ background: 'radial-gradient(closest-side, rgba(59,108,246,0.55), rgba(106,76,224,0.25) 60%, transparent)' }}
      />
      <div className="ds-container pt-16 lg:pt-20">
        <div className="mx-auto flex max-w-[1272px] flex-col gap-12 lg:flex-row lg:justify-between lg:gap-10">
          <div className="flex max-w-[425px] flex-col gap-4">
            <Logo siteName={site.siteName} logoUrl={site.logoUrl} size="lg" />
            <p className="max-w-[320px] text-[15px] leading-[1.6] text-white/90">{footer.tagline}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:gap-8">
            {all.map((col) => (
              <div key={col.title} className="flex min-w-0 flex-col gap-4 lg:w-[178px]">
                <h2 className="text-[15px] font-semibold capitalize text-white">{col.title.toLowerCase()}</h2>
                <ul className="flex flex-col gap-3 max-lg:gap-0">
                  {col.links.map((l) => (
                    <li key={l.href + l.label} className="[overflow-wrap:anywhere]">
                      <FooterLink link={l} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="mx-auto mt-12 max-w-[1272px] text-sm font-semibold text-white/90">{footer.copyright}</p>
      </div>
      {/* Giant word-mark, cropped by the bottom edge (decorative). */}
      <div
        aria-hidden
        className="pointer-events-none relative mx-auto mt-8 h-[72px] max-w-[1440px] select-none overflow-hidden sm:h-[110px] lg:h-[156px]"
      >
        <div className="absolute left-1/2 top-2 flex -translate-x-1/2 items-start gap-[2.5vw] lg:top-4">
          <img src="/brand/maouaj-icon.svg" alt="" className="mt-[1vw] h-[13vw] w-auto max-h-[187px] opacity-90" />
          <span
            className="font-semibold leading-[0.85] tracking-[-0.04em] text-transparent [-webkit-background-clip:text] [background-clip:text]"
            style={{
              fontSize: 'min(17vw, 245px)',
              backgroundImage: 'linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.55) 45%, rgba(255,255,255,0.05) 85%)',
            }}
          >
            Maouaj
          </span>
        </div>
      </div>
    </footer>
  );
}
