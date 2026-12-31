import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { COPY, PRODUCT_LIST, SITE, socialName, type Product, type Step } from '../lib/site';

/** The company mark: three arrows, each one brighter, the last one green. Work moving forward. */
export const Mark = ({ size = 30, live }: { size?: number; live?: boolean }) => (
  <svg className={`mark${live ? ' live' : ''}`} viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
    <rect width="32" height="32" rx="7" fill="#0B0D12" stroke="rgba(255,255,255,.1)" />
    <g strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M7 11.5 10.5 16 7 20.5" stroke="#F4F6F8" strokeOpacity=".3" />
      <path d="M13 11.5 16.5 16 13 20.5" stroke="#F4F6F8" strokeOpacity=".58" />
      <path d="M19 11.5 22.5 16 19 20.5" stroke="#3BDFAB" />
    </g>
  </svg>
);
export const Logo = () => <Link to="/" className="logo" aria-label={`${SITE.name} home`}><Mark /><b>{SITE.name}</b></Link>;

export const Eyebrow = ({ children }: { children: ReactNode }) => <span className="eyebrow"><i />{children}</span>;
export const Stage = ({ children, color }: { children: ReactNode; color?: string }) => <span className="stage" style={color ? ({ ['--c' as string]: color }) : undefined}><i />{children}</span>;

export function Section({ id, eyebrow, title, body, children, className = '' }: { id?: string; eyebrow?: string; title?: ReactNode; body?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="wrap">
        {title ? <header className="sec-head reveal">{eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}<h2>{title}</h2>{body ? <p>{body}</p> : null}</header> : null}
        {children}
      </div>
    </section>
  );
}

/** A photo behind a block: it drifts slowly as the page scrolls, under a dark wash so the text stays readable. */
export const Backdrop = ({ src, strength = 0.1, position = 'center' }: { src: string; strength?: number; position?: string }) => (
  <div className="backdrop" aria-hidden="true"><img src={src} alt="" data-par={strength} style={{ objectPosition: position }} decoding="async" /><span className="grid" /><span className="bloom" /></div>
);
export const Photo = ({ src, alt, ratio = '3 / 2', position = 'center', className = '' }: { src: string; alt: string; ratio?: string; position?: string; className?: string }) => (
  <figure className={`photo ${className}`} style={{ aspectRatio: ratio }}><img src={src} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: position }} /></figure>
);
export const Phone = ({ src, alt, className = '', style }: { src: string; alt: string; className?: string; style?: CSSProperties }) => (
  <div className={`phone ${className}`} style={style}><span className="notch" aria-hidden="true" /><img src={src} alt={alt} width={600} height={1298} loading="lazy" decoding="async" /></div>
);

/** A row of words that slides sideways for ever. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => <ul aria-hidden={hidden}>{items.map((t, n) => <li key={n}><Mark size={18} />{t}</li>)}</ul>;
  return <div className="marquee">{row(false)}{row(true)}</div>;
}

/** Request, match, done: how a job moves through the product, in three cards. */
export function Flow({ steps, color }: { steps: [Step, Step, Step]; color?: string }) {
  return (
    <ol className="flow" style={color ? ({ ['--c' as string]: color }) : undefined}>
      {steps.map((s, i) => (
        <li key={s.label} className="reveal glow" style={{ transitionDelay: `${i * 110}ms` }}>
          <span className="flow-n">0{i + 1}<i />{s.label}</span>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** The picture that stands for StepFix: real app screens over a photo. */
export function ProductArt({ big }: { product: Product; big?: boolean }) {
  return (
    <div className={`art art-stepfix${big ? ' big' : ''}`}>
      <Photo src="/images/plumber.jpg" alt="A plumber fixing a kitchen tap" ratio={big ? '4 / 5' : '16 / 11'} />
      <Phone className="p1" src="/images/tracking.jpg" alt="StepFix app: a professional on the way, shown on a live map" />
      <Phone className="p2" src="/images/quote.jpg" alt="StepFix app: a quote waiting for the customer to approve" />
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { const on = () => setSolid(scrollY > 12); on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on); }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  const links = (
    <>
      {PRODUCT_LIST.map((p) => <NavLink key={p.id} to={p.path}>{p.name}</NavLink>)}
      <NavLink to="/company">Company</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </>
  );
  return (
    <header className={`top${solid || open ? ' solid' : ''}`}>
      <div className="wrap bar">
        <Logo />
        <nav className="links" aria-label="Main">{links}</nav>
        <div className="tools">
          <Link className="btn sm hide-s" to="/contact">{COPY.hero.secondary}<ArrowRight size={16} /></Link>
          <button className="icon-btn show-s" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Menu'}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {open ? <nav className="sheet" aria-label="Menu" onClick={() => setOpen(false)}>{links}<Link className="btn" to="/contact">{COPY.hero.secondary}<ArrowRight size={18} /></Link></nav> : null}
    </header>
  );
}

export function Footer() {
  const f = COPY.footer;
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand"><Logo /><p>{f.line}</p></div>
          <div><h3>{f.products}</h3>{PRODUCT_LIST.map((p) => <Link key={p.id} to={p.path}>{p.name}</Link>)}</div>
          <div><h3>{f.company}</h3><Link to="/company">Company</Link><Link to="/contact">Contact</Link></div>
          {SITE.social.length ? <div><h3>{f.follow}</h3>{SITE.social.map((s) => <a key={s} href={s} target="_blank" rel="noopener noreferrer">{socialName(s)}<ArrowUpRight size={13} /></a>)}</div> : null}
          <div><h3>{f.legal}</h3><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms of use</Link></div>
        </div>
        <div className="foot-end"><span>© {new Date().getFullYear()} {SITE.legalName}. {f.rights}</span><span>{SITE.address || SITE.category}</span></div>
      </div>
    </footer>
  );
}

export const Cta = ({ title, body, button, to = '/contact' }: { title: string; body: string; button: string; to?: string }) => (
  <section className="section">
    <div className="wrap">
      <div className="cta reveal">
        <Backdrop src="/images/city.jpg" strength={0.06} position="center 60%" />
        <Mark size={44} live />
        <h2>{title}</h2>
        <p>{body}</p>
        <Link className="btn" to={to}>{button}<ArrowRight size={18} /></Link>
      </div>
    </div>
  </section>
);

export const NotFound = () => (
  <section className="page-hero"><div className="wrap narrow"><Eyebrow>404</Eyebrow><h1>{COPY.notFound.title}</h1><p>{COPY.notFound.body}</p><p><Link className="btn" to="/">{COPY.notFound.home}<ArrowRight size={18} /></Link></p></div></section>
);
