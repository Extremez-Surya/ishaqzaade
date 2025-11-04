
import type { DiscordInvite } from '../types';

const INVITE_CODE = 'KGqu8EDM6f';
const API_ENDPOINT = `https://discord.com/api/v9/invites/${INVITE_CODE}?with_counts=true`;

export const fetchDiscordServerInfo = async (): Promise<DiscordInvite> => {
  const response = await fetch(API_ENDPOINT);
  if (!response.ok) {
    throw new Error('Could not fetch server information. The invite may be invalid or the server widget is disabled.');
  }
  const data: DiscordInvite = await response.json();
  return data;
};
