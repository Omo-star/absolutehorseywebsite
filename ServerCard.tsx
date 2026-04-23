import Image from 'next/image';
import { DiscordGuild, getGuildIcon } from '@/lib/discord';

type Props = {
  guild: DiscordGuild;
  manageable: boolean;
};

export function ServerCard({ guild, manageable }: Props) {
  const icon = getGuildIcon(guild);

  return (
    <article className="glass server-card">
      <div className="server-meta">
        {icon ? (
          <Image src={icon} alt={guild.name} width={56} height={56} className="server-icon" />
        ) : (
          <div className="server-fallback">{guild.name.slice(0, 2).toUpperCase()}</div>
        )}
        <div>
          <div className="server-name">{guild.name}</div>
          <div className="server-sub">{manageable ? 'you can manage this server' : 'view only'}</div>
        </div>
      </div>
      <button className={`button ${manageable ? 'button-primary' : 'button-ghost'}`}>
        {manageable ? 'open controls' : 'invite bot'}
      </button>
    </article>
  );
}