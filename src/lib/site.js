// One place for the facts shown across the site.
export const SITE = {
  name: 'ILR Days',
  tagline: 'UK ILR and citizenship absence tracker',
  description:
    'ILR Days is an iPhone app that counts your days outside the UK for Indefinite Leave to Remain (ILR) and British citizenship.',
  owner: 'John',
  country: 'India',
  email: 'support@ilrdays.com',
  phone: '+91 90566 53906',
  phoneLink: '+919056653906',
};

// The app is live on the App Store (approved December 2026). The buttons link to the UK listing.
export const APP_STORE = {
  live: true,
  url: 'https://apps.apple.com/gb/app/ilr-days-uk-visa-tracker/id6839947098',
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

export const GUIDE_GROUPS = [
  ['ilr', 'ILR and the 180-day rule'],
  ['track', 'Tracking and travel history'],
  ['citizenship', 'British citizenship'],
];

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
  longres: {
    title: 'Immigration Rules: Appendix Long Residence',
    url: 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-long-residence',
  },
  appfm: {
    title: 'Immigration Rules: Appendix FM (family members)',
    url: 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-fm-family-members',
  },
  skilledTime: {
    title: 'GOV.UK: Skilled Worker settlement, time in the UK',
    url: 'https://www.gov.uk/indefinite-leave-to-remain-tier-2-t2-skilled-worker-visa/time-uk',
  },
  sar: {
    title: 'GOV.UK: Request personal information held by UK Visas and Immigration',
    url: 'https://www.gov.uk/government/publications/request-copies-of-your-personal-immigration-and-borders-information/request-personal-information-held-by-uk-visas-and-immigration',
  },
  returning: {
    title: 'GOV.UK: Return to the UK if you had indefinite leave to remain',
    url: 'https://www.gov.uk/returning-resident-visa',
  },
  evisa: {
    title: 'GOV.UK: eVisas, access and use your online immigration status',
    url: 'https://www.gov.uk/evisa',
  },
  global: {
    title: 'GOV.UK: Global Talent visa',
    url: 'https://www.gov.uk/global-talent',
  },
  ilrCalc: {
    title: 'Home Office: ILR, calculating continuous period in the UK',
    url: 'https://www.gov.uk/government/publications/indefinite-leave-to-remain-calculating-continuous-period-in-uk/indefinite-leave-to-remain-calculating-continuous-period-in-uk-accessible',
  },
  crGuidance: {
    title: 'Home Office: Continuous residence caseworker guidance',
    url: 'https://www.gov.uk/government/publications/continuous-residence-caseworker-guidance/continuous-residence-guidance-accessible-version',
  },
  earned: {
    title: 'GOV.UK: A Fairer Pathway to Settlement, government response',
    url: 'https://www.gov.uk/government/consultations/earned-settlement/outcome/a-fairer-pathway-to-settlement-government-response-to-the-consultation',
  },
};

export const GUIDES = [
  {
    slug: '180-day-rule',
    group: 'ilr',
    title: 'The ILR 180-day rule explained',
    description: 'How the limit of 180 days outside the UK in any 12 months works for ILR, with an example, exceptions and official sources.',
  },
  {
    slug: 'how-to-count-days-outside-uk',
    group: 'ilr',
    title: 'How to count your days outside the UK',
    description: 'Do the days you leave and return count? How to count absences, rolling 12-month periods and worked examples.',
  },
  {
    slug: 'citizenship-absence-limit',
    group: 'citizenship',
    title: 'British citizenship absence limits: 450, 270 and 90 days',
    description: 'The absence limits for British citizenship by naturalisation, for people with ILR and for spouses of British citizens.',
  },
  {
    slug: 'find-past-travel-dates',
    group: 'track',
    title: 'How to find your old travel dates for ILR',
    description: 'Practical places to look when you cannot remember when you left or returned to the UK.',
  },
  {
    slug: 'earned-settlement',
    group: 'ilr',
    title: 'Earned settlement: the planned 10-year route to ILR',
    description: 'What the government has said about moving the starting point for settlement to 10 years, and who may keep 5 years.',
  },
  {
    slug: 'how-to-track-days-outside-uk',
    group: 'track',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: 'How to track your days outside the UK for ILR',
    description: 'Four ways to keep an ILR absence record: notes, a spreadsheet, a web calculator or an app, and what to write down for every trip.',
  },
  {
    slug: 'ilr-absence-spreadsheet',
    group: 'track',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: 'ILR absence spreadsheet: Excel formulas and free template',
    description: 'Set up an ILR absence tracker in Excel or Google Sheets, with a tested rolling 12-month formula and a free CSV template.',
  },
  {
    slug: 'ilr-travel-history-template',
    group: 'track',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: 'ILR travel history: what to record, with a template',
    description: 'How to lay out your travel history for ILR, which evidence helps, and an example employer absence letter.',
  },
  {
    slug: 'home-office-travel-history-request',
    group: 'track',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: 'How to request your travel history from the Home Office',
    description: 'Make a free subject access request to UK Visas and Immigration: where to send it, the ID needed, response time and limits.',
  },
  {
    slug: 'when-can-i-apply-for-ilr',
    group: 'ilr',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: 'When can I apply for ILR? The 28-day rule',
    description: 'How to work out your earliest ILR application date, with an example of applying 28 days before 5 years.',
  },
  {
    slug: 'plan-a-trip-180-day-rule',
    group: 'ilr',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: 'Can I take this trip without breaking the 180-day rule?',
    description: 'How to check a planned trip against the ILR 180-day limit before you book, with a worked example to the day.',
  },
  {
    slug: 'over-180-days-outside-uk',
    group: 'ilr',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: 'Over 180 days outside the UK: what it means for ILR',
    description: 'What breaking the 180-day limit does to continuous residence, which absences may not count, and what to do next.',
  },
  {
    slug: 'spouse-visa-ilr-absences',
    group: 'ilr',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: 'Spouse visa absences and ILR: is there a 180-day limit?',
    description: 'What Appendix FM says about time outside the UK on the 5-year partner route, and why your trips still matter.',
  },
  {
    slug: 'dependant-visa-180-day-rule',
    group: 'ilr',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: 'Does the 180-day rule apply to dependants?',
    description: 'How absences are treated for partners and children applying for settlement as dependants, and the two exceptions.',
  },
  {
    slug: 'bno-visa-ilr-absences',
    group: 'ilr',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: 'BN(O) visa settlement: absence rules and application date',
    description: 'The 5-year period, the 180-day limit and the 28-day rule for settlement on a British National (Overseas) visa.',
  },
  {
    slug: 'long-residence-absences',
    group: 'ilr',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: '10-year long residence: absence limits',
    description: 'The 180-day limit and the older 184 and 548-day limits for the 10-year long residence route.',
  },
  {
    slug: 'citizenship-over-450-days',
    group: 'citizenship',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: 'Over 450 days outside the UK: can you still get citizenship?',
    description: 'The absence figures the Home Office guidance says may be disregarded for British citizenship, and the conditions.',
  },
  {
    slug: 'citizenship-5-year-presence-date',
    group: 'citizenship',
    checked: { iso: '2026-12-05', text: '5 December 2026' },
    title: 'Citizenship: were you in the UK exactly 5 years ago?',
    description: 'The physical presence rule for naturalisation, how to find the date that is checked, and how to choose when to apply.',
  },
  {
    slug: 'ilr-lapse-outside-uk',
    group: 'ilr',
    checked: { iso: '2026-12-07', text: '7 December 2026' },
    title: 'How long can you stay outside the UK with ILR?',
    description: 'When ILR lapses (more than 2 continuous years abroad), what the Returning Resident visa is, and how this differs from the 180-day rule.',
  },
  {
    slug: 'travel-while-ilr-application-pending',
    group: 'ilr',
    checked: { iso: '2026-12-07', text: '7 December 2026' },
    title: 'Can I travel while my ILR application is pending?',
    description: 'What GOV.UK says about leaving the UK after applying for ILR on the Skilled Worker or Health and Care Worker route, and how to plan trips first.',
  },
  {
    slug: 'health-care-worker-ilr-absences',
    group: 'ilr',
    checked: { iso: '2026-12-07', text: '7 December 2026' },
    title: 'Health and Care Worker visa: ILR absence rules',
    description: 'The 5-year period, the 180-day limit, the 28-day rule and what counts for ILR on a Health and Care Worker visa.',
  },
  {
    slug: 'global-talent-ilr-absences',
    group: 'ilr',
    checked: { iso: '2026-12-07', text: '7 December 2026' },
    title: 'Global Talent visa: ILR absences and the 180-day rule',
    description: 'How the 180-day rule applies to Global Talent settlement, the 3 or 5-year timing and the research absences listed in the appendix.',
  },
  {
    slug: 'travel-to-uk-with-ilr-evisa-brp',
    group: 'ilr',
    checked: { iso: '2026-12-07', text: '7 December 2026' },
    title: 'Travelling to the UK with ILR: eVisa, share code and BRP',
    description: 'What proof of status to show when you return to the UK with ILR, including an expired BRP or an old passport.',
  },
  {
    slug: 'best-ilr-tracker-app',
    group: 'track',
    title: 'Best ILR tracker apps for iPhone (2026)',
    description: 'The iPhone apps that count days outside the UK for ILR and citizenship compared: ILR Days, UK Days, ILR Tracker, Immio and ILR Timer, from their own listings.',
    checked: { iso: '2026-12-10', text: '10 December 2026' },
  },
  {
    slug: 'ilr-days-vs-uk-days',
    group: 'track',
    title: 'ILR Days vs UK Days: which ILR absence app?',
    description: 'ILR Days or UK Days: ILR & Citizenship for counting days outside the UK? What each does for the 180-day rule and citizenship limits, from each listing.',
    checked: { iso: '2026-12-10', text: '10 December 2026' },
  },
  {
    slug: 'ilr-days-vs-ilr-tracker',
    group: 'track',
    title: 'ILR Days vs ILR Tracker: which app for UK absences?',
    description: 'ILR Days or ILR Tracker (Urticad) for the 180-day rule and citizenship absences? What each offers, from each App Store listing.',
    checked: { iso: '2026-12-10', text: '10 December 2026' },
  },
  {
    slug: 'ilr-days-vs-immio',
    group: 'track',
    title: 'ILR Days vs Immio for UK ILR absences',
    description: 'Immio tracks days in every country; ILR Days is built only for UK ILR and citizenship. Which fits you, from each App Store listing.',
    checked: { iso: '2026-12-10', text: '10 December 2026' },
  },
  {
    slug: 'skilled-worker-ilr-absences',
    group: 'ilr',
    title: 'Skilled Worker visa: ILR absences and the 180-day rule',
    description: 'How many days can you spend outside the UK on a Skilled Worker visa and still get ILR? The 180-day rule, which visas count toward 5 years, and how to check.',
    checked: { iso: '2026-12-10', text: '10 December 2026' },
  },
  {
    slug: 'do-work-trips-count-ilr-absences',
    group: 'ilr',
    title: 'Do work trips count as absences for ILR?',
    description: 'Business trips abroad count toward the 180-day ILR limit like holidays. When an absence may be disregarded, and how to record work travel.',
    checked: { iso: '2026-12-10', text: '10 December 2026' },
  },
  {
    slug: 'do-trips-to-ireland-count-ilr-absences',
    group: 'ilr',
    title: 'Do trips to Ireland or Jersey count as absences for ILR?',
    description: 'For ILR, the UK means Great Britain and Northern Ireland. What that means for trips to Ireland, the Channel Islands and the Isle of Man.',
    checked: { iso: '2026-12-10', text: '10 December 2026' },
  },
  {
    slug: 'ilr-absence-explanation-letter',
    group: 'ilr',
    title: 'ILR absence explanation letter: when you need one and what to include',
    description: 'Over 180 days in a 12-month period because of illness, a family emergency or travel disruption? What Home Office guidance considers and what a covering letter should include.',
    checked: { iso: '2026-12-10', text: '10 December 2026' },
  },
  {
    slug: 'does-student-visa-count-towards-ilr',
    group: 'ilr',
    title: 'Does time on a Student or Graduate visa count towards ILR?',
    description: 'For the 5-year Skilled Worker route, Student and Graduate visa time is not on the GOV.UK list. For 10-year long residence, lawful time on any visa can count.',
    checked: { iso: '2026-12-10', text: '10 December 2026' },
  },
  {
    slug: 'ilr-absence-before-entering-uk',
    group: 'ilr',
    title: 'Does the time before you first entered the UK count as an absence?',
    description: 'Got your visa but arrived weeks later? Home Office guidance covers the gap between entry clearance and entering the UK. How it can affect your 180-day count.',
    checked: { iso: '2026-12-10', text: '10 December 2026' },
  },
];
