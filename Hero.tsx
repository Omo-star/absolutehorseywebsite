import Link from 'next/link';
import { brand, stats } from '@/lib/config';

export function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="eyebrow">built for servers that want more than a basic utility bot</div>
          <h1 className="hero-title">
            make your bot feel like
            <span className="gradient-text"> a whole product</span>
          </h1>
          <p className="hero-copy">
            {brand.name} turns discord chaos into something addictive: economy loops, adventure, ai personality,
            and server tools wrapped in a dashboard that feels premium from the first click.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={brand.inviteUrl} target="_blank" rel="noreferrer">
              add to discord
            </a>
            <Link className="button button-secondary" href="/dashboard">
              preview dashboard
            </Link>
          </div>
          <div className="stat-row">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-panel glass">
          <div className="hero-panel-top">
            <span className="pill">live preview</span>
            <span className="pill muted">server dashboard</span>
          </div>
          <div className="preview-card intense">
            <div>
              <div className="preview-label">welcome back</div>
              <div className="preview-title">run your whole server from one place</div>
            </div>
            <div className="preview-grid">
              <div>
                <strong>economy</strong>
                <p>daily boosts, shops, stocks, rewards</p>
              </div>
              <div>
                <strong>adventure</strong>
                <p>teams, dungeon, arena, progression</p>
              </div>
              <div>
                <strong>ai</strong>
                <p>roast controls, code tools, chaos modes</p>
              </div>
              <div>
                <strong>admin</strong>
                <p>automod, setup flows, safe onboarding</p>
              </div>
            </div>
          </div>
          <div className="signal-stack">
            <div className="signal-card">
              <span className="signal-kicker">conversion line</span>
              <p>make the app look so clean people assume the bot is bigger than it is.</p>
            </div>
            <div className="signal-card">
              <span className="signal-kicker">retention line</span>
              <p>give users loops they want to come back for, then make every route look polished.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}