import { ArrowRight, ArrowUpRight, Building2, Check, Clock, Handshake, LifeBuoy, Lock, Mail, MapPin, MessageCircle, MessagesSquare, Phone, Plus, Rocket, TrendingUp } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Backdrop, Explore, Eyebrow, Face, IconTile, Section } from '../components/ui';
import { COPY, FAQ, FOUNDERS, SITE, canReach, mailto, prettyPhone, socialName, whatsappLink } from '../lib/site';

type Sent = 'no' | 'sending' | 'sent' | 'opened';

/**
 * One short form. With a form service set in .env the message is delivered from this page; without one the
 * visitor's own email (or WhatsApp) app opens with everything filled in, so the form never goes nowhere.
 */
const REASON_ICONS = [Building2, Handshake, TrendingUp, MessagesSquare];
const KNOW_ICONS = [MapPin, Rocket, LifeBuoy, Lock];

function Form({ topic, setTopic }: { topic: number; setTopic: (n: number) => void }) {
  const f = COPY.contact.form;
  const reasons = COPY.contact.reasons;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [trap, setTrap] = useState('');
  const [error, setError] = useState('');
  const [state, setState] = useState<Sent>('no');
  const ownApp = !SITE.formUrl;
  const opened = useRef(Date.now());
  const lastSent = useRef(0);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError(f.needName);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return setError(f.needEmail);
    if (message.trim().length < 10) return setError(f.needMessage);
    setError('');
    const subject = reasons[topic].subject;
    const text = `${message.trim()}\n\n${name.trim()}\n${email.trim()}`;
    if (ownApp) {
      window.location.href = SITE.email ? mailto(subject, text) : whatsappLink(`${subject}\n\n${text}`);
      return setState('opened');
    }
    if (trap) return setState('sent'); // A field people cannot see was filled in: a robot. Say thanks and send nothing.
    if (Date.now() - opened.current < 3000) return setState('sent'); // Nobody fills a form in under three seconds: a robot.
    if (Date.now() - lastSent.current < 30000) return setError(f.failed); // One message every half minute, so the form cannot be used to flood us.
    lastSent.current = Date.now();
    setState('sending');
    try {
      const res = await fetch(SITE.formUrl, {
        method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...(SITE.formKey ? { access_key: SITE.formKey } : {}), subject: `${subject} (${SITE.name} website)`, name: name.trim(), email: email.trim(), topic: reasons[topic].title, message: message.trim() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
    } catch { setState('no'); setError(f.failed); }
  };

  if (state === 'sent' || state === 'opened') {
    return (
      <div className="form done" role="status">
        <span className="tick"><Check size={22} aria-hidden="true" /></span>
        <h2>{state === 'sent' ? f.sentTitle : f.openedTitle}</h2>
        <p>{state === 'sent' ? f.sentBody : f.openedBody}</p>
        <button type="button" className="btn ghost" onClick={() => { if (state === 'sent') setMessage(''); setState('no'); }}>{f.again}</button>
      </div>
    );
  }
  return (
    <form id="write" className="form" onSubmit={submit} noValidate>
      <h2>{f.title}</h2>
      <div className="pair">
        <label><span>{f.name}</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} required /></label>
        <label><span>{f.email}</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" maxLength={120} required /></label>
      </div>
      <fieldset>
        <legend>{f.topic}</legend>
        <div className="chips">{reasons.map((r, i) => <button key={r.title} type="button" className={i === topic ? 'on' : ''} aria-pressed={i === topic} onClick={() => setTopic(i)}>{r.title}</button>)}</div>
        <p className="hint">{reasons[topic].body} <span>Helpful to include: {COPY.contact.include[topic].toLowerCase()}.</span></p>
      </fieldset>
      <label><span>{f.message}</span><textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} maxLength={2000} placeholder={f.messageHint} required /></label>
      <label className="trap" aria-hidden="true"><span>Website</span><input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
      {error ? <p className="err" role="alert">{error}</p> : null}
      <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? f.sending : ownApp ? (SITE.email ? f.viaEmail : f.viaWhatsapp) : f.send}{state === 'sending' ? null : <ArrowRight size={18} aria-hidden="true" />}</button>
      <p className="note">{ownApp ? f.noteOwnApp : f.noteService}</p>
    </form>
  );
}

export default function Contact() {
  const c = COPY.contact;
  const d = c.direct;
  const [topic, setTopic] = useState(0);
  const choose = (i: number) => { setTopic(i); document.getElementById('write')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const ways = [
    SITE.email ? { icon: <Mail size={19} aria-hidden="true" />, label: d.email, value: SITE.email, href: mailto('Hello AIEVOLLVE') } : null,
    SITE.whatsapp ? { icon: <MessageCircle size={19} aria-hidden="true" />, label: d.whatsapp, value: prettyPhone(SITE.whatsapp), href: whatsappLink(), out: true } : null,
    SITE.phone ? { icon: <Phone size={19} aria-hidden="true" />, label: d.phone, value: prettyPhone(SITE.phone), href: `tel:+${SITE.phone}` } : null,
  ].filter((x): x is NonNullable<typeof x> => Boolean(x));
  return (
    <>
      <section className="hero short contact-hero">
        <Backdrop src="/images/hero.jpg" position="center 62%" />
        <div className="wrap hero-in">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="lines"><span><i>{c.title}</i></span></h1>
          <p className="rise d2">{canReach ? c.body : c.none}</p>
          {canReach ? <ul className="badges rise d2"><li><Mail size={16} aria-hidden="true" />We reply by email</li><li><Clock size={16} aria-hidden="true" />A few lines are enough</li><li><MapPin size={16} aria-hidden="true" />Based in India</li></ul> : null}
        </div>
      </section>

      {canReach ? (
        <>
          <Section eyebrow={c.pick.eyebrow} title={c.pick.title} body={c.pick.body} className="tight">
            <ul className="reasons">
              {c.reasons.map((r, i) => (
                <li key={r.title} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                  <button type="button" className={`glow${i === topic ? ' on' : ''}`} aria-pressed={i === topic} onClick={() => choose(i)}>
                    <IconTile icon={REASON_ICONS[i]} />
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                    <span>{c.pick.action}<ArrowRight size={16} aria-hidden="true" /></span>
                  </button>
                </li>
              ))}
            </ul>
          </Section>

          <section className="section alt contact-page">
            <div className="wrap">
              <div className="contact-grid reveal">
                <Form topic={topic} setTopic={setTopic} />
                <div className="side">
                  <aside className="direct">
                    <h2>{d.title}</h2>
                    <ul>
                      {ways.map((w) => <li key={w.label}><a className="glow" href={w.href} {...(w.out ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{w.icon}<span><em>{w.label}</em><b>{w.value}</b></span><ArrowUpRight size={16} aria-hidden="true" /></a></li>)}
                      {SITE.address ? <li><div><MapPin size={19} aria-hidden="true" /><span><em>{d.address}</em><b>{SITE.address}</b></span></div></li> : null}
                    </ul>
                    {SITE.social.length ? <div className="follow"><h3>{d.follow}</h3><p>{SITE.social.map((x) => <a key={x} href={x} target="_blank" rel="noopener noreferrer">{socialName(x)}<ArrowUpRight size={14} aria-hidden="true" /></a>)}</p></div> : null}
                  </aside>
                  <aside className="direct next">
                    <h2>{c.next.title}</h2>
                    <ol>{c.next.steps.map(([t, b], i) => <li key={t}><i aria-hidden="true">{i + 1}</i><span><b>{t}</b><em>{b}</em></span></li>)}</ol>
                  </aside>
                  {FOUNDERS.length ? (
                    <Link to="/founders" className="direct people glow">
                      <span className="faces">{FOUNDERS.map((f) => <Face key={f.name} name={f.name} photo={f.photo} />)}</span>
                      <span><b>{FOUNDERS.map((f) => f.name.split(' ')[0]).join(' and ')}</b><em>The founders read what you send.</em></span>
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </section>

          <Section eyebrow={c.know.eyebrow} title={c.know.title}>
            <ul className="points two">{c.know.items.map((x, i) => <li key={x.title} className="reveal glow" style={{ transitionDelay: `${(i % 2) * 80}ms` }}><IconTile icon={KNOW_ICONS[i]} /><h3>{x.title}</h3><p>{x.body}</p></li>)}</ul>
          </Section>

          <Section eyebrow={c.faq.eyebrow} title={c.faq.title} className="alt">
            <div className="faq">{FAQ.slice(1, 6).map(([q, a]) => <details key={q} className="reveal"><summary>{q}<Plus size={18} aria-hidden="true" /></summary><p>{a}</p></details>)}</div>
            <p className="more reveal"><Link className="btn ghost" to="/company#faq">{c.faq.more}<ArrowRight size={18} aria-hidden="true" /></Link></p>
          </Section>

          <Section eyebrow={c.explore.eyebrow} title={c.explore.title}><Explore items={c.explore.items} /></Section>
        </>
      ) : null}
    </>
  );
}
