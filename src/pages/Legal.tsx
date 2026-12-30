import { Link } from 'react-router-dom';
import { LEGAL, SITE, type LegalDoc } from '../lib/site';

function Doc({ doc }: { doc: LegalDoc }) {
  return (
    <article className="doc">
      <div className="wrap narrow">
        <h1>{doc.title}</h1>
        <p className="faint">Last updated: {SITE.legalUpdated}</p>
        <p className="lead">{doc.intro}</p>
        {doc.blocks.map(([h, items]) => <section key={h}><h2>{h}</h2><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></section>)}
        <p className="faint">See also: <Link to="/privacy">Privacy policy</Link> · <Link to="/terms">Terms of use</Link></p>
      </div>
    </article>
  );
}
export const Privacy = () => <Doc doc={LEGAL.privacy} />;
export const Terms = () => <Doc doc={LEGAL.terms} />;
