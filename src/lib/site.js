// One place for the facts shown across the site.
export const SITE = {
  name: 'ILR Days',
  tagline: 'UK ILR and citizenship absence tracker',
  description:
    'ILR Days is an iPhone app that counts your days outside the UK for Indefinite Leave to Remain (ILR) and British citizenship.',
  owner: 'John',
  country: 'India',
  email: 'johnny90566@gmail.com',
  phone: '+91 90566 53906',
  phoneLink: '+919056653906',
};

// Change `live` to true once Apple approves the app. The buttons then link to
// the App Store.
export const APP_STORE = {
  live: false,
  url: 'https://apps.apple.com/app/id6839947098',
};

export const PRICES = {
  yearly: '£14.99',
  lifetime: '£24.99',
  trialDays: 3,
};

// The date the immigration facts on this site were last checked on GOV.UK.
export const RULES_CHECKED = { iso: '2026-11-27', text: '27 November 2026' };
// The date pages such as the privacy policy were last changed.
export const UPDATED = { iso: '2026-11-28', text: '28 November 2026' };

export const SOURCES = {
  continuous: {
    title: 'Immigration Rules: Appendix Continuous Residence',
    url: 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-continuous-residence',
  },
  skilled: {
    title: 'GOV.UK: Settle in the UK as a Skilled Worker',
    url: 'https://www.gov.uk/indefinite-leave-to-remain-tier-2-t2-skilled-worker-visa',
  },
  bno: {
    title: 'GOV.UK: BN(O) visa, settle in the UK',
    url: 'https://www.gov.uk/british-national-overseas-bno-visa/settle-in-the-uk',
  },
  citIlr: {
    title: 'GOV.UK: Apply for citizenship if you have indefinite leave to remain',
    url: 'https://www.gov.uk/apply-citizenship-indefinite-leave-to-remain',
  },
  citSpouse: {
    title: 'GOV.UK: Apply for citizenship if your spouse is a British citizen',
    url: 'https://www.gov.uk/apply-citizenship-spouse',
  },
  formAn: {
    title: 'GOV.UK: Form AN guidance (naturalisation)',
    url: 'https://www.gov.uk/government/publications/form-an-guidance/form-an-guidance-accessible',
  },
  earned: {
    title: 'GOV.UK: A Fairer Pathway to Settlement, government response',
    url: 'https://www.gov.uk/government/consultations/earned-settlement/outcome/a-fairer-pathway-to-settlement-government-response-to-the-consultation',
  },
};

export const GUIDES = [
  {
    slug: '180-day-rule',
    title: 'The ILR 180-day rule explained',
    description: 'How the limit of 180 days outside the UK in any 12 months works for ILR, with an example, exceptions and official sources.',
  },
  {
    slug: 'how-to-count-days-outside-uk',
    title: 'How to count your days outside the UK',
    description: 'Do the days you leave and return count? How to count absences, rolling 12-month periods and worked examples.',
  },
  {
    slug: 'citizenship-absence-limit',
    title: 'British citizenship absence limits: 450, 270 and 90 days',
    description: 'The absence limits for British citizenship by naturalisation, for people with ILR and for spouses of British citizens.',
  },
  {
    slug: 'find-past-travel-dates',
    title: 'How to find your old travel dates for ILR',
    description: 'Practical places to look when you cannot remember when you left or returned to the UK.',
  },
  {
    slug: 'earned-settlement',
    title: 'Earned settlement: the planned 10-year route to ILR',
    description: 'What the government has said about moving the starting point for settlement to 10 years, and who may keep 5 years.',
  },
];
