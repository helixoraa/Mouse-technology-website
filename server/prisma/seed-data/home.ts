import type { PageSeed } from './types.js';

/**
 * Homepage (redesign, ~/maouaj-redesign/screens/home.md). Every string below is the text from the design.
 * Section keys map to components in client/src/components/sections/Home.
 * FAQs, blog cards and site contact details come from their own collections / site settings.
 * Images are seeded from server/seed-media (served at /uploads/seed/<file>).
 */
const home: PageSeed = {
  page: 'home',
  seo: {
    title: 'MAOUAJ Technology | For the way people move, pay and trade',
    description: 'Digital platforms for cashless bus fares and clearer money transfers, with ride-hailing and e-commerce planned next.',
  },
  sections: [
    {
      key: 'hero',
      order: 1,
      content: {
        headline: [
          { text: 'Technology for the way people ' },
          { text: 'move', accent: true },
          { text: ', ' },
          { text: 'pay', accent: true },
          { text: ' and ' },
          { text: 'trade', accent: true },
        ],
        lead: 'Digital platforms for cashless bus fares and clearer money transfers, with ride-hailing and e-commerce planned next.',
        audienceTitle: 'Built for people on the move',
        audienceText: 'Riders, senders and businesses',
        primaryCta: { label: 'Explore our products', href: '/our-products' },
        secondaryCta: { label: 'Contact us', href: '/contact-us' },
      },
    },
    {
      key: 'products',
      order: 2,
      content: {
        chip: 'What we build',
        title: [{ text: 'Our ' }, { text: 'Products', accent: true }],
        intro:
          'Two products are currently in development. Details on markets, payment methods and availability will be announced when confirmed.',
        countLabel: 'products',
        items: [
          {
            key: 'bus',
            title: 'Cashless Bus Fare Platform',
            text: 'Passengers add balance, tap a supported transit card on the bus reader and see a clear result. Operators review fare transactions and daily collection records.',
            journey: ['Add balance', 'Tap on the bus', 'See the result', 'Review history'],
            features: [
              'Transit cards linked to balances and history',
              'Fare results shown clearly at the reader',
              'Route, vehicle and collection records for operators',
            ],
            status: 'In development',
            cta: { label: 'Learn more', href: '/our-products' },
          },
          {
            key: 'payment',
            title: 'Payment & Money Transfer Platform',
            text: 'A clear and convenient way to send money. Enter the recipient and amount, review transaction details and applicable charges, then confirm and follow the status of every transfer.',
            journey: ['Recipient', 'Amount', 'Review', 'Confirm', 'Track'],
            features: [
              'Transfer details reviewed before you confirm',
              'Status tracking and transaction history',
              'A reference to use when you need help',
            ],
            status: 'In development',
            cta: { label: 'Learn more', href: '/our-products' },
          },
        ],
      },
    },
    {
      key: 'busfare',
      order: 3,
      content: {
        chip: 'Product overview',
        title: [{ text: 'Cashless bus fare ' }, { text: 'platform', accent: true }],
        lead: 'Passengers tap a supported transit card; the system processes the fare and gives clear transaction information.',
        hint: 'Scroll to follow the route',
        mapAlt:
          'Route map of the cashless bus fare platform: passengers top up their transit card, tap it on the bus reader and see the fare accepted with the remaining balance, while bus operators manage routes, vehicles, fares and daily revenue.',
      },
    },
    {
      key: 'payment',
      order: 4,
      content: {
        chip: '4 easy steps',
        title: [{ text: 'Send money in just ' }, { text: 'four', accent: true }, { text: ' steps' }],
        lead: 'A payment product that makes transfer steps, transaction information and progress easy to follow.',
        steps: [
          { no: '01', label: 'Choose a recipient', text: 'Add the person you are sending money to and their details.' },
          { no: '02', label: 'Enter the amount', text: 'Type in how much you want to send.' },
          { no: '03', label: 'Review details and charges', text: 'See the applicable fees and the total to pay before you confirm.' },
          { no: '04', label: 'Confirm and follow its status', text: 'Confirm, then follow the transfer from processing to completed.' },
        ],
      },
    },
    {
      key: 'focus',
      order: 5,
      content: {
        chip: 'Our Focus',
        title: [{ text: 'Practical technology for everyday ' }, { text: 'movement, payments and trade.', accent: true }],
        description:
          'We focus on the activities people and businesses rely on every day: traveling, paying for services, transferring money and buying or selling goods.',
        pillars: [
          {
            icon: 'move',
            word: 'Move',
            title: 'Transportation',
            text: 'Cashless fare payments that connect passengers, balances and operators.',
          },
          { icon: 'pay', word: 'Pay', title: 'Payments', text: 'A clearer way to send money, review details and follow progress.' },
          { icon: 'trade', word: 'Trade', title: 'Commerce', text: 'Future e-commerce and an existing wholesale spice export business.' },
        ],
        cta: { label: 'Explore our products', href: '/our-products' },
      },
    },
    {
      key: 'projects',
      order: 6,
      content: {
        chip: 'What we build and run',
        title: [{ text: 'Our ' }, { text: 'Portfolio', accent: true }],
        lead: 'New platforms we are planning and businesses we already run.',
        linkLabel: 'Learn more',
      },
    },
    {
      key: 'faq',
      order: 7,
      content: {
        chip: 'Frequently asked questions',
        title: [{ text: 'Frequently asked ' }, { text: 'questions', accent: true }],
        lead: 'Short answers about availability while both products are in development.',
        contactLabel: 'Still have a question? Contact us',
        contactHref: '/contact-us',
      },
    },
    {
      key: 'blog',
      order: 8,
      content: {
        title: [{ text: 'Blog & ' }, { text: 'Updates.', accent: true }],
        lead: 'Product explanations, project progress and company news.',
        postSlugs: [
          'how-the-cashless-bus-fare-platform-will-work',
          'an-introduction-to-the-payment-platform',
          'an-introduction-to-the-payment-platform-2',
        ],
        linkLabel: 'View all updates',
        linkHref: '/blog',
        readLabel: 'Read article',
      },
    },
    {
      key: 'cta',
      order: 9,
      content: {
        eyebrow: 'Let’s talk',
        lines: ['Let’s talk about', 'what comes next.'],
        text: 'Contact MAOUAJ Technology to discuss a product, a business inquiry or a potential partnership.',
        primary: { label: 'Contact us', href: '/contact-us' },
        secondary: { label: 'Explore products', href: '/our-products' },
      },
    },
    {
      key: 'contact',
      order: 10,
      content: {
        title: [{ text: 'Talk to the ' }, { text: 'MAOUAJ team', accent: true }],
        lead: 'Contact MAOUAJ Technology to discuss a product, a business inquiry or a potential partnership.',
        details: [{ label: 'Email', field: 'email' }],
        form: {
          title: 'Send us an inquiry',
          fields: {
            firstName: { label: 'First name', placeholder: 'Enter your first name' },
            lastName: { label: 'Last name', placeholder: 'Enter your last name' },
            email: { label: 'Email Address', placeholder: 'Enter your email address' },
            phone: { label: 'Phone Number', placeholder: 'Enter your phone number' },
            organisation: { label: 'Organization (optional)', placeholder: 'Company or agency' },
            interest: {
              label: 'Area of interest',
              placeholder: 'Select an area',
              options: [
                'Cashless Bus Fare Platform',
                'Payment / Money Transfer Platform',
                'Ride-Hailing Platform',
                'E-commerce Platform',
                'Partnership',
                'Other',
              ],
            },
            message: { label: 'Message', placeholder: 'Write your message here' },
          },
          consent: 'I agree to the Privacy Policy and consent to MAOUAJ Technology contacting me.',
          submit: 'Send Message',
          successTitle: 'Thank you',
          successText: 'Your inquiry has been sent. We will be in touch soon.',
        },
      },
    },
  ],
};

export default home;
