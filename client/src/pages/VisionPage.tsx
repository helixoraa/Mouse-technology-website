import { PageHero, type HeroAction } from '@/components/layout/PageHero';
import { PageClosing } from '@/components/ds/PageClosing';
import type { CtaContent } from '@/components/ds/LetsTalk';
import { Seo } from '@/components/ui/Seo';
import { Pillars, type PillarsContent } from '@/components/sections/Vision/Pillars';
import { Roadmap, type RoadmapContent } from '@/components/sections/Vision/Roadmap';
import { VisionMission, type VisionMissionContent } from '@/components/sections/Vision/VisionMission';
import { getSection, usePage } from '@/lib/api';
import type { Segment } from '@/lib/types';

interface HeroContent {
  eyebrow: string;
  title: Segment[];
  lead: string;
  primaryCta?: HeroAction;
  secondaryCta?: HeroAction;
}

/** our-focus.md: hero, vision & mission bento, the focus honeycomb, the roadmap, then Let's talk and the contact form. */
export default function VisionPage() {
  const { data } = usePage('vision');
  if (!data) return <div className="min-h-screen bg-ds-navy" />;
  const hero = getSection<HeroContent>(data, 'hero');
  const vm = getSection<VisionMissionContent>(data, 'vision-mission');
  const pillars = getSection<PillarsContent>(data, 'pillars');
  const roadmap = getSection<RoadmapContent>(data, 'roadmap');
  const cta = getSection<CtaContent>(data, 'cta');
  return (
    <>
      <Seo {...data.seo} />
      {hero && (
        <PageHero
          eyebrow={hero.eyebrow}
          title={hero.title}
          lead={hero.lead}
          primary={hero.primaryCta ?? { label: 'Read our vision', href: '#vision' }}
          secondary={hero.secondaryCta ?? { label: 'Explore products', href: '/our-products' }}
        />
      )}
      {vm && <VisionMission content={vm} />}
      {pillars && <Pillars content={pillars} />}
      {roadmap && <Roadmap content={roadmap} />}
      <PageClosing cta={cta} />
    </>
  );
}
