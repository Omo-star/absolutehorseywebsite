import { featureGroups } from '@/lib/config';

export function FeatureGrid() {
  return (
    <section id="features" className="section-space">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">features that sell themselves</span>
          <h2>this is the part that makes users curious enough to click</h2>
          <p>
            don’t list raw commands. package the fantasy. people should feel like they’re joining a game,
            unlocking a control panel, or messing with something alive.
          </p>
        </div>
        <div className="feature-grid">
          {featureGroups.map((feature) => (
            <article key={feature.title} className="glass feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <ul>
                {feature.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}