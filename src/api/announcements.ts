/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { api, Announcement } from '../lib/ophea-api-client.js';

export async function getAnnouncements(
  params: { type?: string; limit?: number; page?: number } = {}
): Promise<Announcement[]> {
  try {
    const queryType = params.type && params.type !== 'all' ? (params.type as Announcement['type']) : undefined;
    const res = await api.getAnnouncements({
      type: queryType,
      limit: params.limit,
      page: params.page,
    });
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function getAnnouncementBySlug(slug: string): Promise<Announcement | null> {
  try {
    return await api.getAnnouncement(slug);
  } catch {
    return null;
  }
}
