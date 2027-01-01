import { ArrowUpRight, Check, Quote } from 'lucide-react';
import { Backdrop, Cta, Eyebrow, Face, IconTile, PRINCIPLE_ICONS, Section } from '../components/ui';
import { COPY, FOUNDERS, PRINCIPLES } from '../lib/site';

export default function Founders() {
  const c = COPY.founders;
  return (
    <>
      <section className="hero short">
        <Backdrop src="/images/delhi.jpg" position="center 35%" />
        <div className="wrap hero-in">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="lines"><span><i>{c.title}</i></span></h1>
          <p className="rise d2">{c.lead}</p>
          <ul className="who rise d2">{FOUNDERS.map((f) => <li key={f.name}><a href={`#${f.name.toLowerCase().replace(/[^a-z]+/g, '-')}`}><Face name={f.name} photo={f.photo} /><span><b>{f.name}</b><em>{f.role}</em></span></a></li>)}</ul>
        </div>
      </section>

      {FOUNDERS.map((f, i) => (
        <section key={f.name} id={f.name.toLowerCase().replace(/[^a-z]+/g, '-')} className={`section profile${i % 2 ? ' alt flip' : ''}`}>
          <div className="wrap profile-in">
            <aside className="card reveal">
              <Face name={f.name} photo={f.photo} big />
              <h2>{f.name}</h2>
              <span className="role">{f.role}</span>
              {f.bio ? <p>{f.bio}</p> : null}
              {f.focus.length ? <><h3>{c.focus}</h3><ul>{f.focus.map((x) => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}</ul></> : null}
              {f.linkedin ? <a className="btn ghost sm" href={f.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<ArrowUpRight size={15} aria-hidden="true" /></a> : null}
            </aside>
            <div className="words">
              {f.quote ? <figure className="lead-quote reveal"><Quote size={34} aria-hidden="true" /><blockquote>{f.quote}</blockquote><figcaption>{f.name}, {f.role}</figcaption></figure> : null}
              {f.said.length ? (
                <>
                  <h3 className="reveal">{c.said}</h3>
                  <ul className="said">{f.said.map((q, n) => <li key={q} className="reveal glow" style={{ transitionDelay: `${n * 70}ms` }}><blockquote>{q}</blockquote></li>)}</ul>
                </>
              ) : null}
            </div>
          </div>
        </section>
      ))}

      <section className="section letter-sec">
        <div className="wrap">
          <article className="letter reveal">
            <Eyebrow>{c.letter.eyebrow}</Eyebrow>
            <h2>{c.letter.title}</h2>
            {c.letter.body.map((p) => <p key={p}>{p}</p>)}
            <footer>{FOUNDERS.map((f) => <span key={f.name}><Face name={f.name} photo={f.photo} /><span><b>{f.name}</b><em>{f.role}</em></span></span>)}</footer>
          </article>
        </div>
      </section>

      <Section eyebrow={c.shared.eyebrow} title={c.shared.title} className="alt">
        <ol className="principles">{PRINCIPLES.map((p, i) => <li key={p.title} className="reveal glow" style={{ transitionDelay: `${(i % 3) * 80}ms` }}><IconTile icon={PRINCIPLE_ICONS[i]} /><h3>{p.title}</h3><p>{p.body}</p></li>)}</ol>
      </Section>

      <Cta title={c.join.title} body={c.join.body} button={COPY.cta.button} />
    </>
  );
}
