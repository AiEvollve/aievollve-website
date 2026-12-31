/**
 * Facts and words for the AIEVOLLVE company website. Anything that differs between a test site and the live
 * site (domain, email, product links) comes from .env, so nothing here needs editing to go live.
 *
 * Honesty rule for this file: the company is early and StepFix is its only product. No customer names, numbers, team members or results are
 * written here unless they are real. Stage lines say exactly where each product is.
 */
const env = import.meta.env;
const clean = (v: unknown) => String(v ?? '').trim();

/**
 * The company's public details, written here once. Everything in this block is shown on the website,
 * so it is not secret and does not belong in .env. An empty line simply hides that item.
 */
const DETAILS = {
  contactEmail: 'chrishabh2002@gmail.com',
  /** With the country code, for example 919876543210. */
  whatsapp: '',
  phone: '',
  legalName: '',
  address: '',
  /** The company's social media pages. Paste the full link; an empty line hides that one. */
  social: { linkedin: '', instagram: '', x: '', youtube: '', facebook: '' },
  /**
   * The people who started the company, in the order they are shown. An empty list hides the section.
   * photo: a file in public/images, for example /images/rishav.jpg. Empty shows the initials.
   */
  founders: [
    { name: 'Rishav Kumar', role: 'Founder & CTO', bio: 'Leads product and engineering at AIEVOLLVE.', linkedin: '', photo: '' },
    { name: 'Vijay Pratap Singh', role: 'Co-founder & CEO', bio: 'Leads the company and its business.', linkedin: '', photo: '' },
  ],
};

export const SITE = {
  /** The company name is always written in capitals, with two Ls. */
  name: 'AIEVOLLVE',
  category: 'Technology that finishes the job',
  url: clean(env.VITE_SITE_URL).replace(/\/+$/, ''),
  email: clean(env.VITE_CONTACT_EMAIL) || DETAILS.contactEmail,
  legalName: clean(env.VITE_COMPANY_LEGAL_NAME) || DETAILS.legalName || 'AIEVOLLVE',
  address: clean(env.VITE_COMPANY_ADDRESS) || DETAILS.address,
  social: Object.values(DETAILS.social).map((x) => x.trim()).filter(Boolean),
  /** Digits only, with the country code, for example 919876543210. */
  phone: (clean(env.VITE_CONTACT_PHONE) || DETAILS.phone).replace(/[^\d]/g, ''),
  whatsapp: (clean(env.VITE_CONTACT_WHATSAPP) || DETAILS.whatsapp).replace(/[^\d]/g, ''),
  /** Where the contact form posts to (a form-delivery service). Empty = the form opens the visitor's own email or WhatsApp. */
  formUrl: clean(env.VITE_CONTACT_FORM_URL),
  formKey: clean(env.VITE_CONTACT_FORM_KEY),
  gaId: clean(env.VITE_GA_ID),
  googleVerification: clean(env.VITE_GOOGLE_SITE_VERIFICATION),
  legalUpdated: '31 December 2026',
};

export const mailto = (subject: string, body = '') => (SITE.email ? `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}` : '');
export const socialName = (link: string) => {
  const host = link.replace(/^https?:\/\/(www\.)?/, '').split('/')[0];
  return ({ 'linkedin.com': 'LinkedIn', 'x.com': 'X', 'twitter.com': 'X', 'instagram.com': 'Instagram', 'youtube.com': 'YouTube', 'facebook.com': 'Facebook' } as Record<string, string>)[host] ?? host;
};
export const whatsappLink = (text = '') => (SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}` : '');
export const prettyPhone = (digits: string) => (digits.length === 12 && digits.startsWith('91') ? `+91 ${digits.slice(2, 7)} ${digits.slice(7)}` : `+${digits}`);
/** How a message can reach us. With none of these set, the Contact page says so instead of showing a form that goes nowhere. */
export const canReach = Boolean(SITE.formUrl || SITE.email || SITE.whatsapp);

/** The founders shown on the Company page. Nothing is invented: entries without a name are left out. */
export interface Founder { name: string; role: string; bio: string; linkedin: string; photo: string }
export const FOUNDERS: Founder[] = DETAILS.founders.filter((f) => f.name.trim());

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
      { title: 'Four services, one app', body: 'Plumbing, electrical work, car repair where the car is parked, and washroom deep cleaning.' },
      { title: 'Identity checked by our team', body: 'Every professional sends a government ID and a selfie, and our team checks them by hand before the first job.' },
      { title: 'No surprise bills', body: 'A fixed visit charge is shown before booking, and the customer approves a written quote before work begins.' },
      { title: 'Thirteen Indian languages', body: 'Both apps work in thirteen languages, from Hindi and Hinglish to Tamil, Bengali and Marathi.' },
      { title: 'A fair deal for skilled work', body: 'Professionals choose their own hours, see each job before accepting and keep most of every bill.' },
      { title: 'A complete system', body: 'A customer app, a partner app, a live dispatch server and an office console for bookings, verification and payouts.' },
    ],
  },
};
export const PRODUCT_LIST = [PRODUCTS.stepfix];

/** The four services and the problems a customer can pick, taken from the app itself. Prices are deliberately not published on this website. */
export const SERVICES = [
  { name: 'Plumber', covers: ['Leaking taps and pipes', 'Blocked drains', 'Flush and tank faults', 'Low water pressure', 'Motor and pump problems', 'New fittings'] },
  { name: 'Electrician', covers: ['No power in a room', 'MCB that keeps tripping', 'Switches and sockets', 'Fans', 'Sparking or a burning smell', 'New fittings'] },
  { name: 'Car mechanic', covers: ['Car that will not start', 'Battery', 'Punctures', 'Strange noises', 'Overheating', 'Brakes'] },
  { name: 'Washroom cleaning', covers: ['Deep cleaning', 'Hard stains', 'Tiles and grout', 'Bad smell', 'Toilet cleaning', 'More than one washroom'] },
];

export const SAFETY = [
  { title: 'Identity checked before the first job', body: 'A professional sends a government ID and a selfie. Our team checks them by hand, and nobody can take a job before that.' },
  { title: 'You see who is coming', body: 'Name, photo and rating are shown as soon as a professional accepts, and their position is followed on a live map.' },
  { title: 'Work starts with your code', body: 'The app gives the customer a start code. Work can begin only when the professional enters it at the door.' },
  { title: 'A quote you approve first', body: 'After looking at the problem the professional sends a written quote. Nothing is charged for work the customer did not approve.' },
  { title: 'Chat and calls inside the app', body: 'Customer and professional talk through the app, so neither has to hand over a phone number.' },
  { title: 'Help in one tap', body: 'Both apps have a help page for raising a problem with a booking.' },
];

export const LANGUAGES = ['English', 'Hindi', 'Hinglish', 'Bengali', 'Marathi', 'Tamil', 'Telugu', 'Gujarati', 'Kannada', 'Malayalam', 'Punjabi', 'Odia', 'Assamese'];

/** Plain numbers about what exists today. Nothing here is a customer, revenue or usage figure. */
export const FACTS: [string, string][] = [['1', 'product: StepFix'], ['4', 'services at launch'], ['13', 'Indian languages'], ['4', 'pieces of software, all built in-house']];

export const STATUS = {
  built: ['Customer app: booking, live tracking, quotes, chat, calls and payment', 'Partner app: job offers, navigation, quotes and earnings', 'Dispatch server that matches each request to nearby professionals', 'Office console for bookings, identity review and payouts', 'All of it in thirteen languages'],
  next: ['Release on the app stores', 'Open the first service area', 'Online payments next to cash', 'More services, added one at a time'],
};

export const FAQ: [string, string][] = [
  ['What is AIEVOLLVE?', 'AIEVOLLVE is a product company based in India. It builds software that takes a real-world request from the moment it appears to the moment the work is done.'],
  ['What is StepFix?', 'StepFix is our first product: an app that brings an identity-checked plumber, electrician, car mechanic or washroom cleaner to the customer, with a fixed visit charge and a quote approved before work starts.'],
  ['Is StepFix available today?', 'The apps, the dispatch server and the office console are built. StepFix is not yet open to the public; it will open area by area. Write to us if you want it where you live.'],
  ['How does pricing work?', 'Each service has a fixed visit charge that the app shows before booking. Any repair work is quoted separately and needs the customer\u2019s approval before it starts.'],
  ['How do you check professionals?', 'Each professional sends a government ID (Aadhaar, PAN, driving licence or voter ID) and a selfie. Our team checks them by hand before the first job.'],
  ['How do professionals earn?', 'They choose their own hours, see each job before accepting it and keep most of every bill.'],
  ['Which languages do the apps support?', 'Thirteen: English, Hindi, Hinglish, Bengali, Marathi, Tamil, Telugu, Gujarati, Kannada, Malayalam, Punjabi, Odia and Assamese.'],
  ['How can I reach the company?', 'Use the form on the Contact page. We reply by email.'],
];

export const PRINCIPLES = [
  { title: 'Clear before clever', body: 'People should see the price, the person and the plan before anything starts. No surprises is a feature, and we build it first.' },
  { title: 'Trust is checked, not claimed', body: 'Anyone can say they are verified. Our team checks a government ID and a selfie by hand, and we show the customer who is coming before they arrive.' },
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
  cta: { title: 'Want to talk?', body: 'We talk to housing societies, service professionals, partners and investors.', button: 'Get in touch' },
  company: {
    eyebrow: 'Company', title: 'We build software that finishes the job.',
    lead: 'AIEVOLLVE is a product company based in India. We design, build and run our own products, and we hold them to one test: did the work actually get done, and can you see exactly how?',
    blocks: [
      { title: 'What we make', body: 'Products that take a request from the moment it appears to the moment it is finished. StepFix, our first, does it for the everyday repairs of a home and a car.' },
      { title: 'How we make it', body: 'The whole thing, end to end: the customer app, the partner app, the dispatch server and the office console, with safety and clear pricing built in from the start.' },
      { title: 'Where we are', body: 'Early, and honest about it. StepFix has its apps, its dispatch server and its office console built, and is opening area by area.' },
    ],
    founder: { eyebrow: 'Founders', title: 'Who is building this.' },
    facts: { eyebrow: 'At a glance', title: 'The company in four numbers.', note: 'These describe what we have built. We do not publish customer or revenue figures yet.' },
    status: { eyebrow: 'Where things stand', title: 'What is built, and what comes next.', built: 'Built', next: 'Next' },
    faq: { eyebrow: 'Questions', title: 'Asked often.' },
    join: { title: 'Talk to us', body: 'If you want StepFix in your area, want to partner with us, or want to know where the company is going, write to us.' },
  },
  contact: {
    eyebrow: 'Contact', title: 'Talk to us.', body: 'Write a few lines below, or use any of the direct ways to reach us.',
    none: 'Our contact details will be listed here shortly.',
    reasons: [
      { title: 'StepFix in my area', body: 'For housing societies, offices and neighbourhoods that want StepFix.', subject: 'StepFix in my area' },
      { title: 'Partnership', body: 'For businesses and service professionals who want to work with StepFix.', subject: 'Partnership enquiry' },
      { title: 'Investment', body: 'For investors who want to know where the company is and where it is going.', subject: 'Investment enquiry' },
      { title: 'Something else', body: 'A question about the company or anything that does not fit above.', subject: 'Hello AIEVOLLVE' },
    ],
    form: {
      title: 'Send us a message', name: 'Your name', email: 'Your email', topic: 'What is it about?', message: 'Your message', messageHint: 'A few lines are enough.',
      send: 'Send message', sending: 'Sending…', viaEmail: 'Continue in your email app', viaWhatsapp: 'Continue on WhatsApp',
      needName: 'Please tell us your name.', needEmail: 'Please enter a valid email address.', needMessage: 'Please write a short message.',
      sentTitle: 'Message sent.', sentBody: 'Thank you. We read every message and reply by email.',
      openedTitle: 'Almost done.', openedBody: 'Your message is ready in your own app. Press send there to reach us.',
      failed: 'The message could not be sent. Please try again, or use one of the direct ways to reach us.',
      again: 'Write another message',
      noteService: 'Your message is delivered to our inbox by a form service. We use it only to reply to you.',
      noteOwnApp: 'Nothing is sent from this page: your own email or WhatsApp app opens with the message filled in.',
    },
    direct: { title: 'Or reach us directly', follow: 'Follow us', email: 'Email', whatsapp: 'WhatsApp', phone: 'Phone', address: 'Office' },
  },
  footer: { line: 'Software that takes real-world work from request to done.', products: 'Product', company: 'Company', follow: 'Follow', legal: 'Legal', rights: 'All rights reserved.' },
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
        'This website has no accounts and no sign-in. You can read every page without telling us who you are.',
        SITE.formUrl ? 'The contact form asks for your name, your email address and your message. When you press send, a form-delivery service passes them to our inbox.' : 'The contact form does not send anything from this website. It opens your own email or WhatsApp app with your message filled in, and you choose whether to send it.',
        SITE.gaId ? 'We use Google Analytics to count visits and see which pages are read. It records things like your approximate location, device type and the pages you open. It does not tell us your name.' : 'We do not run analytics or advertising trackers on this website.',
        'Like every website, the company that hosts these pages keeps standard server logs (for example the address a request came from and the time) for security and reliability.',
      ]],
      ['When you email us', [
        'If you write to us, we receive your email address or phone number and whatever you choose to tell us.',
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
