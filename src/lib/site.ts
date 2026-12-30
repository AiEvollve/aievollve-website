/**
 * Facts and words for the AIEVOLLVE company website. Anything that differs between a test site and the live
 * site (domain, email, product links) comes from .env, so nothing here needs editing to go live.
 *
 * Honesty rule for this file: the company is early and StepFix is its only product. No customer names, numbers, team members or results are
 * written here unless they are real. Stage lines say exactly where each product is.
 */
const env = import.meta.env;
const clean = (v: unknown) => String(v ?? '').trim();
const list = (v: unknown) => clean(v).split(',').map((x) => x.trim()).filter(Boolean);

export const SITE = {
  /** The company name is always written in capitals, with two Ls. */
  name: 'AIEVOLLVE',
  category: 'Technology that finishes the job',
  url: clean(env.VITE_SITE_URL).replace(/\/+$/, ''),
  email: clean(env.VITE_CONTACT_EMAIL),
  legalName: clean(env.VITE_COMPANY_LEGAL_NAME) || 'AIEVOLLVE',
  address: clean(env.VITE_COMPANY_ADDRESS),
  social: list(env.VITE_SOCIAL_LINKS),
  gaId: clean(env.VITE_GA_ID),
  googleVerification: clean(env.VITE_GOOGLE_SITE_VERIFICATION),
  legalUpdated: '31 December 2026',
};

export const mailto = (subject: string) => (SITE.email ? `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}` : '');
export const socialName = (link: string) => {
  const host = link.replace(/^https?:\/\/(www\.)?/, '').split('/')[0];
  return ({ 'linkedin.com': 'LinkedIn', 'x.com': 'X', 'twitter.com': 'X', 'instagram.com': 'Instagram', 'youtube.com': 'YouTube', 'facebook.com': 'Facebook', 'github.com': 'GitHub' } as Record<string, string>)[host] ?? host;
};

export type ProductId = 'stepfix';
export interface Step { label: string; title: string; body: string }
export interface Product {
  id: ProductId; name: string; descriptor: string; line: string; summary: string; stage: string; audience: string;
  url: string; accent: string; path: string;
  /** How a request moves through the product, in three parts. */
  flow: [Step, Step, Step];
  points: { title: string; body: string }[];
}

export const PRODUCTS: Record<ProductId, Product> = {
  stepfix: {
    id: 'stepfix', name: 'StepFix', descriptor: 'On-demand home services', path: '/products/stepfix', accent: '#C8F53C',
    line: 'A verified professional at your door, tracked on the map.',
    summary: 'A leaking tap or a dead socket should not mean three phone calls and an argument about the bill. StepFix connects customers in India with identity-verified plumbers, electricians, car mechanics and cleaners, with a fixed visit charge and a price the customer approves first.',
    stage: 'Apps built · Opening area by area', audience: 'For homes and skilled professionals',
    url: clean(env.VITE_STEPFIX_URL),
    flow: [
      { label: 'Request', title: 'A customer reports a problem', body: 'They pick the service, tap what is wrong and answer two or three questions. The app writes a clear report in their language.' },
      { label: 'Match', title: 'The right professional is found', body: 'The request goes to verified professionals nearby. The customer sees who accepted, and approves a written quote before any work starts.' },
      { label: 'Done', title: 'Tracked, finished and paid', body: 'The professional is followed on a live map, starts work with a code only the customer holds, and is paid when the job is done.' },
    ],
    points: [
      { title: 'Four services, one app', body: 'Plumbing, electrical work, car repair where the car is parked, and washroom deep cleaning. Visit charges start at ₹99.' },
      { title: 'Identity checked with DigiLocker', body: 'Every professional confirms who they are through the Government of India service before taking a single job.' },
      { title: 'No surprise bills', body: 'A fixed visit charge is shown before booking, and the customer approves a written quote before work begins.' },
      { title: 'Thirteen Indian languages', body: 'Both apps work in thirteen languages, from Hindi and Hinglish to Tamil, Bengali and Marathi.' },
      { title: 'A fair deal for skilled work', body: 'Professionals choose their own hours, see each job before accepting and keep 85% of every bill.' },
      { title: 'A complete system', body: 'A customer app, a partner app, a live dispatch server and an office console for bookings, verification and payouts.' },
    ],
  },
};
export const PRODUCT_LIST = [PRODUCTS.stepfix];

export const PRINCIPLES = [
  { title: 'Clear before clever', body: 'People should see the price, the person and the plan before anything starts. No surprises is a feature, and we build it first.' },
  { title: 'Trust is checked, not claimed', body: 'Anyone can say they are verified. We confirm identity through a government service and show the customer who is coming before they arrive.' },
  { title: 'People stay in control', body: 'Software can prepare the work and carry it along. A person still says yes to what matters, like the quote before a repair begins.' },
  { title: 'Fair to the people who do the work', body: 'Skilled work deserves steady jobs and clear earnings. Professionals choose their hours, see each job first and keep most of every bill.' },
  { title: 'Outcomes, not activity', body: 'The goal is not more taps on a screen. It is a tap that has stopped leaking, with a bill nobody argues about.' },
];

export const COPY = {
  hero: {
    eyebrow: 'Technology that finishes the job',
    title: ['Most software records the work.', 'Ours carries it through.'],
    body: 'AIEVOLLVE builds products that take a request from the moment it appears to the moment it is done. Our first product, StepFix, brings a verified professional to your door.',
    primary: 'See StepFix', secondary: 'Talk to us',
    rail: [['Request', 'A problem is reported.'], ['Match', 'The right person is found.'], ['Done', 'The job is finished and paid.']] as [string, string][],
  },
  thesis: {
    eyebrow: 'The idea',
    title: 'Most software stops at the record.',
    body: [
      'Apps are very good at storing what happened. The work in between is still done by hand: someone calls, waits, explains the problem again, and argues about the price at the end.',
      'That in-between work is where time and trust get lost. A repair that took three phone calls. A bill nobody agreed to. A stranger at the door with no way to know who they are.',
      'We build software for that gap. StepFix is where we are proving it: one request, the right person, and the job carried through.',
    ],
  },
  products: { eyebrow: 'Our product', title: 'StepFix: home repairs, carried through.', body: 'It takes a repair from the moment it is reported to the moment it is fixed and paid for.' },
  how: { eyebrow: 'How it works', title: 'Request. Match. Done.', body: 'Three steps, and the customer can see every one of them.' },
  principles: { eyebrow: 'What we believe', title: 'Five rules we build by.' },
  vision: {
    eyebrow: 'Where this goes', title: 'StepFix is where we start.', tail: 'It is not where we stop.',
    body: [
      'Many everyday services have the same shape: someone has a problem, someone skilled can solve it, and too much effort is lost between the two.',
      'What we have built for StepFix, which is dispatch, live tracking, identity checks, clear pricing and many languages, is not tied to four services. It was not designed as if it were.',
    ],
    note: 'We are early. StepFix is built and opening area by area. We would rather say that plainly than imply traction we have not earned.',
  },
  cta: { title: 'Want to work with us?', body: 'We talk to partners, housing societies, service professionals and people who want to help build this.', button: 'Get in touch' },
  company: {
    eyebrow: 'Company', title: 'We build software that finishes the job.',
    lead: 'AIEVOLLVE is a product company based in India. We design, build and run our own products, and we hold them to one test: did the work actually get done, and can you see exactly how?',
    blocks: [
      { title: 'What we make', body: 'Products that take a request from the moment it appears to the moment it is finished. StepFix, our first, does it for the everyday repairs of a home and a car.' },
      { title: 'How we make it', body: 'The whole thing, end to end: the customer app, the partner app, the dispatch server and the office console, with safety and clear pricing built in from the start.' },
      { title: 'Where we are', body: 'Early, and honest about it. StepFix has its apps, its dispatch server and its office console built, and is opening area by area.' },
    ],
    join: { title: 'Work with us', body: 'If the problems on this site are the ones you want to spend your time on, write to us and tell us what you have built.' },
  },
  contact: {
    eyebrow: 'Contact', title: 'Talk to us.', body: 'Pick the closest reason and your email opens with the subject filled in.',
    none: 'Our contact email will be listed here shortly.',
    reasons: [
      { title: 'StepFix in your area', body: 'For housing societies, offices and neighbourhoods that want StepFix.', subject: 'StepFix in my area' },
      { title: 'Partnerships', body: 'For businesses and service professionals who want to work with StepFix.', subject: 'Partnership enquiry' },
      { title: 'Work at AIEVOLLVE', body: 'Tell us what you have built and what you want to work on.', subject: 'Working at AIEVOLLVE' },
      { title: 'Press and everything else', body: 'Questions about the company or anything that does not fit above.', subject: 'Hello AIEVOLLVE' },
    ],
  },
  footer: { line: 'Software that takes real-world work from request to done.', products: 'Product', company: 'Company', legal: 'Legal', rights: 'All rights reserved.' },
  notFound: { title: 'This page does not exist.', body: 'The link may be old or mistyped.', home: 'Back to the home page' },
};

export interface LegalDoc { title: string; intro: string; blocks: [string, string[]][] }
const reach = SITE.email ? `Write to us at ${SITE.email}.` : 'Contact details are on the Contact page.';
export const LEGAL: Record<'privacy' | 'terms', LegalDoc> = {
  privacy: {
    title: 'Privacy policy',
    intro: `This policy covers this website, run by ${SITE.legalName}. StepFix has its own privacy policy, which applies when you use the StepFix apps.`,
    blocks: [
      ['What this website collects', [
        'This website has no accounts, no forms and no sign-in. You can read every page without telling us who you are.',
        SITE.gaId ? 'We use Google Analytics to count visits and see which pages are read. It records things like your approximate location, device type and the pages you open. It does not tell us your name.' : 'We do not run analytics or advertising trackers on this website.',
        'Like every website, the company that hosts these pages keeps standard server logs (for example the address a request came from and the time) for security and reliability.',
      ]],
      ['When you email us', [
        'If you write to us, we receive your email address and whatever you choose to tell us.',
        'We use it only to reply and to follow up on what you asked about. We do not sell it or add you to a mailing list.',
      ]],
      ['Your choices', [
        'You can ask us what we hold about you, ask us to correct it or ask us to delete it.',
        reach,
      ]],
      ['Changes', ['If this policy changes, the new version is published on this page with a new date.']],
    ],
  },
  terms: {
    title: 'Terms of use',
    intro: `These terms apply to this website, run by ${SITE.legalName}. StepFix has its own terms, which apply when you use the StepFix apps.`,
    blocks: [
      ['Using this website', [
        'This website describes the company and its products. You are welcome to read it, link to it and quote it with credit.',
        'Please do not copy the site as a whole, pretend to be us, or try to disrupt or break into it.',
      ]],
      ['What the pages say', [
        'We try to keep everything here accurate and to say plainly what stage each product is at.',
        'Some pages describe products that are still being built. Those descriptions are our plans and are not a promise that a feature is available today.',
      ]],
      ['Names and content', [
        'AIEVOLLVE and StepFix, and the text and designs on this site, belong to the company.',
        'Some photographs on this site were made with AI tools and do not show real customers or staff.',
      ]],
      ['Liability and law', [
        'This website is provided as it is. To the extent the law allows, we are not liable for loss caused by relying on it.',
        'These terms are governed by the laws of India.',
        reach,
      ]],
    ],
  },
};
