import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getSection, usePage, useServices } from '@/lib/api';
import type { Segment } from '@/lib/types';
import { Seo } from '@/components/ui/Seo';
import { PageHero, type HeroAction } from '@/components/layout/PageHero';
import { PageClosing } from '@/components/ds/PageClosing';
import type { CtaContent } from '@/components/ds/LetsTalk';
import { SegmentedToggle } from '@/components/ds/SegmentedToggle';
import { ProductPanel, type ProductContent } from '@/components/sections/Products/ProductPanel';
import { PlannedProducts, type PlannedProductsContent } from '@/components/sections/Products/PlannedProducts';

interface HeroContent {
  eyebrow?: string;
  title: Segment[];
  lead?: string;
  primaryCta?: HeroAction;
  secondaryCta?: HeroAction;
}

/** The two product tabs. `param` is the ?product= value; `id` is also the panel's anchor (#bus-fare, #payment). */
const TABS = [
  { id: 'bus-fare', key: 'busFare', kind: 'bus', param: 'bus-fare', label: 'Bus fare platform' },
  { id: 'payment', key: 'payment', kind: 'money', param: 'money-transfer', label: 'Money transfer' },
] as const;
type TabId = (typeof TABS)[number]['id'];

/** Tab from the URL: ?product=money-transfer (footer link) or #payment (old anchor) open the second tab. */
function tabFromUrl(search: string, hash: string): TabId {
  const p = new URLSearchParams(search).get('product');
  const byParam = TABS.find((t) => t.param === p || t.id === p);
  if (byParam) return byParam.id;
  const byHash = TABS.find((t) => `#${t.id}` === hash);
  return byHash?.id ?? 'bus-fare';
}

/** Phones: both tabs must fit without sideways scrolling, so the toggle drops its 01/02 badges and steps down a size. */
function useNarrow() {
  const query = '(max-width: 479px)';
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return narrow;
}

/** "Our products" sentence case of the stored upper-case eyebrow. */
const sentence = (s: string) => (s === s.toUpperCase() ? s.charAt(0) + s.slice(1).toLowerCase() : s);

export default function ProductsPage() {
  const { data } = usePage('products');
  const { data: services } = useServices();
  const location = useLocation();
  const navigate = useNavigate();
  const active = tabFromUrl(location.search, location.hash);
  const narrow = useNarrow();

  // Content loads after the first paint, so the browser cannot jump to #payment / #bus-fare / #products itself.
  useEffect(() => {
    if (!data || !location.hash) return;
    // Next frame: after the layout's scroll-to-top on navigation.
    const raf = requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(raf);
  }, [data, location.hash]);

  if (!data) return <div className="min-h-screen bg-ds-navy" />;

  const hero = getSection<HeroContent>(data, 'hero');
  const planned = getSection<PlannedProductsContent>(data, 'planned');
  const cta = getSection<CtaContent>(data, 'cta');
  const products = TABS.map((t) => ({ ...t, content: getSection<ProductContent>(data, t.key) })).filter(
    (t): t is typeof t & { content: ProductContent } => !!t.content,
  );
  const current = products.find((p) => p.id === active) ?? products[0];

  const inDev = services?.filter((s) => s.category === 'product').length || products.length;
  const plannedCount = services?.filter((s) => s.category === 'planned').length || planned?.items.length || 0;
  const eyebrow = `${sentence(hero?.eyebrow ?? 'Our products')} · ${inDev} in development${plannedCount ? `, ${plannedCount} planned` : ''}`;

  const select = (id: string) => {
    const tab = TABS.find((t) => t.id === id);
    if (!tab) return;
    const search = tab.id === 'bus-fare' ? '' : `?product=${tab.param}`;
    navigate({ pathname: location.pathname, search }, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <Seo title={data.seo.title} description={data.seo.description} ogImage={data.seo.ogImage} />
      <PageHero
        eyebrow={eyebrow}
        title={hero?.title ?? 'What our products do.'}
        lead={hero?.lead}
        primary={hero?.primaryCta ?? { label: 'See what we’re building', href: '#products' }}
        secondary={hero?.secondaryCta ?? { label: 'Partner with us', href: '/contact-us' }}
      />
      {current && (
        <>
          <div id="products" className="scroll-mt-[var(--header-h)] bg-ds-canvas px-4 pt-12 md:pt-16">
            <SegmentedToggle
              className="mx-auto w-fit"
              label="Choose a product"
              size={narrow ? 'md' : 'lg'}
              value={current.id}
              onChange={select}
              items={products.map((p, i) => ({
                id: p.id,
                label: p.content.tabLabel ?? p.label,
                badge: narrow ? undefined : String(i + 1).padStart(2, '0'),
                controls: p.id === current.id ? p.id : undefined,
              }))}
            />
          </div>
          <ProductPanel
            key={current.id}
            id={current.id}
            tabId={`tab-${current.id}`}
            kind={current.kind}
            content={current.content}
            index={products.indexOf(current) + 1}
            total={products.length}
          />
        </>
      )}
      <PlannedProducts content={planned} />
      <PageClosing cta={cta} />
    </>
  );
}
