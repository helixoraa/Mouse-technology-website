import { useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from 'react';
import {
  EMAIL_MAX,
  HONEYPOT_FIELD,
  LEAD_FIELDS,
  NAME_MAX,
  ORGANISATION_MAX,
  TOO_FAST_MESSAGE,
  leadSchema,
  submittedTooFast,
  type LeadField,
} from '@shared/validation';
import { api, ApiError, useSite } from '@/lib/api';
import { mailHref, officesOf, telHref } from '@/lib/contact';
import { STATIC_CONTENT } from '@/lib/static-content';
import { cn } from '@/lib/cn';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';

interface FieldContent {
  label: string;
  placeholder: string;
}
export interface ContactFormContent {
  title?: string;
  fields?: {
    /** First/last name labels default to "First name"/"Last name" when the CMS has none. */
    firstName?: FieldContent;
    lastName?: FieldContent;
    email?: FieldContent;
    phone?: FieldContent;
    organisation?: FieldContent;
    interest?: FieldContent & { options: string[] };
    message?: FieldContent;
  };
  consent?: string;
  submit?: string;
  successTitle?: string;
  successText?: string;
}

type Errors = Partial<Record<LeadField, string>>;

/** Element id per field, so a failed submit can move focus to the first field (in visual order) that needs fixing. */
const FIELD_IDS: Record<LeadField, string> = {
  firstName: 'cf-first-name',
  lastName: 'cf-last-name',
  email: 'cf-email',
  phone: 'cf-phone',
  organisation: 'cf-org',
  interest: 'cf-interest',
  message: 'cf-message',
  consent: 'cf-consent',
};

/** Field errors from a 400 response ({ details: { fieldErrors } }), first message per field. */
function serverFieldErrors(err: unknown): Errors {
  const fe =
    err instanceof ApiError ? (err.details as { fieldErrors?: Record<string, string[] | undefined> } | undefined)?.fieldErrors : undefined;
  const out: Errors = {};
  for (const key of LEAD_FIELDS) if (fe?.[key]?.[0]) out[key] = fe[key]![0];
  return out;
}

interface Props {
  content?: ContactFormContent;
  className?: string;
  /** Show the consent checkbox when the CMS has consent text. Without it, submitting implies consent to be contacted. */
  showConsent?: boolean;
  /** Controlled "Area of interest" (the Contact page's topic cards preselect it). */
  interest?: string;
  onInterestChange?: (value: string) => void;
}

/** The form's card (sections.md "Section / Contact form"): #F2F3F6, radius 24, 28px padding. */
const cardClass = (className?: string) => cn('rounded-ds-xl bg-ds-tintGrey p-5 sm:p-7', className);

/** The MAOUAJ email when the snapshot has none. */
const FALLBACK_EMAIL = 'info@maouaj.com';

/**
 * Static version (VITE_STATIC_CONTENT=true): there is no API to send the form to, so the card shows how to reach us
 * instead: the MAOUAJ email and each office's phone number, as mailto: / tel: links.
 */
function StaticContactBox({ content, className }: Props) {
  const { data: site } = useSite();
  const email = site?.email?.trim() || FALLBACK_EMAIL;
  const link = 'font-semibold text-ds-blueText underline-offset-4 hover:underline';
  return (
    <div className={cn(cardClass(className), 'flex flex-col gap-5')}>
      <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ds-navy">{content?.title || 'Contact us'}</h3>
      <p className="text-[15px] leading-[1.6] text-ds-slate">
        Our online form is temporarily unavailable. Please email or call us and we will get back to you.
      </p>
      <dl className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <dt className="t-eyebrow text-ds-label">Email</dt>
          <dd>
            <a href={mailHref(email)} className={cn(link, 'text-[17px]')}>
              {email}
            </a>
          </dd>
        </div>
        {officesOf(site).map((o) => (
          <div key={o.name} className="flex flex-col gap-1">
            <dt className="t-eyebrow text-ds-label">{o.name}</dt>
            <dd>
              {telHref(o.phone) ? (
                <a href={telHref(o.phone)} className={cn(link, 'text-[17px]')}>
                  {o.phone}
                </a>
              ) : (
                <span className="text-ds-navy">{o.phone}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Inquiry form, or in the static version the email/phone box (StaticContactBox). */
export function ContactForm(props: Props) {
  return STATIC_CONTENT ? <StaticContactBox {...props} /> : <LiveContactForm {...props} />;
}

/**
 * Inquiry form: validated with the same zod schema as the API (@shared/validation), POSTs to /api/leads, shows loading /
 * error / success states. Reusable (Home + Contact). Bot protection: a hidden honeypot input and the time since the form appeared.
 */
function LiveContactForm({ content, className, showConsent = true, interest, onInterestChange }: Props) {
  const f = content?.fields ?? {};
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const [consent, setConsent] = useState(false);
  const [loadedAt] = useState(() => Date.now());
  const interestOptions = f.interest?.options ?? [];
  // Consent is asked only when the CMS provides the consent sentence (Home form); the Contact form never had it.
  const askConsent = showConsent && !!content?.consent;

  // Inputs (sections.md): white, radius 12, 49px high, 15px text, #98A1B3 placeholder.
  const input =
    'w-full rounded-ds-sm border border-transparent bg-white px-4 text-[15px] text-ds-navy placeholder:text-ds-placeholder transition-colors hover:border-ds-line focus-visible:border-ds-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-blue/25 aria-[invalid=true]:border-danger';
  const labelCls = 'text-sm font-semibold text-ds-navy';
  const card = cardClass(className);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const value = (k: string) => String(fd.get(k) ?? '');
    const showErrors = (next: Errors) => {
      setErrors(next);
      const first = LEAD_FIELDS.find((key) => next[key]);
      if (first) form.querySelector<HTMLElement>(`#${FIELD_IDS[first]}`)?.focus();
    };
    const parsed = leadSchema(interestOptions).safeParse({
      firstName: value('firstName'),
      lastName: value('lastName'),
      email: value('email'),
      phone: value('phone'),
      organisation: value('organisation'),
      interest: value('interest'),
      message: value('message'),
      consent: askConsent ? consent : true,
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) next[issue.path[0] as LeadField] ??= issue.message;
      return showErrors(next);
    }
    setErrors({});
    const elapsedMs = Date.now() - loadedAt;
    if (submittedTooFast(elapsedMs)) {
      setServerError(TOO_FAST_MESSAGE);
      setStatus('error');
      return;
    }
    setStatus('loading');
    try {
      const body = { ...parsed.data, elapsedMs, [HONEYPOT_FIELD]: value(HONEYPOT_FIELD) };
      await api('/leads', { method: 'POST', body: JSON.stringify(body) });
      setStatus('success');
    } catch (err) {
      const fieldErrors = serverFieldErrors(err);
      if (Object.keys(fieldErrors).length) {
        setStatus('idle');
        return showErrors(fieldErrors);
      }
      setServerError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className={cn(card, 'flex min-h-[320px] flex-col justify-center gap-3')}>
        <span className="flex size-12 items-center justify-center rounded-full bg-ds-mint/20 text-ds-green">
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
        </span>
        <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ds-navy">{content?.successTitle ?? 'Thank you'}</h3>
        <p className="text-[15px] leading-[1.6] text-ds-slate">
          {content?.successText ?? 'Your inquiry has been sent. We will be in touch soon.'}
        </p>
      </div>
    );
  }

  const field = (id: string, label: string, error: string | undefined, control: ReactNode) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      {control}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
  const aria = (id: string, err?: string) => ({ 'aria-invalid': !!err, 'aria-describedby': err ? `${id}-error` : undefined });
  const textField = (key: LeadField, label: string, placeholder: string | undefined, attrs: InputHTMLAttributes<HTMLInputElement>) =>
    field(
      FIELD_IDS[key],
      label,
      errors[key],
      <input
        id={FIELD_IDS[key]}
        name={key}
        className={cn(input, 'h-[49px]')}
        placeholder={placeholder}
        {...attrs}
        {...aria(FIELD_IDS[key], errors[key])}
      />,
    );

  return (
    <form noValidate onSubmit={onSubmit} className={cn(card, 'flex flex-col gap-5')} aria-label={content?.title || 'Inquiry form'}>
      <div className="grid gap-5 sm:grid-cols-2">
        {textField('firstName', f.firstName?.label ?? 'First name', f.firstName?.placeholder ?? 'Enter your first name', {
          autoComplete: 'given-name',
          maxLength: NAME_MAX,
        })}
        {textField('lastName', f.lastName?.label ?? 'Last name', f.lastName?.placeholder ?? 'Enter your last name', {
          autoComplete: 'family-name',
          maxLength: NAME_MAX,
        })}
        {textField('email', f.email?.label ?? 'Email Address', f.email?.placeholder, {
          type: 'email',
          autoComplete: 'email',
          maxLength: EMAIL_MAX,
        })}
        {textField('phone', f.phone?.label ?? 'Phone Number', f.phone?.placeholder, {
          type: 'tel',
          autoComplete: 'tel',
          inputMode: 'tel',
        })}
        {textField('organisation', f.organisation?.label ?? 'Organization (optional)', f.organisation?.placeholder, {
          autoComplete: 'organization',
          maxLength: ORGANISATION_MAX,
        })}
        {field(
          FIELD_IDS.interest,
          f.interest?.label ?? 'Area of interest',
          errors.interest,
          <Select
            id={FIELD_IDS.interest}
            name="interest"
            options={interestOptions}
            placeholder={f.interest?.placeholder ?? 'Select an area'}
            triggerClassName={cn(input, 'h-[49px] text-left')}
            placeholderClassName="text-ds-label"
            listClassName="border-ds-line bg-white text-ds-navy shadow-ds-lg"
            value={interest}
            onValueChange={onInterestChange}
            {...aria(FIELD_IDS.interest, errors.interest)}
          />,
        )}
      </div>
      {/* Honeypot: hidden from people and assistive tech; a value here means a bot filled the form. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="cf-website">Leave this field empty</label>
        <input id="cf-website" name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      {field(
        'cf-message',
        f.message?.label ?? 'Message',
        errors.message,
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          className={cn(input, 'h-[116px] resize-none py-3')}
          placeholder={f.message?.placeholder ?? 'Write your message here'}
          {...aria('cf-message', errors.message)}
        />,
      )}
      {askConsent && (
        <div className="flex flex-col gap-2">
          <Checkbox
            id="cf-consent"
            checked={consent}
            onChange={setConsent}
            invalid={!!errors.consent}
            className="items-start text-[13.5px] leading-5 text-ds-slate"
            boxClassName="border-ds-placeholder"
          >
            {content?.consent}
          </Checkbox>
          {errors.consent && (
            <p role="alert" className="text-xs font-medium text-danger">
              {errors.consent}
            </p>
          )}
        </div>
      )}
      {status === 'error' && (
        <p role="alert" className="text-sm font-medium text-danger">
          {serverError}
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex min-h-[46px] items-center gap-2 self-start rounded-ds-sm bg-ds-navy px-5 text-[15px] font-semibold text-white transition-[background-color,box-shadow] hover:bg-ds-navy2 hover:shadow-ds-md disabled:opacity-60"
      >
        {status === 'loading' ? 'Sending…' : (content?.submit ?? 'Send Message')}
        {status !== 'loading' && (
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        )}
      </button>
    </form>
  );
}

export default ContactForm;
