/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { api, RegistrationForm } from '../lib/ophea-api-client.js';

export async function submitRegistration(
  form: RegistrationForm | FormData
): Promise<{ memberNo: string; message: string; registrationId?: string }> {
  if (!(form instanceof FormData)) {
    const res = await api.submitRegistration(form);
    return {
      memberNo: res.memberNo || res.registrationId || `OHPEA-${Date.now().toString().slice(-6)}`,
      message: 'Registration submitted successfully.',
      registrationId: res.registrationId || res.memberId,
    };
  }

  // Do not rebuild this FormData from a subset of fields. The official
  // nine-step registration wizard sends its complete values in
  // `officialFormData`, plus documents under the API's expected field names.
  const res = await api.submitRegistration(form);

  return {
    memberNo: res.memberNo || res.registrationId || `OHPEA-${Date.now().toString().slice(-6)}`,
    message: 'Registration submitted successfully.',
    registrationId: res.registrationId || res.memberId,
  };
}

export async function requestRegistrationOtp(phone: string): Promise<{ message: string }> {
  return api.sendRegistrationOtp(phone);
}

export async function verifyRegistrationOtp(phone: string, code: string): Promise<{ verified: boolean }> {
  return api.verifyRegistrationOtp(phone, code);
}
