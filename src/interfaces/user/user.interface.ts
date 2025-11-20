export interface User {
  id: number;
  twitchId: string;
  username: string;
  avatar?: string;
  accessToken: string;
  refreshToken: string;
}

export interface TwitchProfile {
  id: string;
  display_name: string;
  profile_image_url: string;
}
