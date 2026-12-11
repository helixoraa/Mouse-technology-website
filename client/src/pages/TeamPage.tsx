import { PageClosing } from '@/components/ds/PageClosing';
import { Seo } from '@/components/ui/Seo';
import { Leadership, leaderSrcSet, type LeadershipContent } from '@/components/sections/Team/Leadership';
import { isPlaceholderMember, TeamGrid, type TeamGridContent } from '@/components/sections/Team/TeamGrid';
import { TeamHero, type Portrait } from '@/components/sections/Team/TeamHero';
import { getSection, mediaUrl, retinaSrcSet, usePage, useTeam } from '@/lib/api';
import type { Segment } from '@/lib/types';

interface HeroContent {
  eyebrow: string;
  title: Segment[];
  lead: string;
}

/** team.md: the "Meet the Team" hero, the leadership card and team cards, then Let's talk (the homepage's) and the form. */
export default function TeamPage() {
  const { data } = usePage('team');
  const { data: all = [] } = useTeam();
  if (!data) return <div className="min-h-screen bg-ds-navy" />;
  const hero = getSection<HeroContent>(data, 'hero');
  const leadership = getSection<LeadershipContent>(data, 'leadership');
  const team = getSection<TeamGridContent>(data, 'team-carousel');

  const members = all.filter((m) => !isPlaceholderMember(m) && m.photo);
  const portraits: Portrait[] = members.map((m) => ({
    src: mediaUrl(m.photo),
    srcSet: retinaSrcSet(mediaUrl(m.photo)),
    name: m.name,
    role: m.role,
  }));
  if (leadership?.image && leadership.name)
    portraits.splice(Math.min(1, portraits.length), 0, {
      src: mediaUrl(leadership.image),
      srcSet: leaderSrcSet(leadership),
      name: leadership.name,
      role: leadership.title ?? '',
    });

  return (
    <>
      <Seo {...data.seo} />
      {hero && <TeamHero title={hero.title} eyebrow={hero.eyebrow} portraits={portraits} />}
      {(leadership || team) && (
        <section className="ds-section bg-ds-canvas">
          <div className="ds-container">
            <div className="mx-auto flex max-w-[1180px] flex-col gap-16">
              {leadership && <Leadership content={leadership} intro={hero?.lead} />}
              {team && <TeamGrid content={team} members={all} />}
            </div>
          </div>
        </section>
      )}
      <PageClosing />
    </>
  );
}
