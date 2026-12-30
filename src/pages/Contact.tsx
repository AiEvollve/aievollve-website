import { ArrowUpRight, Mail } from 'lucide-react';
import { Eyebrow } from '../components/ui';
import { COPY, SITE, mailto } from '../lib/site';

export default function Contact() {
  const c = COPY.contact;
  return (
    <section className="page-hero contact-page">
      <span className="bloom" aria-hidden="true" />
      <div className="wrap">
        <div className="narrow rise">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1>{c.title}</h1>
          <p>{SITE.email ? c.body : c.none}</p>
          {SITE.email ? <a className="mail" href={mailto('Hello AIEVOLLVE')}><Mail size={20} aria-hidden="true" />{SITE.email}</a> : null}
        </div>
        <ul className="reasons">
          {c.reasons.map((r, i) => {
            const inner = <><span>0{i + 1}</span><h2>{r.title}</h2><p>{r.body}</p>{SITE.email ? <em>Write to us<ArrowUpRight size={16} aria-hidden="true" /></em> : null}</>;
            return <li key={r.title} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>{SITE.email ? <a className="glow" href={mailto(r.subject)}>{inner}</a> : <div className="glow">{inner}</div>}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}
