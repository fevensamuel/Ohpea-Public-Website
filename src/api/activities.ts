/** Public activities are sourced from the API; no demo content is substituted. */
import { api, Activity } from '../lib/ophea-api-client.js';

export async function getActivities(limit = 4): Promise<Activity[]> {
  const data = await api.getActivities();
  return Array.isArray(data) ? data.slice(0, limit) : [];
}
