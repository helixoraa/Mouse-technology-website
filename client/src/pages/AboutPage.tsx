import { PageHero, type HeroAction } from '@/components/layout/PageHero';
import { PageClosing } from '@/components/ds/PageClosing';
import { Accent } from '@/components/ds/Text';
import { Seo } from '@/components/ui/Seo';
import { Areas, type AreasContent } from '@/components/sections/About/Areas';
import { Purpose, type PurposeContent } from '@/components/sections/About/Purpose';
import { getSection, usePage } from '@/lib/api';
import type { Segment } from '@/lib/types';

interface HeroContent {
  eyebrow: string;
  title: Segment[];
  lead: string;
  primaryCta?: HeroAction;
  secondaryCta?: HeroAction;
}

interface WhoWeAreContent {
  heading: Segment[];
  lead: string;
  body: string;
}

/** about.md: hero, the areas we work in with the purpose block, then Let's talk (the homepage's) and the contact form. */
export default function AboutPage() {
  const { data } = usePage('about');
  if (!data) return <div className="min-h-screen bg-ds-navy" />;
  const hero = getSection<HeroContent>(data, 'hero');
  const who = getSection<WhoWeAreContent>(data, 'who-we-are');
  const areas = getSection<AreasContent>(data, 'areas');
  const purpose = getSection<PurposeContent>(data, 'purpose');
  const purposeBlock = purpose && <Purpose content={purpose} lead={who?.lead} body={who?.body} />;
  return (
    <>
      <Seo {...data.seo} />
      {hero && (
        <PageHero
          eyebrow={hero.eyebrow}
          title={hero.title}
          lead={hero.lead}
          primary={hero.primaryCta ?? { label: 'What we work on', href: '#about-work' }}
          secondary={hero.secondaryCta ?? { label: 'Partner with us', href: '/contact-us' }}
        />
      )}
      {areas ? (
        <Areas content={areas} heading={who ? <Accent parts={who.heading} /> : 'Practical products for the things people do every day'}>
          {purposeBlock}
        </Areas>
      ) : (
        purposeBlock && (
          <section className="ds-section bg-ds-canvas">
            <div className="ds-container">{purposeBlock}</div>
          </section>
        )
      )}
      <PageClosing />
    </>
  );
}
