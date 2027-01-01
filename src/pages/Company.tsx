import { ArrowRight, ArrowUpRight, Boxes, Check, CircleDashed, Layers, Plus, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Backdrop, Cta, Face, Eyebrow, IconTile, PRINCIPLE_ICONS, Section, Stage } from '../components/ui';

const BLOCK_ICONS = [Boxes, Layers, Sprout];
import { COPY, FACTS, FAQ, FOUNDERS, PRINCIPLES, PRODUCT_LIST, STATUS } from '../lib/site';

export default function Company() {
  const c = COPY.company;
  return (
    <>
      <section className="hero short">
        <Backdrop src="/images/delhi.jpg" position="center 70%" />
        <div className="wrap hero-in">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="lines"><span><i>{c.title}</i></span></h1>
          <p className="rise d2">{c.lead}</p>
        </div>
      </section>

      <Section>
        <ul className="points three">{c.blocks.map((b, i) => <li key={b.title} className="reveal glow" style={{ transitionDelay: `${i * 80}ms` }}><IconTile icon={BLOCK_ICONS[i % BLOCK_ICONS.length]} /><h3>{b.title}</h3><p>{b.body}</p></li>)}</ul>
      </Section>

      <Section eyebrow={c.facts.eyebrow} title={c.facts.title} className="alt">
        <ul className="facts">{FACTS.map(([n, label], i) => <li key={label} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}><b>{n}</b><span>{label}</span></li>)}</ul>
        <p className="faint facts-note reveal">{c.facts.note}</p>
      </Section>

      <Section eyebrow={COPY.products.eyebrow} title={COPY.products.title}>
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

      <Section eyebrow={c.status.eyebrow} title={c.status.title} className="alt">
        <div className="status">
          <div className="reveal glow"><h3><Check size={18} aria-hidden="true" />{c.status.built}</h3><ul>{STATUS.built.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="reveal glow next" style={{ transitionDelay: '90ms' }}><h3><CircleDashed size={18} aria-hidden="true" />{c.status.next}</h3><ul>{STATUS.next.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </Section>

      {FOUNDERS.length ? (
        <Section id="founders" eyebrow={c.founder.eyebrow} title={c.founder.title}>
          <div className={`founders${FOUNDERS.length === 1 ? ' one' : ''}`}>
            {FOUNDERS.map((f, i) => (
              <article key={f.name} className="founder reveal glow" style={{ transitionDelay: `${i * 90}ms` }}>
                <Face name={f.name} photo={f.photo} />
                <div>
                  <h3>{f.name}</h3>
                  <span className="role">{f.role}</span>
                  {f.bio ? <p>{f.bio}</p> : null}
                  {f.linkedin ? <a href={f.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<ArrowUpRight size={15} aria-hidden="true" /></a> : null}
                </div>
              </article>
            ))}
          </div>
          <p className="more reveal"><Link className="btn ghost" to="/founders">{COPY.about.founders.link}<ArrowRight size={18} aria-hidden="true" /></Link></p>
        </Section>
      ) : null}

      <Section eyebrow={COPY.principles.eyebrow} title={COPY.principles.title} className="alt">
        <ol className="principles">{PRINCIPLES.map((p, i) => <li key={p.title} className="reveal glow" style={{ transitionDelay: `${(i % 3) * 80}ms` }}><IconTile icon={PRINCIPLE_ICONS[i]} /><h3>{p.title}</h3><p>{p.body}</p></li>)}</ol>
      </Section>

      <Section id="faq" eyebrow={c.faq.eyebrow} title={c.faq.title}>
        <div className="faq">{FAQ.map(([q, a]) => <details key={q} className="reveal"><summary>{q}<Plus size={18} aria-hidden="true" /></summary><p>{a}</p></details>)}</div>
      </Section>

      <Cta title={c.join.title} body={c.join.body} button={COPY.cta.button} />
    </>
  );
}
