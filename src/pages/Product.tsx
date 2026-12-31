import { ArrowRight, ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Cta, Eyebrow, Flow, NotFound, Photo, ProductArt, Section, Stage } from '../components/ui';
import { COPY, LANGUAGES, PRODUCTS, SAFETY, SERVICES, type ProductId } from '../lib/site';

const GALLERY = [
  { src: '/images/electrician.jpg', alt: 'An electrician repairing a wall switch', label: 'Electrical' },
  { src: '/images/door.jpg', alt: 'A customer opening her door to a service professional', label: 'At your door' },
  { src: '/images/partner.jpg', alt: 'A service professional with his tool bag and scooter', label: 'For professionals' },
  { src: '/images/sofa.jpg', alt: 'A customer booking a service from her sofa', label: 'Booked in a minute' },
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
        <ul className="points">{p.points.map((x, i) => <li key={x.title} className="reveal glow" style={{ transitionDelay: `${(i % 3) * 80}ms` }}><span>0{i + 1}</span><h3>{x.title}</h3><p>{x.body}</p></li>)}</ul>
      </Section>

      <Section id="services" eyebrow="Services" title="Four services, each with a fixed visit charge." body="The app shows the visit charge before booking. Repair work is quoted on the spot and starts only after the customer approves it.">
        <ul className="services">{SERVICES.map((v, i) => <li key={v.name} className="reveal glow" style={{ transitionDelay: `${i * 70}ms` }}><h3>{v.name}</h3><ul>{v.covers.map((x) => <li key={x}><Check size={14} aria-hidden="true" />{x}</li>)}</ul></li>)}</ul>
      </Section>

      <Section id="safety" eyebrow="Safety" title="Built so both sides can trust the visit." className="alt">
        <ul className="points">{SAFETY.map((x, i) => <li key={x.title} className="reveal glow" style={{ transitionDelay: `${(i % 3) * 80}ms` }}><span>0{i + 1}</span><h3>{x.title}</h3><p>{x.body}</p></li>)}</ul>
      </Section>

      <Section id="languages" eyebrow="Languages" title="Thirteen languages, in both apps." body="A customer and a professional can each use the app in their own language.">
        <ul className="langs reveal">{LANGUAGES.map((l) => <li key={l}>{l}</li>)}</ul>
      </Section>

      <Section eyebrow="In pictures" className="alt" title="What it looks like." body="The phone screens on this page are from the StepFix apps. The photographs are AI-made illustrations and do not show real customers.">
        <div className="gallery">{GALLERY.map((g, i) => <div key={g.src} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}><Photo src={g.src} alt={g.alt} ratio="4 / 5" /><span>{g.label}</span></div>)}</div>
      </Section>

      <Cta title="Bring StepFix to your area." body="We talk to housing societies, partners and service professionals as StepFix opens area by area." button={COPY.cta.button} />
    </div>
  );
}
