/**
 * What search engines and AI assistants read: the list of pages, their titles and descriptions, structured
 * data, and plain-text versions (llms.txt and one Markdown file per page). Built from the same words the
 * pages show, so the two cannot disagree. No ratings, reviews or numbers are claimed.
 */
import { COPY, FAQ, FOUNDERS, LEGAL, SERVICES, STATUS, PRINCIPLES, PRODUCTS, PRODUCT_LIST, SITE, prettyPhone, type ProductId } from './site';

export interface Page { path: string; kind: 'home' | 'product' | 'about' | 'founders' | 'company' | 'contact' | 'legal'; product?: ProductId; legal?: keyof typeof LEGAL; title: string; description: string }

export const PAGES: Page[] = [
  { path: '/', kind: 'home', title: 'AIEVOLLVE: software that carries the work through', description: 'AIEVOLLVE builds products that take a request from the moment it appears to the moment it is done. Makers of StepFix, on-demand home services in India.' },
  { path: '/products/stepfix', kind: 'product', product: 'stepfix', title: 'StepFix: on-demand home services in India | AIEVOLLVE', description: 'StepFix connects customers in India with identity-verified plumbers, electricians, car mechanics and cleaners. Fixed visit charge, live tracking, and a price you approve first.' },
  { path: '/about', kind: 'about', title: 'About | AIEVOLLVE', description: 'Why AIEVOLLVE exists, what it stands for, how it works and the path from an idea to StepFix, a working home-services system for India.' },
  { path: '/founders', kind: 'founders', title: 'Founders | AIEVOLLVE', description: 'Meet the founders of AIEVOLLVE: Rishav Kumar, Founder and CTO, and Vijay Pratap Singh, Co-founder and CEO. What they look after and what they believe.' },
  { path: '/company', kind: 'company', title: 'Company | AIEVOLLVE', description: 'AIEVOLLVE is a product company based in India. What we make, how we build it, the five rules we work by and where we are today.' },
  { path: '/contact', kind: 'contact', title: 'Contact | AIEVOLLVE', description: 'Talk to AIEVOLLVE about StepFix in your area, partnerships, investment, or anything else.' },
  { path: '/privacy', kind: 'legal', legal: 'privacy', title: 'Privacy policy | AIEVOLLVE', description: 'What the AIEVOLLVE website collects and the choices you have.' },
  { path: '/terms', kind: 'legal', legal: 'terms', title: 'Terms of use | AIEVOLLVE', description: 'The terms for using the AIEVOLLVE website.' },
];
export const pageFor = (pathname: string) => PAGES.find((p) => p.path === (pathname.replace(/\/+$/, '') || '/'));
export const metaFor = (pathname: string) => pageFor(pathname) ?? { title: 'Page not found | AIEVOLLVE', description: 'This page does not exist.' };
export const abs = (path: string) => (SITE.url ? SITE.url + (path === '/' ? '/' : path) : path);

type Json = Record<string, unknown>;
const ORG = `${abs('/')}#organization`;
const organization = (): Json => ({
  '@type': 'Organization', '@id': ORG, name: SITE.name, ...(SITE.legalName !== SITE.name ? { legalName: SITE.legalName } : {}), url: abs('/'), logo: abs('/icon.svg'), image: abs('/og.png'),
  description: PAGES[0].description, slogan: SITE.category,
  ...(SITE.social.length ? { sameAs: SITE.social } : {}),
  ...(SITE.address ? { address: { '@type': 'PostalAddress', streetAddress: SITE.address, addressCountry: 'IN' } } : {}),
  ...(SITE.email || SITE.phone ? { contactPoint: { '@type': 'ContactPoint', contactType: 'general enquiries', ...(SITE.email ? { email: SITE.email } : {}), ...(SITE.phone ? { telephone: `+${SITE.phone}` } : {}) } } : {}),
  ...(FOUNDERS.length ? { founder: FOUNDERS.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.role, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
  brand: PRODUCT_LIST.map((p) => ({ '@type': 'Brand', name: p.name, description: p.descriptor, url: p.url || abs(p.path) })),
});
const crumbs = (trail: [string, string][]): Json => ({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })) });

export function schemaFor(page: Page): Json {
  const graph: Json[] = [organization(), { '@type': 'WebSite', '@id': `${abs('/')}#website`, name: SITE.name, url: abs('/'), inLanguage: 'en', publisher: { '@id': ORG } },
    { '@type': page.kind === 'company' || page.kind === 'about' ? 'AboutPage' : page.kind === 'founders' ? 'ProfilePage' : page.kind === 'contact' ? 'ContactPage' : 'WebPage', '@id': `${abs(page.path)}#webpage`, url: abs(page.path), name: page.title, description: page.description, inLanguage: 'en', isPartOf: { '@id': `${abs('/')}#website` }, about: { '@id': ORG } }];
  if (page.product) {
    const p = PRODUCTS[page.product];
    graph.push({ '@type': 'Service', name: p.name, serviceType: p.descriptor, description: p.summary, url: p.url || abs(p.path), provider: { '@id': ORG }, areaServed: { '@type': 'Country', name: 'India' } });
    graph.push(crumbs([['Home', '/'], [p.name, p.path]]));
  } else if (page.kind === 'company') {
    graph.push({ '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
    graph.push(crumbs([['Home', '/'], ['Company', page.path]]));
  } else if (page.kind !== 'home') graph.push(crumbs([['Home', '/'], [page.title.replace(/ \| AIEVOLLVE$/, ''), page.path]]));
  return { '@context': 'https://schema.org', '@graph': graph };
}

// Plain-text versions for AI assistants.
const li = (items: string[]) => items.map((i) => `- ${i}`).join('\n');
const mdPath = (path: string) => (path === '/' ? '/index.md' : `${path}.md`);
const productMd = (id: ProductId) => { const p = PRODUCTS[id]; return `# ${p.name}: ${p.descriptor}\n\n${p.line}\n\n${p.summary}\n\n- **Stage:** ${p.stage}\n- **Made by:** ${SITE.name}${p.url ? `\n- **Website:** ${p.url}` : ''}\n\n## How it works\n\n${p.flow.map((f, i) => `${i + 1}. **${f.label}: ${f.title}.** ${f.body}`).join('\n')}\n\n## What it offers\n\n${p.points.map((x) => `- **${x.title}.** ${x.body}`).join('\n')}\n\n## Services\n\n${SERVICES.map((v) => `- **${v.name}:** ${v.covers.join(', ')}.`).join('\n')}`; };
const facts = () => li([
  `**What it is:** ${SITE.name} is a product company based in India. It builds software that takes real-world work from request to done.`,
  ...PRODUCT_LIST.map((p) => `**${p.name}** (${p.descriptor}): ${p.line} Stage: ${p.stage}.`),
  `**Products:** StepFix is the only product today.`,
  `**Stage:** early. No customer numbers, revenue or ratings are published, and none should be assumed.`,
]);
export function markdownFor(page: Page): string {
  const head = `> Source: ${abs(page.path)}\n\n`;
  if (page.kind === 'home') return `${head}# ${SITE.name}\n\n${COPY.hero.body}\n\n## At a glance\n\n${facts()}\n\n## ${COPY.thesis.title}\n\n${COPY.thesis.body.join('\n\n')}\n\n## Product\n\n${PRODUCT_LIST.map((p) => `### ${p.name}: ${p.descriptor}\n\n${p.summary}\n\nStage: ${p.stage}. More: ${abs(p.path)}`).join('\n\n')}\n\n## ${COPY.principles.title}\n\n${PRINCIPLES.map((x, i) => `${i + 1}. **${x.title}.** ${x.body}`).join('\n')}\n\n## ${COPY.vision.title} ${COPY.vision.tail}\n\n${COPY.vision.body.join('\n\n')}\n\n${COPY.vision.note}\n`;
  if (page.product) return `${head}${productMd(page.product)}\n`;
  if (page.kind === 'about') {
    const a = COPY.about;
    return `${head}# ${a.title}\n\n${a.lead}\n\n## ${a.story.title}\n\n${COPY.thesis.body.join('\n\n')}\n\n## ${a.stand.title}\n\n${li(a.stand.items.map((x) => `**${x.label}: ${x.title}.** ${x.body}`))}\n\n## ${a.path.title}\n\n${li(a.path.steps.map((x) => `**${x.label}: ${x.title}.** ${x.body}`))}\n\n## ${a.different.title}\n\n${li(a.different.items.map((x) => `**${x.title}.** ${x.body}`))}\n`;
  }
  if (page.kind === 'founders') {
    const f = COPY.founders;
    return `${head}# ${f.title}\n\n${f.lead}\n\n${FOUNDERS.map((x) => `## ${x.name}, ${x.role}\n\n${x.bio}${x.quote ? `\n\n> ${x.quote}` : ''}${x.focus.length ? `\n\n${f.focus}:\n\n${li(x.focus)}` : ''}${x.said.length ? `\n\n${f.said}:\n\n${li(x.said.map((q) => `"${q}"`))}` : ''}`).join('\n\n')}\n\n## ${f.letter.title}\n\n${f.letter.body.join('\n\n')}\n\n## ${f.shared.title}\n\n${li(PRINCIPLES.map((x) => `**${x.title}.** ${x.body}`))}\n`;
  }
  if (page.kind === 'company') return `${head}# ${COPY.company.title}\n\n${COPY.company.lead}\n\n${COPY.company.blocks.map((b) => `## ${b.title}\n\n${b.body}`).join('\n\n')}${FOUNDERS.length ? `\n\n## ${COPY.company.founder.eyebrow}\n\n${FOUNDERS.map((f) => `- **${f.name}**, ${f.role}.${f.bio ? ` ${f.bio}` : ''}${f.linkedin ? ` ${f.linkedin}` : ''}`).join('\n')}` : ''}\n\n## ${COPY.principles.title}\n\n${PRINCIPLES.map((x, i) => `${i + 1}. **${x.title}.** ${x.body}`).join('\n')}\n\n## ${COPY.company.status.title}\n\n**${COPY.company.status.built}:**\n${li(STATUS.built)}\n\n**${COPY.company.status.next}:**\n${li(STATUS.next)}\n\n## ${COPY.company.faq.title}\n\n${FAQ.map(([q, a]) => `**${q}** ${a}`).join('\n\n')}\n\n## ${COPY.company.join.title}\n\n${COPY.company.join.body}\n`;
  if (page.kind === 'contact') return `${head}# ${COPY.contact.title}\n\n${[SITE.email ? `Email: ${SITE.email}` : '', SITE.whatsapp ? `WhatsApp: ${prettyPhone(SITE.whatsapp)}` : '', SITE.phone ? `Phone: ${prettyPhone(SITE.phone)}` : ''].filter(Boolean).join('\n') || COPY.contact.none}\n\n${COPY.contact.reasons.map((r) => `- **${r.title}.** ${r.body}`).join('\n')}\n`;
  const doc = LEGAL[page.legal!];
  return `${head}# ${doc.title}\n\nLast updated: ${SITE.legalUpdated}\n\n${doc.intro}\n\n${doc.blocks.map(([h, items]) => `## ${h}\n\n${li(items)}`).join('\n\n')}\n`;
}
export const markdownFiles = () => PAGES.map((p) => ({ file: mdPath(p.path), body: markdownFor(p) }));
export const llmsTxt = () => `# ${SITE.name}\n\n> ${SITE.name} is a product company based in India that builds software which carries real-world work from request to done. Its product is StepFix: on-demand home services (plumber, electrician, car mechanic, washroom cleaning) in India.\n\n${facts()}\n\nThe links below are Markdown versions of each page.\n\n## Pages\n\n${PAGES.map((p) => `- [${p.title.replace(/ \| AIEVOLLVE$/, '')}](${abs(mdPath(p.path))}): ${p.description}`).join('\n')}\n\n## Optional\n\n- [Everything in one file](${abs('/llms-full.txt')}): all pages above joined together.\n`;
export const llmsFull = () => `# ${SITE.name}: full site content\n\n${PAGES.map(markdownFor).join('\n\n---\n\n')}`;
