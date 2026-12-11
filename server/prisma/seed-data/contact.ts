import type { PageSeed } from './types.js';

/** Contact outline (Figma 1:9311): hero, contact form section, "What to contact us about". */
const contact: PageSeed = {
  page: 'contact',
  seo: {
    title: 'Contact Us | MAOUAJ Technology',
    description: 'Contact MAOUAJ Technology to discuss a product, a business inquiry or a potential partnership.',
  },
  sections: [
    {
      key: 'hero',
      order: 1,
      content: {
        eyebrow: 'Contact us',
        title: [{ text: 'Let’s talk about our products and ' }, { text: 'what comes next.', accent: true }],
        lead: 'Contact MAOUAJ Technology to discuss a product, a business inquiry or a potential partnership.',
        primaryCta: { label: 'Send an inquiry', href: '#contact' },
      },
    },
    {
      key: 'topics',
      order: 2,
      content: {
        title: 'What to contact us about',
        items: [
          {
            number: '01',
            title: 'Product questions',
            text: 'Ask about the cashless bus fare platform or the payment and money-transfer platform.',
          },
          {
            number: '02',
            title: 'Business inquiries',
            text: 'Talk to us about our projects, planned initiatives and wider business interests.',
          },
          { number: '03', title: 'Partnerships', text: 'Tell us how you would like to work with MAOUAJ Technology.' },
        ],
      },
    },
    {
      key: 'details',
      order: 3,
      content: {
        // Heading, lead and email label of the "Contact form" section (offices come from Site settings).
        title: [{ text: 'Talk to the ' }, { text: 'MAOUAJ team', accent: true }],
        lead: 'Contact MAOUAJ Technology to discuss a product, a business inquiry or a potential partnership.',
        emailLabel: 'Email',
      },
    },
    {
      key: 'form',
      order: 4,
      content: {
        title: 'Send us an inquiry',
        fields: {
          // Labels from the design's "Section / Contact form" (the same as the homepage form).
          firstName: { label: 'First name', placeholder: 'Enter your first name' },
          lastName: { label: 'Last name', placeholder: 'Enter your last name' },
          email: { label: 'Email Address', placeholder: 'Enter your email address' },
          phone: { label: 'Phone Number', placeholder: 'Enter your phone number' },
          organisation: { label: 'Organization (optional)', placeholder: 'Company or organization' },
          interest: {
            label: 'Area of interest',
            placeholder: 'Select an area',
            options: ['Product questions', 'Business inquiries', 'Partnerships'],
          },
          message: { label: 'Message', placeholder: 'Write your message here' },
        },
        submit: 'Send Message',
        successTitle: 'Thank you',
        successText: 'Your inquiry has been sent. We will be in touch soon.',
      },
    },
  ],
};

export default contact;
