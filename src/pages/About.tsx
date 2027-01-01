import { ArrowRight, BadgeIndianRupee, Compass, Flag, Handshake, Languages, Layers, Quote, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Backdrop, Cta, Explore, Eyebrow, Face, IconTile, Section } from '../components/ui';
import { COPY, FACTS, FOUNDERS } from '../lib/site';

const STAND_ICONS = [Flag, Compass, Handshake];
const HABIT_ICONS = [Layers, ShieldCheck, BadgeIndianRupee, Languages];

export default function About() {
  const a = COPY.about;
  return (
    <>
      <section className="hero short">
        <Backdrop src="/images/city.jpg" position="center 60%" />
        <div className="wrap hero-in">
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <h1 className="lines"><span><i>{a.title}</i></span></h1>
          <p className="rise d2">{a.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap story">
          <div className="reveal">
            <Eyebrow>{a.story.eyebrow}</Eyebrow>
            <h2>{a.story.title}</h2>
            {COPY.thesis.body.map((p) => <p key={p}>{p}</p>)}
          </div>
          <figure className="story-pic reveal" style={{ transitionDelay: '90ms' }}>
            <img src="/images/hero.jpg" alt="Sunrise over the Earth, seen from orbit" loading="lazy" decoding="async" />
            <figcaption>{a.story.caption}</figcaption>
          </figure>
        </div>
      </section>

      <Section eyebrow={a.stand.eyebrow} title={a.stand.title} className="alt">
        <ul className="points three stand">{a.stand.items.map((x, i) => <li key={x.label} className="reveal glow" style={{ transitionDelay: `${i * 80}ms` }}><IconTile icon={STAND_ICONS[i]} /><em>{x.label}</em><h3>{x.title}</h3><p>{x.body}</p></li>)}</ul>
      </Section>

      <Section eyebrow={a.path.eyebrow} title={a.path.title}>
        <ol className="path">{a.path.steps.map((s, i) => <li key={s.label} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}><span className="dot" aria-hidden="true">{i + 1}</span><em>{s.label}</em><h3>{s.title}</h3><p>{s.body}</p></li>)}</ol>
      </Section>

      <Section eyebrow={a.different.eyebrow} title={a.different.title} className="alt">
        <ul className="points two">{a.different.items.map((x, i) => <li key={x.title} className="reveal glow" style={{ transitionDelay: `${(i % 2) * 80}ms` }}><IconTile icon={HABIT_ICONS[i]} /><h3>{x.title}</h3><p>{x.body}</p></li>)}</ul>
        <ul className="facts">{FACTS.map(([n, label], i) => <li key={label} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}><b>{n}</b><span>{label}</span></li>)}</ul>
      </Section>

      {FOUNDERS.length ? (
        <Section eyebrow={a.founders.eyebrow} title={a.founders.title}>
          <div className="voices">
            {FOUNDERS.map((f, i) => (
              <figure key={f.name} className="voice reveal glow" style={{ transitionDelay: `${i * 90}ms` }}>
                <Quote size={26} aria-hidden="true" />
                {f.quote ? <blockquote>{f.quote}</blockquote> : <blockquote>{f.bio}</blockquote>}
                <figcaption><Face name={f.name} photo={f.photo} /><span><b>{f.name}</b><em>{f.role}</em></span></figcaption>
              </figure>
            ))}
          </div>
          <p className="more reveal"><Link className="btn ghost" to="/founders">{a.founders.link}<ArrowRight size={18} aria-hidden="true" /></Link></p>
        </Section>
      ) : null}

      <Section eyebrow={a.more.eyebrow} title={a.more.title} className="alt"><Explore items={a.more.items} /></Section>

      <Cta title={a.join.title} body={a.join.body} button={COPY.cta.button} />
    </>
  );
}
