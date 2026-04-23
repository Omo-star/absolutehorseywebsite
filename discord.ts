const DISCORD_API = 'https://discord.com/api/v10';

export type DiscordUser = {
  id: string;
  username: string;
  global_name?: string | null;
  avatar?: string | null;
};

export type DiscordGuild = {
  id: string;
  name: string;
  icon?: string | null;
  owner?: boolean;
  permissions?: string;
};

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export function getDiscordAuthUrl(state: string) {
  const clientId = requiredEnv('DISCORD_CLIENT_ID');
  const redirectUri = `${requiredEnv('NEXT_PUBLIC_SITE_URL')}/api/auth/discord/callback`;
  const scopes = ['identify', 'guilds'];

  const url = new URL('https://discord.com/oauth2/authorize');
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('redirect_uri', redirectUri);
  url.searchParams.set('scope', scopes.join(' '));
  url.searchParams.set('prompt', 'consent');
  url.searchParams.set('state', state);
  return url.toString();
}

export async function exchangeCodeForToken(code: string) {
  const body = new URLSearchParams({
    client_id: requiredEnv('DISCORD_CLIENT_ID'),
    client_secret: requiredEnv('DISCORD_CLIENT_SECRET'),
    grant_type: 'authorization_code',
    code,
    redirect_uri: `${requiredEnv('NEXT_PUBLIC_SITE_URL')}/api/auth/discord/callback`,
  });

  const response = await fetch(`${DISCORD_API}/oauth2/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: body.toString(),
    cache: 'no-store',
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Discord token exchange failed: ${response.status} ${text}`);
  }

  return response.json() as Promise<{
    access_token: string;
    refresh_token?: string;
    expires_in: number;
    token_type: string;
    scope: string;
  }>;
}

export async function getDiscordUser(accessToken: string) {
  const response = await fetch(`${DISCORD_API}/users/@me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: 'no-store',
  });

  if (!response.ok) throw new Error('Could not fetch Discord user');
  return response.json() as Promise<DiscordUser>;
}

export async function getDiscordGuilds(accessToken: string) {
  const response = await fetch(`${DISCORD_API}/users/@me/guilds`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: 'no-store',
  });

  if (!response.ok) throw new Error('Could not fetch Discord guilds');
  return response.json() as Promise<DiscordGuild[]>;
}

export function getDiscordAvatar(user: DiscordUser) {
  if (!user.avatar) return null;
  return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=256`;
}

export function getGuildIcon(guild: DiscordGuild) {
  if (!guild.icon) return null;
  return `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png?size=256`;
}

export function canManageGuild(guild: DiscordGuild) {
  if (guild.owner) return true;
  if (!guild.permissions) return false;
  const ADMINISTRATOR = BigInt(0x8);
  return (BigInt(guild.permissions) & ADMINISTRATOR) === ADMINISTRATOR;
}