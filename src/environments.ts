//src/environments.ts

export const environment = {
  production: process.env.PRODUCTION || '',
  twitchClientId: process.env.TWITCH_CLIENT_ID || '',
  twitchClientSecret: process.env.TWITCH_CLIENT_SECRET || '',
};
