/** Public contact and social settings are sourced from the API only. */
import { api, SiteSettings } from '../lib/ophea-api-client.js';

export async function getSiteSettings(): Promise<SiteSettings> {
  return api.getSiteSettings();
}
