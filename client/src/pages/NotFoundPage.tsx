import { PageHero } from '@/components/layout/PageHero';
import { PageClosing } from '@/components/ds/PageClosing';
import { Seo } from '@/components/ui/Seo';

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found | MAOUAJ Technology" noindex />
      <PageHero
        eyebrow="404"
        title={[{ text: 'This page ' }, { text: 'could not be found', accent: true }, { text: '.' }]}
        lead="Use the navigation above to find what you were looking for, or start again from the home page."
        primary={{ label: 'Back to home', href: '/' }}
        secondary={{ label: 'Explore products', href: '/our-products' }}
      />
      <PageClosing />
    </>
  );
}
