import type { PageSeed } from './types.js';

/** Our Products (design pack screens/products-bus-fare.md, products-money-transfer.md). */
const products: PageSeed = {
  page: 'products',
  seo: {
    title: 'Our Products | MAOUAJ Technology',
    description:
      'Two products in development for everyday transport and payments: the Cashless Bus Fare Platform and the Payment / Money Transfer Platform.',
  },
  sections: [
    {
      key: 'hero',
      order: 1,
      content: {
        eyebrow: 'Our products',
        title: [{ text: 'What our ' }, { text: 'products', accent: true }, { text: ' do.' }],
        lead: 'Two products in development for everyday transport and payments, with more technology products planned.',
        primaryCta: { label: 'See what we’re building', href: '#products' },
        secondaryCta: { label: 'Partner with us', href: '/contact-us' },
      },
    },
    {
      key: 'busFare',
      order: 2,
      content: {
        tabLabel: 'Bus fare platform',
        video: 'pay-card-on-bus',
        status: 'In development',
        title: [{ text: 'Cashless ' }, { text: 'Bus Fare', accent: true }, { text: ' Platform' }],
        subtitle: 'A simpler way to pay for the bus.',
        description:
          'Passengers pay their bus fare with a supported transit card. The system connects the card with a balance record, processes the fare when the passenger taps, and provides transaction information for passengers and bus operators.',
        listTitle: 'What we are going to develop',
        listHeading: ['One fare system, built for', 'riders and bus operators'],
        listIntro: 'Five parts that work together, from the card in a rider’s pocket to the reports an operator closes each day.',
        items: [
          {
            audience: 'Passengers',
            title: 'Passenger cards and balances',
            text: 'Register or link a supported transit card and keep its balance and transaction records.',
          },
          {
            audience: 'Operators',
            title: 'Fare payments',
            text: 'Process the agreed fare when a card is presented to a supported reader, with a clear payment outcome.',
          },
          { audience: 'Passengers', title: 'Balance top-ups', text: 'Add balance through the supported top-up process.' },
          { audience: 'Passengers', title: 'Passenger information', text: 'Secure access to your own balance and transaction history.' },
          {
            audience: 'Operators',
            title: 'Operator tools',
            text: 'Manage route and vehicle information, review fare transactions and check daily revenue and reconciliation records.',
          },
        ],
        journeyTitle: 'Passenger journey',
        journeyHeading: 'From top-up to history in four steps',
        steps: ['Add balance', 'Tap on the bus', 'Receive the result', 'Review history'],
        stepTexts: [
          'Top up your transit card through the supported top-up process.',
          'Present your supported transit card to the reader when you board.',
          'The fare is processed and a clear payment outcome is shown at once.',
          'Check your balance and every fare and top-up in your own history.',
        ],
      },
    },
    {
      key: 'payment',
      order: 3,
      content: {
        tabLabel: 'Money transfer',
        video: 'pay-phone-cashless',
        status: 'In development',
        title: [{ text: 'Payment / ' }, { text: 'Money Transfer', accent: true }, { text: ' Platform' }],
        subtitle: 'A clear and convenient way to send money.',
        description:
          'A digital payment and money-transfer product that helps users send money through a straightforward process, with the transfer steps, transaction information and progress easy to understand.',
        listTitle: 'Planned capabilities',
        listHeading: ['Sending money, with every', 'step easy to follow'],
        listIntro: 'Five capabilities that take a transfer from sign-up to a confirmed payment you can track.',
        items: [
          { audience: 'Account', title: 'User accounts', text: 'Sign up and manage your details.' },
          { audience: 'Before sending', title: 'Recipient details', text: 'Add who the money is going to.' },
          { audience: 'Sending', title: 'Transfer amount entry', text: 'Enter how much you want to send.' },
          {
            audience: 'Before confirming',
            title: 'Review of details and charges',
            text: 'See the transaction details and applicable charges before you confirm.',
          },
          {
            audience: 'After sending',
            title: 'Confirmation, status and history',
            text: 'Confirm the transfer, follow its status and revisit past transactions.',
          },
        ],
        journeyTitle: 'Intended user journey',
        journeyHeading: 'From recipient to status in five steps',
        steps: ['Choose a recipient', 'Enter the amount', 'Review the details', 'Confirm the transfer', 'Follow its status'],
        stepTexts: [
          'Pick someone you have sent to before or add a new recipient.',
          'Type how much you want to send.',
          'Check the transaction details and charges first.',
          'Approve the payment when everything looks right.',
          'See where your transfer is until it arrives.',
        ],
      },
    },
    {
      key: 'planned',
      order: 4,
      content: {
        title: [{ text: 'More technology ' }, { text: 'to come', accent: true }],
        subtitle: 'Planned technology products',
        description: 'Beyond our two main platforms, we are planning ride-hailing and e-commerce services.',
        items: [
          { title: 'Ride-Hailing Platform', status: 'Planned', text: 'A future service connecting riders and drivers.' },
          {
            title: 'E-commerce Platform',
            status: 'Planned',
            text: 'A future digital commerce service connecting customers with products and sellers.',
          },
        ],
      },
    },
    {
      key: 'cta',
      order: 5,
      content: {
        eyebrow: 'LET’S TALK',
        lines: ['Let’s talk about', 'what comes next.'],
        text: 'Contact MAOUAJ Technology to discuss a product, a business inquiry or a potential partnership.',
        primary: { label: 'Contact us', href: '/contact-us' },
        secondary: { label: 'Explore products', href: '/our-products' },
      },
    },
  ],
};

export default products;
