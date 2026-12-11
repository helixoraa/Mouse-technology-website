import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useSite } from '@/lib/api';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ds/Button';
import { Icon } from '@/components/ds/Icon';
import { Logo } from './Logo';

const CONTACT_HREF = '/contact-us';

/**
 * Site header (navigation.md): fixed, 81px. Logo · links (from site.nav) · white "Contact Us" pill (the nav entry
 * pointing at /contact-us). Transparent over the dark heroes, navy glass once the page scrolls. Below 1024px the
 * links move into a menu sheet.
 */
export function Navbar() {
  const { data: site } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const nav = site?.nav ?? [];
  const contact = nav.find((l) => l.href === CONTACT_HREF);
  const links = nav.filter((l) => l.href !== CONTACT_HREF);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!sheetRef.current?.contains(t) && !buttonRef.current?.contains(t)) setOpen(false);
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300',
        scrolled || open ? 'bg-ds-navy/85 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only left-4 top-4 z-50 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ds-navy focus:not-sr-only focus:absolute"
      >
        Skip to content
      </a>
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[72px] max-w-[1368px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[81px] lg:px-6"
      >
        <Logo siteName={site?.siteName} logoUrl={site?.logoUrl} />
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <NavLink
                to={l.href}
                end={l.href === '/'}
                className={({ isActive }) =>
                  cn(
                    'inline-flex h-[38px] items-center rounded-full px-3 text-[15px] font-semibold transition-colors xl:px-[14px]',
                    isActive ? 'bg-white/10 text-white' : 'text-white hover:bg-white/[0.08] hover:text-ds-sky',
                  )
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {contact && (
            <Button
              href={contact.href}
              variant="white"
              circleIcon="arrow-right"
              size="sm"
              className="hidden min-h-10 text-sm sm:inline-flex [&>span:last-child]:size-6"
            >
              {contact.label}
            </Button>
          )}
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} size={20} strokeWidth={1.6} />
          </button>
        </div>
      </nav>
      {open && (
        <div ref={sheetRef} id="mobile-menu" className="border-t border-white/10 bg-ds-navy px-5 pb-6 pt-3 sm:px-8 lg:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <NavLink
                  to={l.href}
                  end={l.href === '/'}
                  className={({ isActive }) =>
                    cn(
                      'flex min-h-12 items-center justify-between border-b border-white/[0.08] text-lg font-semibold',
                      isActive ? 'text-ds-sky' : 'text-white',
                    )
                  }
                >
                  {l.label}
                  <Icon name="arrow-right" size={16} />
                </NavLink>
              </li>
            ))}
          </ul>
          {contact && (
            <Button href={contact.href} variant="white" circleIcon="arrow-right" size="lg" className="mt-5 w-full justify-between">
              {contact.label}
            </Button>
          )}
        </div>
      )}
    </header>
  );
}
