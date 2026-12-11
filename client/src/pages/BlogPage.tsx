import { getSection, usePage, usePosts } from '@/lib/api';
import type { Segment } from '@/lib/types';
import { Seo } from '@/components/ui/Seo';
import { PageHero, type HeroAction } from '@/components/layout/PageHero';
import { PageClosing } from '@/components/ds/PageClosing';
import type { CtaContent } from '@/components/ds/LetsTalk';
import { BlogArticles, type BlogArticlesContent } from '@/components/sections/Blog/BlogArticles';

interface BlogHeroContent {
  eyebrow: string;
  title: Segment[];
  lead: string;
  primaryCta?: HeroAction;
}

export default function BlogPage() {
  const { data } = usePage('blog');
  // Wait for the page and its posts (a separate query) so neither the footer nor the article grid moves once they arrive.
  const { isPending: postsPending } = usePosts();
  if (!data || postsPending) return <div className="min-h-screen bg-ds-navy" />;
  const hero = getSection<BlogHeroContent>(data, 'hero');
  const cta = getSection<CtaContent>(data, 'cta');
  return (
    <>
      <Seo title={data.seo.title} description={data.seo.description} ogImage={data.seo.ogImage} />
      {hero && (
        <PageHero
          eyebrow={hero.eyebrow}
          title={hero.title}
          lead={hero.lead}
          primary={hero.primaryCta ?? { label: 'Read the latest', href: '#articles' }}
        />
      )}
      <BlogArticles content={getSection<BlogArticlesContent>(data, 'articles')} />
      <PageClosing cta={cta} />
    </>
  );
}
