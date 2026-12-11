import type { Segment, TeamMember } from '@/lib/types';
import { mediaUrl, retinaSrcSet } from '@/lib/api';
import { Eyebrow, plain } from '@/components/ds/Text';

export interface TeamGridContent {
  header: { title: Segment[] | string; subtitle: string; description?: string };
  /** Skill tags shown on a member's card, by member name (team.md "Engineering", "AI", "Security"). */
  tags?: Record<string, string[]>;
  /** Left over from the former carousel; still present in stored content, no longer rendered. */
  prevLabel?: string;
  nextLabel?: string;
}

const TAGS: Record<string, string[]> = {
  'Uzair Bin Abdul Hameed': ['Engineering', 'AI', 'Security'],
  Ahmed: ['Product', 'Operations', 'Business'],
};

/** Seed/design placeholder cards ("Full name", "Role / title") are not real people and are never shown. */
export const isPlaceholderMember = (m: Pick<TeamMember, 'name' | 'role'>) =>
  !m.name?.trim() || /^full\s+name$/i.test(m.name.trim()) || /^role\s*\/\s*title$/i.test(m.role?.trim() ?? '');

function MemberCard({ m, tags }: { m: TeamMember; tags: string[] }) {
  const src = mediaUrl(m.photo);
  return (
    <li className="flex flex-col gap-6 rounded-ds-xl bg-white p-6 shadow-ds-md sm:flex-row">
      <div className="relative aspect-[190/247] w-full max-w-[240px] shrink-0 overflow-hidden rounded-[18px] bg-ds-tintCool sm:w-[190px]">
        {m.photo && (
          <img
            src={src}
            srcSet={retinaSrcSet(src)}
            alt={`Portrait of ${m.name}${m.role?.trim() ? `, ${m.role.trim()}` : ''}`}
            width={190}
            height={247}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-2">
        <p className="t-eyebrow text-ds-blueText">{m.role}</p>
        <h3 className="text-[22px] font-semibold leading-[1.5] tracking-[-0.02em] text-ds-navy">{m.name}</h3>
        <p className="text-[15px] leading-[1.6] text-ds-body">{m.bio}</p>
        {tags.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label={`${m.name}'s areas`}>
            {tags.map((t) => (
              <li key={t} className="rounded-full border border-ds-line bg-ds-canvas px-3 py-1 text-xs font-semibold text-ds-steel">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

/** team.md "Meet our team": eyebrow + 35px heading, then the members as two-column cards (photo, role, name, bio, tags). */
export function TeamGrid({ content, members: all }: { content: TeamGridContent; members: TeamMember[] }) {
  const members = all.filter((m) => !isPlaceholderMember(m));
  const tags = { ...TAGS, ...content.tags };
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <Eyebrow>{plain(content.header.title)}</Eyebrow>
        <h2 className="text-[clamp(28px,2.6vw,35px)] font-semibold leading-[1.5] tracking-[-0.03em] text-ds-navy">
          {content.header.subtitle}
        </h2>
      </div>
      {members.length > 0 && (
        <ul aria-label="Team members" className="grid gap-6 md:grid-cols-2">
          {members.map((m) => (
            <MemberCard key={m.id} m={m} tags={tags[m.name] ?? []} />
          ))}
        </ul>
      )}
    </div>
  );
}
