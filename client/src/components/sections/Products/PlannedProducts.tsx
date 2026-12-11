import type { Segment } from '@/lib/types';
import { Accent, Chip, SplitHeader } from '@/components/ds/Text';

export interface PlannedProductsContent {
  title: Segment[];
  subtitle: string;
  description: string;
  items: { title: string; status: string; text: string }[];
}

/**
 * "More technology to come": not in the products frames, kept from the CMS as a compact row after the product tabs
 * so the planned products stay on the page. Same split header as the bento, two light cards.
 */
export function PlannedProducts({ content }: { content?: PlannedProductsContent }) {
  if (!content) return null;
  return (
    <section aria-labelledby="planned-heading" className="border-t border-ds-line bg-white py-16 lg:py-24">
      <div className="ds-container flex flex-col gap-8 lg:gap-10">
        <SplitHeader id="planned-heading" eyebrow={content.subtitle} title={<Accent parts={content.title} />} intro={content.description} />
        <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
          {content.items.map((it) => (
            <li
              key={it.title}
              className="flex flex-col gap-3 rounded-ds-lg border border-ds-line bg-ds-canvas p-6 transition-shadow duration-200 hover:shadow-ds-md md:p-8"
            >
              <Chip dot="violet">{it.status}</Chip>
              <h3 className="t-h3 text-ds-navy">{it.title}</h3>
              <p className="text-[15px] leading-[1.6] text-ds-body">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default PlannedProducts;
