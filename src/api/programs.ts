/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { api, Program } from '../lib/ophea-api-client.js';

export async function getPrograms(): Promise<Program[]> {
  try {
    const data = await api.getPrograms();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function getProgramBySlug(slug: string): Promise<Program | null> {
  try {
    return await api.getProgram(slug);
  } catch {
    return null;
  }
}
