
export interface DiscordGuild {
  id: string;
  name: string;
  icon: string | null;
  banner: string | null;
  description: string | null;
}

export interface DiscordInvite {
  guild: DiscordGuild;
  approximate_member_count: number;
  approximate_presence_count: number;
}
