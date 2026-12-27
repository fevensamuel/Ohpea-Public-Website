/** Published partners are sourced from the API; an empty API list stays empty. */
import { api, Partner } from '../lib/ophea-api-client.js';

export async function getPartners(): Promise<Partner[]> {
  const data = await api.getPartners();
  return Array.isArray(data) ? data : [];
}
