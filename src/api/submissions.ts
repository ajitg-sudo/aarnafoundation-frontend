import type { ApiResponse, ApplicationPayload, DonationPayload } from '../types/forms';

export class ApiError extends Error {
  errors: Record<string, string>;

  constructor(message: string, errors: Record<string, string> = {}) {
    super(message);
    this.name = 'ApiError';
    this.errors = errors;
  }
}

const API_URL = import.meta.env.VITE_API_URL || '';

async function parseResponse<T>(response: Response): Promise<ApiResponse<T>> {
  let data: ApiResponse<T>;

  try {
    data = await response.json();
  } catch {
    throw new ApiError('Unexpected server response. Please try again.');
  }

  if (!response.ok || !data.success) {
    throw new ApiError(data.message || 'Request failed.', data.errors || {});
  }

  return data;
}

export async function submitApplication(payload: ApplicationPayload) {
  const response = await fetch(`${API_URL}/api/submit-form`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
}

export async function submitDonation(payload: DonationPayload) {
  const response = await fetch(`${API_URL}/api/submit-donation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
}
