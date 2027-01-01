import { ArrowRight, ArrowUpRight, Car, Check, ChevronRight, Droplets, FileCheck, Handshake, IdCard, KeyRound, Languages, LayoutGrid, Layers, LifeBuoy, MapPin, MessageCircle, ReceiptText, ShieldCheck, ShowerHead, Zap } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Cta, Eyebrow, Flow, IconTile, NotFound, ProductArt, Screens, Section, Stage, type Shot } from '../components/ui';
import { COPY, LANGUAGES, PRODUCTS, SAFETY, SERVICES, type ProductId } from '../lib/site';

/** Icons for the cards, in the same order as the lists in site.ts. */
const POINT_ICONS = [LayoutGrid, ShieldCheck, ReceiptText, Languages, Handshake, Layers];
const SERVICE_ICONS = [Droplets, Zap, Car, ShowerHead];
const SAFETY_ICONS = [IdCard, MapPin, KeyRound, FileCheck, MessageCircle, LifeBuoy];
const GALLERY: Shot[] = [
  { src: '/images/home.jpg', alt: 'StepFix app: the home screen with four services', label: 'Customer: home' },
  { src: '/images/accepted.jpg', alt: 'StepFix app: a professional has accepted the request', label: 'Customer: who is coming' },
  { src: '/images/tracking.jpg', alt: 'StepFix app: a professional on the way, shown on a live map', label: 'Customer: live map' },
  { src: '/images/quote.jpg', alt: 'StepFix app: a quote waiting for the customer to approve', label: 'Customer: the quote' },
  { src: '/images/p-home.jpg', alt: 'StepFix partner app: the home screen', label: 'Professional: home' },
  { src: '/images/p-offer.jpg', alt: 'StepFix partner app: a new job offer', label: 'Professional: job offer' },
  { src: '/images/p-riding.jpg', alt: 'StepFix partner app: directions to the customer', label: 'Professional: on the way' },
  { src: '/images/p-earnings.jpg', alt: 'StepFix partner app: earnings', label: 'Professional: earnings' },
];

/** The product page: what it is, how a job moves through it, what it offers and where it stands. */
export default function Product() {
  const { id } = useParams();
  const p = PRODUCTS[id as ProductId];
  if (!p) return <NotFound />;
  return (
    <div style={{ ['--c' as string]: p.accent }}>
      <section className="page-hero product-hero">
        <span className="bloom" aria-hidden="true" />
        <div className="wrap product-hero-grid">
          <div className="rise">
            <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{p.name}</span></nav>
            <Eyebrow>{p.descriptor}</Eyebrow>
            <h1><em>{p.name}.</em> {p.line}</h1>
            <p>{p.summary}</p>
            <div className="row">
              {p.url ? <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">Visit {p.name}<ArrowUpRight size={18} /></a> : <Link className="btn" to="/contact">Ask about {p.name}<ArrowRight size={18} /></Link>}
              <Stage color={p.accent}>{p.stage}</Stage>
            </div>
          </div>
          <ProductArt product={p} big />
        </div>
      </section>

      <Section eyebrow={COPY.how.eyebrow} title={COPY.how.title} body={COPY.how.body}>
        <Flow steps={p.flow} color={p.accent} />
      </Section>

      <Section eyebrow={p.audience} title={`What ${p.name} offers`} className="alt">
        <ul className="points">{p.points.map((x, i) => <li key={x.title} className="reveal glow" style={{ transitionDelay: `${(i % 3) * 80}ms` }}><IconTile icon={POINT_ICONS[i % POINT_ICONS.length]} /><h3>{x.title}</h3><p>{x.body}</p></li>)}</ul>
      </Section>

      <Section id="services" eyebrow="Services" title="Four services, each with a fixed visit charge." body="The app shows the visit charge before booking. Repair work is quoted on the spot and starts only after the customer approves it.">
        <ul className="services">{SERVICES.map((v, i) => <li key={v.name} className="reveal glow" style={{ transitionDelay: `${i * 70}ms` }}><header><IconTile icon={SERVICE_ICONS[i % SERVICE_ICONS.length]} /><h3>{v.name}</h3></header><ul>{v.covers.map((x) => <li key={x}><Check size={14} aria-hidden="true" />{x}</li>)}</ul></li>)}</ul>
      </Section>

      <Section id="safety" eyebrow="Safety" title="Built so both sides can trust the visit." className="alt">
        <ul className="points">{SAFETY.map((x, i) => <li key={x.title} className="reveal glow" style={{ transitionDelay: `${(i % 3) * 80}ms` }}><IconTile icon={SAFETY_ICONS[i % SAFETY_ICONS.length]} /><h3>{x.title}</h3><p>{x.body}</p></li>)}</ul>
      </Section>

      <Section id="languages" eyebrow="Languages" title="Thirteen languages, in both apps." body="A customer and a professional can each use the app in their own language.">
        <ul className="langs reveal">{LANGUAGES.map((l) => <li key={l}>{l}</li>)}</ul>
      </Section>

      <Section eyebrow="In pictures" className="alt" title="What it looks like." body="Every screen here is from the StepFix apps: four from the customer app and four from the app professionals use.">
        <Screens items={GALLERY} />
      </Section>

      <Cta title="Bring StepFix to your area." body="We talk to housing societies, partners and service professionals as StepFix opens area by area." button={COPY.cta.button} />
    </div>
  );
}
