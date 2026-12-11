import { useState } from 'react';
import { getSection, usePage, useSite } from '@/lib/api';
import { mailHref } from '@/lib/contact';
import type { Segment } from '@/lib/types';
import { Seo } from '@/components/ui/Seo';
import { PageHero, type HeroAction } from '@/components/layout/PageHero';
import { ContactFormSection } from '@/components/ds/ContactFormSection';
import { ContactTopics, type ContactTopicsContent } from '@/components/sections/Contact/ContactTopics';
import type { ContactFormContent } from '@/components/sections/Contact/ContactForm';

interface ContactHeroContent {
  eyebrow: string;
  title: Segment[];
  lead: string;
  primaryCta?: HeroAction;
}
interface ContactDetailsContent {
  /** Heading and lead of the form section (design: "Talk to the MAOUAJ team"). */
  title?: Segment[] | string;
  lead?: string;
  emailLabel?: string;
}

const DEFAULT_TITLE: Segment[] = [{ text: 'Talk to the ' }, { text: 'MAOUAJ team', accent: true }];
const DEFAULT_LEAD = 'Contact MAOUAJ Technology to discuss a product, a business inquiry or a potential partnership.';

export default function ContactPage() {
  const { data } = usePage('contact');
  const { data: site } = useSite();
  const [interest, setInterest] = useState<string>();
  if (!data) return <div className="min-h-screen bg-ds-navy" />;
  const hero = getSection<ContactHeroContent>(data, 'hero');
  const details = getSection<ContactDetailsContent>(data, 'details');
  const form = getSection<ContactFormContent>(data, 'form');
  const topics = getSection<ContactTopicsContent>(data, 'topics');
  const mail = mailHref(site?.email);

  /** A topic card picks the matching "Area of interest" option, then brings the form into view. */
  const pick = (title: string) => {
    const option = form?.fields?.interest?.options.find((o) => o.toLowerCase() === title.toLowerCase());
    if (option) setInterest(option);
    const section = document.getElementById('contact');
    section?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    // Focus the field the visitor fills in next (the interest is already chosen), without a second scroll jump.
    document.getElementById(option ? 'cf-first-name' : 'cf-interest')?.focus({ preventScroll: true });
  };

  return (
    <>
      <Seo title={data.seo.title} description={data.seo.description} ogImage={data.seo.ogImage} />
      {hero && (
        <PageHero
          eyebrow={hero.eyebrow}
          title={hero.title}
          lead={hero.lead}
          primary={hero.primaryCta ?? { label: 'Send an inquiry', href: '#contact' }}
          secondary={site?.email && mail ? { label: site.email, href: mail } : undefined}
        />
      )}
      <ContactFormSection
        content={{
          title: details?.title ?? DEFAULT_TITLE,
          lead: details?.lead ?? DEFAULT_LEAD,
          details: [{ field: 'email', label: details?.emailLabel ?? 'Email' }],
          form,
        }}
        interest={interest}
        onInterestChange={setInterest}
      />
      <ContactTopics content={topics} onPick={pick} />
    </>
  );
}
