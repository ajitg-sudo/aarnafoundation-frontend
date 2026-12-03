import type {
  AdminStats,
  ApplicationRecord,
  BlogImageUploadResult,
  BlogPostInput,
  BlogPostRecord,
  DonationRecord,
  PaginationMeta,
} from '../types/admin';

const API_URL = import.meta.env.VITE_API_URL || '';
const ACCESS_TOKEN_KEY = 'aarna_admin_token';
const REFRESH_TOKEN_KEY = 'aarna_admin_refresh_token';

export interface AdminAuthTokens {
  accessToken: string;
  refreshToken: string;
  accessExpiresIn: string;
  refreshExpiresIn: string;
}

export class AdminApiError extends Error {
  status: number;
  errors?: Record<string, string>;

  constructor(message: string, status = 400, errors?: Record<string, string>) {
    super(message);
    this.name = 'AdminApiError';
    this.status = status;
    this.errors = errors;
  }
}

function isAuthEndpoint(path: string) {
  return path === '/api/admin/login' || path === '/api/admin/refresh';
}

function decodeTokenExpiry(token: string): number | null {
  try {
    const payload = JSON.parse(atob(token.split('.')[1])) as { exp?: number };
    return payload.exp ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
}

export function getAdminToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getAdminRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function setAdminTokens(tokens: AdminAuthTokens) {
  localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
}

export function clearAdminTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function hasAdminSession() {
  return Boolean(getAdminToken() || getAdminRefreshToken());
}

export function getAccessTokenExpiryMs() {
  const token = getAdminToken();
  return token ? decodeTokenExpiry(token) : null;
}

function normalizeAuthResponse(data: {
  accessToken?: string;
  refreshToken?: string;
  accessExpiresIn?: string;
  refreshExpiresIn?: string;
  token?: string;
  expiresIn?: string;
}): AdminAuthTokens {
  const accessToken = data.accessToken || data.token;
  const refreshToken = data.refreshToken;

  if (!accessToken || !refreshToken) {
    throw new AdminApiError('Authentication response was incomplete.', 500);
  }

  return {
    accessToken,
    refreshToken,
    accessExpiresIn: data.accessExpiresIn || data.expiresIn || '15m',
    refreshExpiresIn: data.refreshExpiresIn || '7d',
  };
}

let refreshPromise: Promise<AdminAuthTokens> | null = null;

async function requestRefreshToken(): Promise<AdminAuthTokens> {
  const refreshToken = getAdminRefreshToken();

  if (!refreshToken) {
    throw new AdminApiError('Session expired. Please log in again.', 401);
  }

  const response = await fetch(`${API_URL}/api/admin/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });

  let data: {
    success?: boolean;
    message?: string;
    accessToken?: string;
    refreshToken?: string;
    accessExpiresIn?: string;
    refreshExpiresIn?: string;
    token?: string;
    expiresIn?: string;
  };

  try {
    data = await response.json();
  } catch {
    throw new AdminApiError('Unexpected server response.', response.status);
  }

  if (!response.ok || data.success === false) {
    clearAdminTokens();
    throw new AdminApiError(data.message || 'Session expired. Please log in again.', response.status);
  }

  const tokens = normalizeAuthResponse(data);
  setAdminTokens(tokens);
  return tokens;
}

export async function refreshAdminSession() {
  if (!refreshPromise) {
    refreshPromise = requestRefreshToken().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}

async function adminFetch<T>(path: string, options: RequestInit = {}, retried = false): Promise<T> {
  const headers = new Headers(options.headers || {});
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;

  if (!isAuthEndpoint(path)) {
    if (!isFormData && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }
    const token = getAdminToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  } else if (!headers.has('Content-Type') && !isFormData) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  let data: { success?: boolean; message?: string; errors?: Record<string, string> } & T;
  try {
    data = await response.json();
  } catch {
    throw new AdminApiError('Unexpected server response.', response.status);
  }

  if (response.status === 401 && !retried && !isAuthEndpoint(path) && getAdminRefreshToken()) {
    await refreshAdminSession();
    return adminFetch<T>(path, options, true);
  }

  if (!response.ok || data.success === false) {
    if (response.status === 401 && !isAuthEndpoint(path)) {
      clearAdminTokens();
    }
    throw new AdminApiError(data.message || 'Request failed.', response.status, data.errors);
  }

  return data;
}

export async function adminLogin(username: string, password: string) {
  const data = await adminFetch<{
    accessToken?: string;
    refreshToken?: string;
    accessExpiresIn?: string;
    refreshExpiresIn?: string;
    token?: string;
    expiresIn?: string;
  }>('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });

  const tokens = normalizeAuthResponse(data);
  setAdminTokens(tokens);
  return tokens;
}

export function adminLogout() {
  clearAdminTokens();
}

export async function fetchAdminStats() {
  const data = await adminFetch<{ data: AdminStats }>('/api/admin/stats');
  return data.data;
}

export async function fetchApplications(params: {
  page?: number;
  limit?: number;
  search?: string;
  formType?: string;
}) {
  const query = new URLSearchParams();
  if (params.page) query.set('page', String(params.page));
  if (params.limit) query.set('limit', String(params.limit));
  if (params.search) query.set('search', params.search);
  if (params.formType) query.set('formType', params.formType);

  return adminFetch<{ data: ApplicationRecord[]; pagination: PaginationMeta }>(
    `/api/admin/applications?${query.toString()}`
  );
}

export async function fetchApplication(id: number | string) {
  const data = await adminFetch<{ data: ApplicationRecord }>(`/api/admin/applications/${id}`);
  return data.data;
}

export async function deleteApplication(id: number | string) {
  return adminFetch(`/api/admin/applications/${id}`, { method: 'DELETE' });
}

export async function fetchDonations(params: {
  page?: number;
  limit?: number;
  search?: string;
  type?: string;
}) {
  const query = new URLSearchParams();
  if (params.page) query.set('page', String(params.page));
  if (params.limit) query.set('limit', String(params.limit));
  if (params.search) query.set('search', params.search);
  if (params.type) query.set('type', params.type);

  return adminFetch<{ data: DonationRecord[]; pagination: PaginationMeta }>(
    `/api/admin/donations?${query.toString()}`
  );
}

export async function fetchDonation(id: number | string) {
  const data = await adminFetch<{ data: DonationRecord }>(`/api/admin/donations/${id}`);
  return data.data;
}

export async function deleteDonation(id: number | string) {
  return adminFetch(`/api/admin/donations/${id}`, { method: 'DELETE' });
}

export type ExportFormat = 'csv' | 'xlsx';

async function adminDownload(path: string, retried = false): Promise<void> {
  const headers = new Headers();
  const token = getAdminToken();

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, { headers });

  if (response.status === 401 && !retried && getAdminRefreshToken()) {
    await refreshAdminSession();
    return adminDownload(path, true);
  }

  if (!response.ok) {
    let message = 'Download failed.';

    try {
      const data = await response.json();
      message = data.message || message;
    } catch {
      // Non-JSON error response
    }

    if (response.status === 401) {
      clearAdminTokens();
    }

    throw new AdminApiError(message, response.status);
  }

  const blob = await response.blob();
  const disposition = response.headers.get('Content-Disposition') || '';
  const match = disposition.match(/filename="([^"]+)"/);
  const filename = match?.[1] || 'export.csv';
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export async function downloadApplicationsExport(params: {
  format: ExportFormat;
  search?: string;
  formType?: string;
}) {
  const query = new URLSearchParams({ format: params.format });
  if (params.search) query.set('search', params.search);
  if (params.formType) query.set('formType', params.formType);

  await adminDownload(`/api/admin/applications/export?${query.toString()}`);
}

export async function downloadDonationsExport(params: {
  format: ExportFormat;
  search?: string;
  type?: string;
}) {
  const query = new URLSearchParams({ format: params.format });
  if (params.search) query.set('search', params.search);
  if (params.type) query.set('type', params.type);

  await adminDownload(`/api/admin/donations/export?${query.toString()}`);
}

export async function fetchBlogPosts(params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  category?: string;
  featured?: string;
}) {
  const query = new URLSearchParams();
  if (params.page) query.set('page', String(params.page));
  if (params.limit) query.set('limit', String(params.limit));
  if (params.search) query.set('search', params.search);
  if (params.status) query.set('status', params.status);
  if (params.category) query.set('category', params.category);
  if (params.featured) query.set('featured', params.featured);

  return adminFetch<{
    data: BlogPostRecord[];
    pagination: PaginationMeta;
    categories: string[];
  }>(`/api/admin/blog?${query.toString()}`);
}

export async function fetchBlogPost(id: number | string) {
  const data = await adminFetch<{ data: BlogPostRecord; categories: string[] }>(
    `/api/admin/blog/${id}`
  );
  return data;
}

export async function createBlogPost(payload: BlogPostInput) {
  return adminFetch<{ data: BlogPostRecord; message?: string }>('/api/admin/blog', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateBlogPost(id: number | string, payload: BlogPostInput) {
  return adminFetch<{ data: BlogPostRecord; message?: string }>(`/api/admin/blog/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteBlogPost(id: number | string) {
  return adminFetch(`/api/admin/blog/${id}`, { method: 'DELETE' });
}

export async function previewBlogSlug(title: string, excludeId?: number | string) {
  const query = new URLSearchParams({ title });
  if (excludeId) query.set('excludeId', String(excludeId));

  const data = await adminFetch<{ data: { slug: string } }>(
    `/api/admin/blog/slug-preview?${query.toString()}`
  );
  return data.data.slug;
}

async function uploadBlogImage(path: string, file: File) {
  const formData = new FormData();
  formData.append('image', file);

  const data = await adminFetch<{ data: BlogImageUploadResult; message?: string }>(path, {
    method: 'POST',
    body: formData,
  });

  return data.data;
}

export async function uploadBlogCoverImage(file: File) {
  return uploadBlogImage('/api/admin/blog/upload-cover', file);
}

export async function uploadBlogContentImage(file: File) {
  return uploadBlogImage('/api/admin/blog/upload-content-image', file);
}

export async function restoreAdminSession() {
  if (getAdminToken()) {
    return true;
  }

  if (!getAdminRefreshToken()) {
    return false;
  }

  await refreshAdminSession();
  return true;
}

export function scheduleAccessTokenRefresh(onRefresh: () => void, onExpired: () => void) {
  const expiryMs = getAccessTokenExpiryMs();

  if (!expiryMs) {
    return () => {};
  }

  const refreshInMs = Math.max(expiryMs - Date.now() - 60_000, 0);

  const timerId = window.setTimeout(async () => {
    try {
      if (!getAdminRefreshToken()) {
        onExpired();
        return;
      }

      await refreshAdminSession();
      onRefresh();
    } catch {
      onExpired();
    }
  }, refreshInMs);

  return () => window.clearTimeout(timerId);
}
