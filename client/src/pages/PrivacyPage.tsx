import { getSection, usePage } from '@/lib/api';
import type { Segment } from '@/lib/types';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/layout/PageHero';
import { PageClosing } from '@/components/ds/PageClosing';
import { PolicyContent, type PolicyContentData } from '@/components/sections/Privacy/PolicyContent';

interface LegalHeroContent {
  eyebrow: string;
  title: Segment[];
  lead: string;
}

export default function PrivacyPage() {
  const { data } = usePage('privacy');
  // Same reserved space as the other pages while loading, so the footer does not jump when the policy arrives.
  if (!data) return <div className="min-h-screen bg-ds-navy" />;
  const hero = getSection<LegalHeroContent>(data, 'hero');
  return (
    <>
      <Seo title={data.seo.title} description={data.seo.description} ogImage={data.seo.ogImage} />
      {hero && <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} />}
      <PolicyContent content={getSection<PolicyContentData>(data, 'policy')} />
      <PageClosing />
    </>
  );
}
