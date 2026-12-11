import { getSection, usePage } from '@/lib/api';
import { ContactFormSection, type ContactSectionContent } from './ContactFormSection';
import { LetsTalk, type CtaContent } from './LetsTalk';

/**
 * The two shared sections every page ends with (sections.md): "Let's talk" and "Contact form". The Let's talk text is
 * the page's own `cta` section, or the homepage's when the page has none; the contact block uses the homepage's
 * `contact` section (form labels, interest options, consent).
 */
export function PageClosing({ cta, showTalk = true, showContact = true }: { cta?: CtaContent; showTalk?: boolean; showContact?: boolean }) {
  const { data: home } = usePage('home');
  const talk = cta ?? getSection<CtaContent>(home, 'cta');
  const contact = getSection<ContactSectionContent>(home, 'contact');
  return (
    <>
      {showTalk && talk && <LetsTalk content={talk} />}
      {showContact && <ContactFormSection content={contact} />}
    </>
  );
}
