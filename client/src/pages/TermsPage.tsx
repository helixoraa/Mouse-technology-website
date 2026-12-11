import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/layout/PageHero';
import { PageClosing } from '@/components/ds/PageClosing';
import { PolicyArticles, type PolicyContent } from '@/components/sections/Terms/PolicyArticles';
import { getSection, usePage } from '@/lib/api';
import type { Segment } from '@/lib/types';

interface PolicyHeroContent {
  eyebrow: string;
  title: Segment[];
  lead: string;
}

export default function TermsPage() {
  const { data } = usePage('terms');
  if (!data) return <div className="min-h-screen bg-ds-navy" />;
  const hero = getSection<PolicyHeroContent>(data, 'hero');
  const policy = getSection<PolicyContent>(data, 'policy');
  return (
    <>
      <Seo {...data.seo} />
      {hero && <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} />}
      {policy && <PolicyArticles content={policy} />}
      <PageClosing />
    </>
  );
}
