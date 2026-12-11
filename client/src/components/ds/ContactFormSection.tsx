import { useSite } from '@/lib/api';
import { mailHref, officesOf, telHref } from '@/lib/contact';
import type { Office, Segment } from '@/lib/types';
import { ContactForm, type ContactFormContent } from '@/components/sections/Contact/ContactForm';
import { Icon } from './Icon';
import { Accent } from './Text';

export interface ContactSectionContent {
  title?: Segment[] | string;
  lead?: string;
  /** Labels (Home `contact.details`): the Email row uses the label of the entry whose field is "email". */
  details?: { field: string; label: string }[];
  form?: ContactFormContent;
}

const DEFAULT_TITLE: Segment[] = [{ text: 'Talk to the ' }, { text: 'MAOUAJ team', accent: true }];
const DEFAULT_LEAD = 'Contact MAOUAJ Technology to discuss a product, a business inquiry or a potential partnership.';

/**
 * "Buffalo · USA" / "Mixco · Guatemala" from an office address: the country is the last part; the city is the part
 * before it, or before a "NY 14212"-style state + ZIP, without a leading "Zona 8 De".
 */
export function officePlace(address: string): string {
  const parts = address
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length < 2) return '';
  const country = parts[parts.length - 1];
  let city = parts[parts.length - 2];
  if (/^[A-Z]{2}\s+\d{4,}/.test(city) && parts.length >= 3) city = parts[parts.length - 3];
  city = city.replace(/^zona\s+\d+\s+de\s+/i, '');
  return `${city} · ${country}`;
}

function OfficeCard({ office }: { office: Office }) {
  const tel = telHref(office.phone);
  const place = officePlace(office.address);
  return (
    <div className="flex gap-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-ds-sm border border-ds-line bg-ds-canvas text-ds-navy">
        <Icon name="pin" size={16} strokeWidth={1.33} />
      </span>
      <div className="flex min-w-0 flex-col items-start gap-1">
        {place && <p className="text-xs font-semibold text-ds-label">{place}</p>}
        <p className="text-[15px] font-semibold leading-[1.4] text-ds-navy">{office.name}</p>
        <p className="text-sm leading-[1.5] text-ds-slate">{office.address}</p>
        {office.phone &&
          (tel ? (
            <a
              href={tel}
              className="mt-2 inline-flex min-h-8 items-center gap-2 rounded-full bg-ds-tintBlue px-3 text-[13px] font-semibold text-ds-blueText transition-colors hover:bg-ds-blue hover:text-white"
            >
              {office.phone}
              <Icon name="phone" size={14} strokeWidth={1.2} />
            </a>
          ) : (
            <span className="mt-2 text-[13px] font-semibold text-ds-blueText">{office.phone}</span>
          ))}
      </div>
    </div>
  );
}

/**
 * "Section / Contact form" (sections.md): heading + lead, the email row and the office cards on the left, the inquiry
 * form on the right. Used before the footer on every page (content: Home `contact` section; Contact page: its own
 * `details` + `form`).
 */
export function ContactFormSection({
  content,
  id = 'contact',
  interest,
  onInterestChange,
}: {
  content?: ContactSectionContent;
  id?: string;
  interest?: string;
  onInterestChange?: (v: string) => void;
}) {
  const { data: site } = useSite();
  const mail = mailHref(site?.email);
  const emailLabel = content?.details?.find((d) => d.field === 'email')?.label ?? 'Email';
  const offices = officesOf(site);
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="bg-white py-16 md:py-20 xl:py-20">
      <div className="ds-container grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-10 lg:gap-12">
          <div className="flex flex-col gap-5">
            <h2
              id={`${id}-heading`}
              className="max-w-[628px] font-semibold text-ds-navy"
              style={{ fontSize: 'clamp(34px, 4.25vw, 61px)', lineHeight: 1.03, letterSpacing: '-0.04em' }}
            >
              <Accent parts={content?.title ?? DEFAULT_TITLE} />
            </h2>
            <p className="max-w-[384px] text-base leading-[1.6] text-ds-slate">{content?.lead ?? DEFAULT_LEAD}</p>
          </div>
          <div className="border-y border-ds-soft">
            {site?.email && (
              <a
                href={mail}
                className="group flex items-center gap-4 border-b border-ds-soft py-[21px] transition-colors hover:bg-ds-canvas/60"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-ds-sm border border-ds-line bg-ds-canvas text-ds-navy">
                  <Icon name="mail" size={16} strokeWidth={1.33} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-xs font-semibold text-ds-label">{emailLabel}</span>
                  <span className="text-base font-semibold text-ds-navy [overflow-wrap:anywhere]">{site.email}</span>
                </span>
                <Icon
                  name="arrow-up-right"
                  size={16}
                  className="text-ds-placeholder transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ds-blueText"
                />
              </a>
            )}
            {offices.length > 0 && (
              <div className="grid gap-8 py-5 sm:grid-cols-2">
                {offices.map((o) => (
                  <OfficeCard key={o.name + o.phone} office={o} />
                ))}
              </div>
            )}
          </div>
        </div>
        <ContactForm content={content?.form} interest={interest} onInterestChange={onInterestChange} />
      </div>
    </section>
  );
}
