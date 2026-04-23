import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { dashboardSections } from '@/lib/config';
import { canManageGuild, getDiscordAvatar, getDiscordGuilds, getDiscordUser } from '@/lib/discord';
import { clearSession, getAccessToken } from '@/lib/session';
import { ServerCard } from '@/components/ServerCard';

async function logout() {
  'use server';

  await clearSession();
  redirect('/');
}

export default async function DashboardPage() {
  const token = await getAccessToken();

  if (!token) {
    redirect('/login');
  }

  const [user, guilds] = await Promise.all([getDiscordUser(token), getDiscordGuilds(token)]);
  const avatar = getDiscordAvatar(user);
  const manageableGuilds = guilds.filter((guild) => canManageGuild(guild));

  return (
    <main className="dashboard-wrap">
      <div className="page-bg" />
      <section className="container dashboard-shell">
        <aside className="glass dashboard-sidebar">
          <Link href="/" className="brand-mark sidebar-brand">
            <span className="brand-orb" />
            <div>
              <div className="brand-name">FuSBot</div>
              <div className="brand-sub">control center</div>
            </div>
          </Link>

          <div className="sidebar-profile">
            {avatar ? (
              <Image src={avatar} alt={user.username} width={72} height={72} className="avatar" />
            ) : (
              <div className="avatar fallback-avatar">{(user.global_name || user.username).slice(0, 2).toUpperCase()}</div>
            )}
            <div>
              <div className="server-name">{user.global_name || user.username}</div>
              <div className="server-sub">discord account connected</div>
            </div>
          </div>

          <div className="sidebar-groups">
            {dashboardSections.map((section) => (
              <div key={section.title} className="sidebar-group">
                <div className="sidebar-heading">{section.title}</div>
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <form action={logout}>
            <button className="button button-ghost full-width">logout</button>
          </form>
        </aside>

        <section className="dashboard-main">
          <div className="glass dashboard-hero">
            <div>
              <div className="eyebrow">dashboard preview</div>
              <h1>pick a server and start making the bot feel premium</h1>
              <p>
                this page is where you turn random bot features into a clean product experience for server owners.
              </p>
            </div>
            <div className="dashboard-chip-row">
              <span className="pill">{manageableGuilds.length} manageable servers</span>
              <span className="pill muted">{guilds.length} visible in your guild list</span>
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="glass panel-block">
              <div className="panel-header">
                <h2>your servers</h2>
                <span className="muted-text">manage the ones where you have admin</span>
              </div>
              <div className="server-list">
                {guilds.slice(0, 12).map((guild) => (
                  <ServerCard key={guild.id} guild={guild} manageable={canManageGuild(guild)} />
                ))}
              </div>
            </div>

            <div className="glass panel-block">
              <div className="panel-header">
                <h2>quick wins for conversion</h2>
              </div>
              <div className="check-list">
                <div>clean hero headline that promises status, control, and fun</div>
                <div>one obvious add-to-discord button above the fold</div>
                <div>show categories like economy, adventure, ai, and admin</div>
                <div>let users preview their servers after Discord login</div>
                <div>make setup look easy even if the bot itself is deep</div>
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}