import type { PageSeed } from './types.js';

/** Team (design team.md). Team members themselves live in the TeamMember collection (collections.ts). */
const team: PageSeed = {
  page: 'team',
  seo: {
    title: 'Our Team | MAOUAJ Technology',
    description: 'Meet the leadership and team shaping MAOUAJ Technology’s products and business portfolio.',
  },
  sections: [
    {
      key: 'hero',
      order: 1,
      content: {
        eyebrow: 'The people behind MAOUAJ Technology',
        title: [{ text: 'Meet the Team', accent: true }],
        lead: 'The leadership and team shaping our products and business portfolio.',
      },
    },
    {
      key: 'leadership',
      order: 2,
      content: {
        header: {
          title: [{ text: 'Our leadership' }],
          subtitle: 'The people leading MAOUAJ Technology',
          description: 'The leadership and team shaping our products and business portfolio.',
        },
        image: '/uploads/seed/founder-full.webp',
        image2x: '/uploads/seed/founder-full@2x.webp',
        imageWidth: 552,
        imageHeight: 690,
        imageAlt: 'Portrait of Saleh Ahmed, Founder and CEO',
        badge: 'Founder',
        name: 'Saleh Ahmed',
        title: 'Founder and CEO',
        paragraphs: [
          'Our work focuses on activities that people and businesses rely on every day: traveling, paying for services, transferring money and buying or selling goods.',
          'Our two main development projects are a cashless bus fare platform and a payment and money-transfer platform. We are also planning initiatives in ride-hailing and e-commerce. Our wider business interests include textiles and Hossain and Moallema, a wholesale spice and agricultural export business.',
        ],
      },
    },
    {
      key: 'team-carousel',
      order: 3,
      content: {
        header: {
          title: [{ text: 'Meet our team' }],
          subtitle: 'The people behind our products',
        },
        tags: {
          'Uzair Bin Abdul Hameed': ['Engineering', 'AI', 'Security'],
          Ahmed: ['Product', 'Operations', 'Business'],
        },
      },
    },
  ],
};

export default team;
