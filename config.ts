export const brand = {
  name: 'FuSBot',
  tagline: 'the discord bot that feels bigger than a bot',
  description:
    'economy, adventure, ai chaos, utility, and server tools wrapped in one sleek control panel.',
  supportUrl: 'https://discord.gg/M5YVbMDydP',
  inviteUrl:
    process.env.NEXT_PUBLIC_DISCORD_INVITE_URL ||
    'https://discord.com/oauth2/authorize?client_id=YOUR_CLIENT_ID&scope=bot%20applications.commands&permissions=8',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
};

export const stats = [
  { label: 'modes', value: '6+' },
  { label: 'features', value: '30+' },
  { label: 'server tools', value: '24/7' },
  { label: 'chaos factor', value: '∞' },
];

export const featureGroups = [
  {
    title: 'economy that actually hooks people',
    description:
      'daily rewards, work, stocks, auctions, shops, progression, and the kind of numbers that keep people checking back.',
    bullets: ['daily loop', 'stocks', 'player trading', 'leaderboards'],
  },
  {
    title: 'adventure with depth',
    description:
      'creatures, teams, battle, dungeon, void maze, and progression paths that feel like a game not a gimmick.',
    bullets: ['hunt + fish', 'team building', 'dungeon', 'arena'],
  },
  {
    title: 'ai that feels alive',
    description:
      'roasts, code tools, hacks, images, and personality-heavy interactions that make the bot feel memorable.',
    bullets: ['roast ai', 'codepad', 'hack mode', 'image tools'],
  },
  {
    title: 'real server control',
    description:
      'setup, onboarding, automod, and dashboard-first controls so server owners feel in charge fast.',
    bullets: ['setup flows', 'automod', 'server dashboard', 'help routes'],
  },
];

export const dashboardSections = [
  {
    title: 'setup',
    items: ['welcome channel', 'starter guide', 'invite link', 'permissions check'],
  },
  {
    title: 'economy',
    items: ['daily settings', 'shop visibility', 'leaderboards', 'progression boosts'],
  },
  {
    title: 'ai',
    items: ['roast mode', 'auto roast', 'tone presets', 'support links'],
  },
  {
    title: 'moderation',
    items: ['automod filters', 'punishments', 'logs', 'raid protection'],
  },
];