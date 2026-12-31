import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Eyebrow } from '../components/ui';
import { COPY, SITE, canReach, mailto, prettyPhone, socialName, whatsappLink } from '../lib/site';

type Sent = 'no' | 'sending' | 'sent' | 'opened';

/**
 * One short form. With a form service set in .env the message is delivered from this page; without one the
 * visitor's own email (or WhatsApp) app opens with everything filled in, so the form never goes nowhere.
 */
function Form() {
  const f = COPY.contact.form;
  const reasons = COPY.contact.reasons;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(0);
  const [message, setMessage] = useState('');
  const [trap, setTrap] = useState('');
  const [error, setError] = useState('');
  const [state, setState] = useState<Sent>('no');
  const ownApp = !SITE.formUrl;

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
    setState('sending');
    try {
      const res = await fetch(SITE.formUrl, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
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
    <form className="form" onSubmit={submit} noValidate>
      <h2>{f.title}</h2>
      <div className="pair">
        <label><span>{f.name}</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} required /></label>
        <label><span>{f.email}</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" maxLength={120} required /></label>
      </div>
      <fieldset>
        <legend>{f.topic}</legend>
        <div className="chips">{reasons.map((r, i) => <button key={r.title} type="button" className={i === topic ? 'on' : ''} aria-pressed={i === topic} onClick={() => setTopic(i)}>{r.title}</button>)}</div>
        <p className="hint">{reasons[topic].body}</p>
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
  const ways = [
    SITE.email ? { icon: <Mail size={19} aria-hidden="true" />, label: d.email, value: SITE.email, href: mailto('Hello AIEVOLLVE') } : null,
    SITE.whatsapp ? { icon: <MessageCircle size={19} aria-hidden="true" />, label: d.whatsapp, value: prettyPhone(SITE.whatsapp), href: whatsappLink(), out: true } : null,
    SITE.phone ? { icon: <Phone size={19} aria-hidden="true" />, label: d.phone, value: prettyPhone(SITE.phone), href: `tel:+${SITE.phone}` } : null,
  ].filter((x): x is NonNullable<typeof x> => Boolean(x));
  return (
    <section className="page-hero contact-page">
      <span className="bloom" aria-hidden="true" />
      <div className="wrap">
        <div className="narrow rise">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1>{c.title}</h1>
          <p>{canReach ? c.body : c.none}</p>
        </div>
        {canReach ? (
          <div className="contact-grid rise d2">
            <Form />
            <aside className="direct">
              <h2>{d.title}</h2>
              <ul>
                {ways.map((w) => <li key={w.label}><a className="glow" href={w.href} {...(w.out ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{w.icon}<span><em>{w.label}</em><b>{w.value}</b></span><ArrowUpRight size={16} aria-hidden="true" /></a></li>)}
                {SITE.address ? <li><div><MapPin size={19} aria-hidden="true" /><span><em>{d.address}</em><b>{SITE.address}</b></span></div></li> : null}
              </ul>
              {SITE.social.length ? <div className="follow"><h3>{d.follow}</h3><p>{SITE.social.map((x) => <a key={x} href={x} target="_blank" rel="noopener noreferrer">{socialName(x)}<ArrowUpRight size={14} aria-hidden="true" /></a>)}</p></div> : null}
            </aside>
          </div>
        ) : null}
      </div>
    </section>
  );
}
