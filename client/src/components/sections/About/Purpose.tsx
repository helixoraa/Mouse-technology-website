import { Eyebrow } from '@/components/ds/Text';

export interface PurposeContent {
  eyebrow: string;
  title: string;
  tags: string[];
}

/**
 * about.md "The purpose behind our products" (inside section#about-work): centred eyebrow and 43px heading, then the
 * 880×380 illustration of the four everyday activities (its alt text lists the tags). The who-we-are text follows.
 */
export function Purpose({ content, lead, body }: { content: PurposeContent; lead?: string; body?: string }) {
  const alt = content.tags.length ? `Illustration of everyday activities: ${content.tags.join(', ').toLowerCase()}.` : '';
  return (
    <div className="mx-auto flex w-full max-w-[880px] flex-col items-center gap-6 pt-8 text-center lg:pt-16">
      <Eyebrow>{content.eyebrow}</Eyebrow>
      <h2 className="t-h2-sm max-w-[640px] text-ds-navy">{content.title}</h2>
      <img src="/design/purpose.webp" alt={alt} width={880} height={380} loading="lazy" decoding="async" className="mt-4 h-auto w-full" />
      {(lead || body) && (
        <div className="flex max-w-[720px] flex-col gap-4 text-base leading-[1.65] text-ds-body">
          {lead && <p className="text-lg text-ds-navy">{lead}</p>}
          {body && <p>{body}</p>}
        </div>
      )}
    </div>
  );
}
