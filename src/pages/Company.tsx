import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Backdrop, Cta, Eyebrow, Section, Stage } from '../components/ui';
import { COPY, PRINCIPLES, PRODUCT_LIST } from '../lib/site';

export default function Company() {
  const c = COPY.company;
  return (
    <>
      <section className="hero short">
        <Backdrop src="/images/city.jpg" position="center 35%" />
        <div className="wrap hero-in">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="lines"><span><i>{c.title}</i></span></h1>
          <p className="rise d2">{c.lead}</p>
        </div>
      </section>

      <Section>
        <ul className="points three">{c.blocks.map((b, i) => <li key={b.title} className="reveal glow" style={{ transitionDelay: `${i * 80}ms` }}><span>0{i + 1}</span><h3>{b.title}</h3><p>{b.body}</p></li>)}</ul>
      </Section>

      <Section eyebrow={COPY.products.eyebrow} title={COPY.products.title} className="alt">
        <div className="rows">
          {PRODUCT_LIST.map((p) => (
            <Link key={p.id} to={p.path} className="rowlink reveal glow" style={{ ['--c' as string]: p.accent }}>
              <span><b>{p.name}</b><em>{p.descriptor}</em></span>
              <p>{p.line}</p>
              <Stage color={p.accent}>{p.stage}</Stage>
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow={COPY.principles.eyebrow} title={COPY.principles.title}>
        <ol className="principles">{PRINCIPLES.map((p, i) => <li key={p.title} className="reveal glow" style={{ transitionDelay: `${(i % 3) * 80}ms` }}><span>0{i + 1}</span><h3>{p.title}</h3><p>{p.body}</p></li>)}</ol>
      </Section>

      <Cta title={c.join.title} body={c.join.body} button={COPY.cta.button} />
    </>
  );
}
