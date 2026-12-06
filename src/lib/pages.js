import { GUIDES } from './site';

// Every indexable page. Used by the sitemap and llms.txt.
export const PAGES = [
  { path: '/', title: 'Home', description: 'What ILR Days does, features, prices and questions.' },
  { path: '/calculator', title: 'Basic ILR absence calculator', description: 'A basic browser version of the absence count. The ILR Days app keeps your trips and does more.' },
  { path: '/pricing', title: 'Pricing', description: 'Free and Premium plans, free trial, restore and cancellation.' },
  { path: '/guides', title: 'Guides', description: 'All guides.' },
  ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, title: g.title, description: g.description, lastmod: g.checked?.iso })),
  { path: '/about', title: 'About and how we count', description: 'Counting method and who runs ILR Days.' },
  { path: '/support', title: 'Support', description: 'Help and contact details.' },
  { path: '/privacy', title: 'Privacy policy', description: 'What data is handled and how to delete it.' },
  { path: '/terms', title: 'Terms of use', description: 'Terms, subscriptions and refunds.' },
  { path: '/delete-account', title: 'Delete your account', description: 'How to delete an account and its data.' },
];
