import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Backdrop, Cta, Eyebrow, Flow, IconTile, Marquee, Mark, PRINCIPLE_ICONS, ProductArt, Screens, Section, Stage, type Shot } from '../components/ui';
import { COPY, PRINCIPLES, PRODUCTS, SITE } from '../lib/site';

const WORDS = ['Verified professionals', 'Live tracking', 'Clear prices', 'Thirteen languages', 'Approve before work starts', 'Private chat and calls', 'Fair earnings', 'Built in India'];
const RAIL = ['manual', 'assisted', 'autonomous'];
const SCREENS: Shot[] = [
  { src: '/images/home.jpg', alt: 'StepFix app: the home screen with four services', label: 'Pick a service' },
  { src: '/images/describe.jpg', alt: 'StepFix app: describing the problem', label: 'Say what is wrong' },
  { src: '/images/tracking.jpg', alt: 'StepFix app: a professional on the way, shown on a live map', label: 'Follow the visit live' },
  { src: '/images/quote.jpg', alt: 'StepFix app: a quote waiting for the customer to approve', label: 'Approve the price first' },
];

export default function Home() {
  const { hero, thesis, products, how, principles, vision, cta } = COPY;
  const p = PRODUCTS.stepfix;
  return (
    <>
      <section className="hero">
        <Backdrop src="/images/hero.jpg" large="/images/hero-4k.jpg" full strength={0.06} position="center 30%" />
        <div className="wrap hero-in">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="lines"><span><i>{hero.title[0]}</i></span><span><i><em>{hero.title[1]}</em></i></span></h1>
          <p className="rise d2">{hero.body}</p>
          <div className="row rise d3">
            <Link className="btn" to={p.path}>{hero.primary}<ArrowRight size={18} /></Link>
            <Link className="btn ghost" to="/contact">{hero.secondary}</Link>
          </div>
          <div className="rail rise d4" aria-hidden="true">
            <span className="rail-line"><i /></span>
            <ul>{hero.rail.map(([label, line], i) => <li key={label} className={RAIL[i]}><b>{label}</b><span>{line}</span></li>)}</ul>
          </div>
        </div>
      </section>
      <Marquee items={WORDS} />

      <section className="section" id="idea">
        <div className="wrap split">
          <header className="sec-head reveal"><Eyebrow>{thesis.eyebrow}</Eyebrow><h2>{thesis.title}</h2>
            <div className="gap" aria-hidden="true">
              <span className="sys">A problem</span>
              <span className="between"><i /><i /><i /><b>the work in between</b></span>
              <span className="sys">Fixed</span>
            </div>
          </header>
          <div className="prose reveal">{thesis.body.map((t, i) => <p key={i} className={i === thesis.body.length - 1 ? 'strong' : ''}>{t}</p>)}</div>
        </div>
      </section>

      <Section id="products" eyebrow={products.eyebrow} title={products.title} body={products.body} className="alt">
        <article className="feature reveal glow" style={{ ['--c' as string]: p.accent }}>
          <div className="feature-body">
            <Stage color={p.accent}>{p.stage}</Stage>
            <h3><Link to={p.path}>{p.name}</Link></h3>
            <span className="descriptor">{p.descriptor} · {p.audience}</span>
            <p>{p.summary}</p>
            <ul className="ticks">{p.points.slice(0, 4).map((x) => <li key={x.title}><Check size={15} aria-hidden="true" />{x.title}</li>)}</ul>
            <span className="btn">Explore {p.name}<ArrowRight size={18} aria-hidden="true" /></span>
          </div>
          <ProductArt product={p} big />
        </article>
        <Screens items={SCREENS} />
      </Section>

      <Section id="how" eyebrow={how.eyebrow} title={how.title} body={how.body}>
        <Flow steps={p.flow} color={p.accent} />
      </Section>

      <Section id="principles" eyebrow={principles.eyebrow} title={principles.title} className="alt">
        <ol className="principles">
          {PRINCIPLES.map((x, i) => <li key={x.title} className="reveal glow" style={{ transitionDelay: `${(i % 3) * 80}ms` }}><IconTile icon={PRINCIPLE_ICONS[i]} /><h3>{x.title}</h3><p>{x.body}</p></li>)}
        </ol>
      </Section>

      <section className="section" id="vision">
        <div className="wrap split">
          <div className="reveal">
            <header className="sec-head"><Eyebrow>{vision.eyebrow}</Eyebrow><h2>{vision.title}<span className="dim"> {vision.tail}</span></h2></header>
            <div className="prose">{vision.body.map((t, i) => <p key={i}>{t}</p>)}<p className="aside">{vision.note}</p></div>
          </div>
          <ul className="tree reveal" aria-label="The company and its product">
            <li className="root"><Mark size={34} live /><div><b>{SITE.name}</b><span>{SITE.category}</span></div></li>
            <li style={{ ['--c' as string]: p.accent }}><img className="app-icon" src="/images/stepfix-icon.png" alt="StepFix app icon" width={40} height={40} loading="lazy" decoding="async" /><div><b><Link to={p.path}>{p.name}</Link></b><span>{p.descriptor}</span></div></li>
            <li className="open"><i /><div><b>What comes next</b><span>Named when there is something built, not before</span></div></li>
          </ul>
        </div>
      </section>

      <Cta title={cta.title} body={cta.body} button={cta.button} />
    </>
  );
}
