import type { ComponentType } from 'react';
import { usePage } from '@/lib/api';
import { Seo } from '@/components/ui/Seo';
import { LetsTalk, type CtaContent } from '@/components/ds/LetsTalk';
import { ContactFormSection, type ContactSectionContent } from '@/components/ds/ContactFormSection';
import { HeroSection } from '@/components/sections/Home/HeroSection';
import { ProductsSection } from '@/components/sections/Home/ProductsSection';
import { BusFareSection } from '@/components/sections/Home/BusFareSection';
import { PaymentSection } from '@/components/sections/Home/PaymentSection';
import { FocusSection } from '@/components/sections/Home/FocusSection';
import { ProjectsSection } from '@/components/sections/Home/ProjectsSection';
import { FaqSection } from '@/components/sections/Home/FaqSection';
import { BlogSection } from '@/components/sections/Home/BlogSection';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SectionComponent = ComponentType<{ content: any }>;

/** Section key -> component. Order and visibility come from the API, so the admin portal can reorder / hide sections. */
const SECTIONS: Record<string, SectionComponent> = {
  hero: HeroSection,
  products: ProductsSection,
  busfare: BusFareSection,
  payment: PaymentSection,
  focus: FocusSection,
  projects: ProjectsSection,
  faq: FaqSection,
  blog: BlogSection,
  cta: ({ content }: { content: CtaContent }) => <LetsTalk content={content} />,
  contact: ({ content }: { content: ContactSectionContent }) => <ContactFormSection content={content} />,
};

export default function HomePage() {
  const { data, isLoading, isError } = usePage('home');

  if (isLoading) return <div className="min-h-screen bg-ds-navy" aria-busy="true" />;
  if (isError || !data)
    return (
      <div className="flex min-h-screen items-center justify-center bg-ds-navy px-6 text-center text-white" role="alert">
        We could not load this page. Please try again shortly.
      </div>
    );

  return (
    <>
      <Seo title={data.seo.title} description={data.seo.description} ogImage={data.seo.ogImage} />
      {data.sections.map((s) => {
        const Component = SECTIONS[s.key];
        return Component ? <Component key={s.id} content={s.content} /> : null;
      })}
    </>
  );
}
