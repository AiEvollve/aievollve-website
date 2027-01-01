import { ArrowRight, ArrowUpRight, CircleCheckBig, Eye, Menu, Scale, ShieldCheck, UserCheck, X, type LucideIcon } from 'lucide-react';
import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { COPY, PRODUCT_LIST, SITE, socialName, type Product, type Step, initials } from '../lib/site';

/** The company mark: a rising sun with three lines of water under it. It also stands in for the "o" of the name. */
export function Mark({ size = 30, live }: { size?: number; live?: boolean }) {
  const id = useId();
  return (
    <svg className={`mark${live ? ' live' : ''}`} viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB020" /><stop offset="1" stopColor="#FF3D6E" /></linearGradient>
        <mask id={`${id}m`}>
          <rect width="64" height="64" fill="#fff" />
          <rect className="wave" y="35" width="64" height="2.6" />
          <rect className="wave" y="41.5" width="64" height="3.6" />
          <rect className="wave" y="49" width="64" height="4.6" />
        </mask>
      </defs>
      <circle cx="32" cy="32" r="25" fill={`url(#${id}g)`} mask={`url(#${id}m)`} />
    </svg>
  );
}
/** The logo is the name itself, with the sun where the "o" would be. */
export const Logo = () => <Link to="/" className="logo" aria-label={`${SITE.name} home`}><span aria-hidden="true">Aiev</span><Mark size={18} /><span aria-hidden="true">llve</span></Link>;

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

/**
 * A picture behind a block: it drifts slowly as the page scrolls, under a dark wash so the text stays readable.
 * `large` is a sharper copy of the same picture, loaded only on wide screens. `full` shows the picture at full
 * strength, for a picture that is already dark enough to carry text.
 */
export function Backdrop({ src, large, full, strength = 0.1, position = 'center' }: { src: string; large?: string; full?: boolean; strength?: number; position?: string }) {
  return (
    <div className={`backdrop${full ? ' full' : ''}`} aria-hidden="true">
      <picture>
        {large ? <source media="(min-width: 1100px)" srcSet={large} /> : null}
        <img src={src} alt="" data-par={strength} style={{ objectPosition: position }} decoding="async" />
      </picture>
      <span className="bloom" />
    </div>
  );
}
export const Photo = ({ src, alt, ratio = '3 / 2', position = 'center', className = '' }: { src: string; alt: string; ratio?: string; position?: string; className?: string }) => (
  <figure className={`photo ${className}`} style={{ aspectRatio: ratio }}><img src={src} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: position }} /></figure>
);
export const Phone = ({ src, alt, className = '', style }: { src: string; alt: string; className?: string; style?: CSSProperties }) => (
  <div className={`phone ${className}`} style={style}><span className="notch" aria-hidden="true" /><img src={src} alt={alt} width={600} height={1298} loading="lazy" decoding="async" /></div>
);

/** An icon in a soft tile, at the top of a card. */
export const IconTile = ({ icon: Icon }: { icon: LucideIcon }) => <span className="tile" aria-hidden="true"><Icon size={21} strokeWidth={1.75} /></span>;
/** One icon for each of the five rules in PRINCIPLES, in the same order. */
/** A founder's photo, or their initials when there is no photo yet. */
export const Face = ({ name, photo, big }: { name: string; photo: string; big?: boolean }) => photo
  ? <img className={`face${big ? ' big' : ''}`} src={photo} alt={name} width={big ? 168 : 112} height={big ? 168 : 112} loading="lazy" decoding="async" />
  : <span className={`face${big ? ' big' : ''}`} aria-hidden="true">{initials(name)}</span>;

/** A row of links to other pages: name, one line about it, and where it goes. */
export const Explore = ({ items }: { items: [string, string, string][] }) => (
  <div className="rows">{items.map(([name, line, to]) => <Link key={to} to={to} className="rowlink reveal glow"><span><b>{name}</b></span><p>{line}</p><ArrowRight size={20} aria-hidden="true" /></Link>)}</div>
);

export const PRINCIPLE_ICONS: LucideIcon[] = [Eye, ShieldCheck, UserCheck, Scale, CircleCheckBig];

export interface Shot { src: string; alt: string; label: string }
/** Real app screens side by side, each in a phone frame with a caption under it. */
export const Screens = ({ items }: { items: Shot[] }) => (
  <div className="screens">
    {items.map((s, i) => <figure key={s.src} className="reveal" style={{ transitionDelay: `${(i % 4) * 80}ms` }}><Phone src={s.src} alt={s.alt} /><figcaption>{s.label}</figcaption></figure>)}
  </div>
);

/** A row of words that slides sideways for ever. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => <ul aria-hidden={hidden}>{items.map((t, n) => <li key={n}><Mark size={18} />{t}</li>)}</ul>;
  return <div className="marquee">{row(false)}{row(true)}</div>;
}

/** Request, match, done: how a job moves through the product, in three cards. Each card opens with the app screen for that step. */
const FLOW_SHOTS: [string, string][] = [['/images/describe.jpg', 'StepFix app: describing the problem'], ['/images/accepted.jpg', 'StepFix app: a professional has accepted'], ['/images/pay.jpg', 'StepFix app: paying when the job is done']];
export function Flow({ steps, color }: { steps: [Step, Step, Step]; color?: string }) {
  return (
    <ol className="flow" style={color ? ({ ['--c' as string]: color }) : undefined}>
      {steps.map((s, i) => (
        <li key={s.label} className="reveal glow" style={{ transitionDelay: `${i * 110}ms` }}>
          <div className="flow-shot"><img src={FLOW_SHOTS[i][0]} alt={FLOW_SHOTS[i][1]} width={600} height={1298} loading="lazy" decoding="async" /></div>
          <span className="flow-n">Step {i + 1}<i />{s.label}</span>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** The picture that stands for StepFix: real app screens over a photograph of Mumbai at night. */
export function ProductArt({ big }: { product: Product; big?: boolean }) {
  return (
    <div className={`art art-stepfix${big ? ' big' : ''}`}>
      <Photo src="/images/city.jpg" alt="Mumbai at night, seen from above" ratio={big ? '4 / 5' : '16 / 11'} />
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
      <NavLink to="/about">About</NavLink>
      <NavLink to="/founders">Founders</NavLink>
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
          <div><h3>{f.company}</h3><Link to="/about">About</Link><Link to="/founders">Founders</Link><Link to="/company">Company</Link><Link to="/contact">Contact</Link></div>
          {SITE.social.length ? <div><h3>{f.follow}</h3>{SITE.social.map((s) => <a key={s} href={s} target="_blank" rel="noopener noreferrer">{socialName(s)}<ArrowUpRight size={13} /></a>)}</div> : null}
          <div><h3>{f.legal}</h3><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms of use</Link></div>
        </div>
        <div className="foot-end"><span>© {new Date().getFullYear()} {SITE.legalName}. {f.rights}</span><span>{SITE.address || SITE.category}</span></div>
        <p className="foot-credit">{f.photos}</p>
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
