import { brand } from '@/lib/config';

export function CtaSection() {
  return (
    <section id="cta" className="section-space">
      <div className="container">
        <div className="cta-panel glass intense">
          <div>
            <span className="eyebrow">ready to ship it</span>
            <h2>launch the site, connect discord, then point your domain at it</h2>
            <p>
              start with the site because that is what people see first. then keep your actual bot worker running
              24/7 behind the scenes.
            </p>
          </div>
          <div className="cta-actions">
            <a className="button button-primary" href={brand.inviteUrl} target="_blank" rel="noreferrer">
              add fusbot
            </a>
            <a className="button button-secondary" href={brand.supportUrl} target="_blank" rel="noreferrer">
              support server
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}