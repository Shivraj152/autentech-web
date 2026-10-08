import { Client } from './types';

// Consent-only client logos: rendered ONLY when at least 3 entries have consentGivenOn (§5.7)
export const clients: Client[] = [];

export function getVisibleClients(): Client[] {
  return clients.filter((c) => c.approved && Boolean(c.consentGivenOn?.trim()));
}
