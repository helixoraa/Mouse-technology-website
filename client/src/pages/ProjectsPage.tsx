import { useLocation, useNavigate } from 'react-router-dom';
import { Seo } from '@/components/ui/Seo';
import { PageHero, type HeroAction } from '@/components/layout/PageHero';
import { PageClosing } from '@/components/ds/PageClosing';
import type { CtaContent } from '@/components/ds/LetsTalk';
import { SegmentedToggle, type ToggleItem } from '@/components/ds/SegmentedToggle';
import { plain } from '@/components/ds/Text';
import { ProjectCard } from '@/components/sections/Projects/ProjectCard';
import { getSection, usePage, useServices } from '@/lib/api';
import type { Segment, Service } from '@/lib/types';

interface ProjectsHeroContent {
  eyebrow: string;
  title: Segment[];
  lead: string;
  primaryCta?: HeroAction;
  secondaryCta?: HeroAction;
}
/** The main / planned / existing sections: only the header title is still used (as each panel's heading). */
interface ProjectGroupContent {
  header?: { title?: Segment[]; subtitle?: string; description?: string };
}

const TABS = [
  { id: 'in-development', key: 'main', category: 'product', label: 'In development', dot: 'blue', fallback: 'Main development projects' },
  { id: 'planned', key: 'planned', category: 'planned', label: 'Planned', dot: 'violet', fallback: 'Planned initiatives' },
  { id: 'existing', key: 'existing', category: 'business', label: 'Existing businesses', dot: 'mint', fallback: 'Existing businesses' },
] as const;
type TabId = (typeof TABS)[number]['id'];

export default function ProjectsPage() {
  const { data } = usePage('projects');
  const { data: services = [] } = useServices();
  const { hash } = useLocation();
  const navigate = useNavigate();
  if (!data) return <div className="min-h-screen bg-ds-navy" />;
  const hero = getSection<ProjectsHeroContent>(data, 'hero');
  const cta = getSection<CtaContent>(data, 'cta');
  const tab: TabId = TABS.find((t) => `#${t.id}` === hash)?.id ?? 'in-development';
  const by = (c: Service['category']) => services.filter((s) => s.category === c);
  const items: ToggleItem[] = TABS.map((t) => ({
    id: t.id,
    label: t.label,
    dot: t.dot,
    badge: String(by(t.category).length),
    controls: `panel-${t.id}`,
  }));
  const setTab = (id: string) => navigate({ hash: id }, { replace: true, preventScrollReset: true });
  return (
    <>
      <Seo {...data.seo} />
      {hero && (
        <PageHero
          eyebrow={hero.eyebrow}
          title={hero.title}
          lead={hero.lead}
          primary={hero.primaryCta ?? { label: 'See our projects', href: '#projects' }}
          secondary={hero.secondaryCta ?? { label: 'Explore products', href: '/our-products' }}
        />
      )}
      <section id="projects" aria-label="Our projects" className="scroll-mt-20 bg-ds-canvas pb-20 pt-12 md:pb-24 md:pt-16">
        <div className="ds-container flex flex-col items-center gap-10 md:gap-14">
          <SegmentedToggle items={items} value={tab} onChange={setTab} label="Choose a project category" />
          {TABS.map((t) => {
            const group = getSection<ProjectGroupContent>(data, t.key);
            const list = by(t.category);
            return (
              <div
                key={t.id}
                id={`panel-${t.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${t.id}`}
                hidden={t.id !== tab}
                className="w-full max-w-ds-narrow"
              >
                <h2 className="sr-only">{plain(group?.header?.title) || t.fallback}</h2>
                {list.length > 0 ? (
                  <ul className="grid gap-6 md:grid-cols-2 md:gap-8">
                    {list.map((s, i) => (
                      <ProjectCard key={s.id} s={s} priority={i < 2 && t.id === tab} />
                    ))}
                  </ul>
                ) : (
                  <p className="text-center text-ds-body">No projects in this category yet.</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
      <PageClosing cta={cta} />
    </>
  );
}
