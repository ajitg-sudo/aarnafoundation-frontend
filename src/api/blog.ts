import type { BlogPostRecord, PaginationMeta } from '../types/admin';

const API_URL = import.meta.env.VITE_API_URL || '';

export class BlogApiError extends Error {
  status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = 'BlogApiError';
    this.status = status;
  }
}

async function blogFetch<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);

  let data: { success?: boolean; message?: string } & T;
  try {
    data = await response.json();
  } catch {
    throw new BlogApiError('Unexpected server response.', response.status);
  }

  if (!response.ok || data.success === false) {
    throw new BlogApiError(data.message || 'Request failed.', response.status);
  }

  return data;
}

export async function fetchPublishedPosts(params: {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  featured?: string;
} = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set('page', String(params.page));
  if (params.limit) query.set('limit', String(params.limit));
  if (params.search) query.set('search', params.search);
  if (params.category) query.set('category', params.category);
  if (params.featured) query.set('featured', params.featured);

  return blogFetch<{
    data: BlogPostRecord[];
    pagination: PaginationMeta;
    categories: string[];
  }>(`/api/blog?${query.toString()}`);
}

export async function fetchPublishedPost(slug: string) {
  const data = await blogFetch<{ data: BlogPostRecord }>(`/api/blog/${encodeURIComponent(slug)}`);
  return data.data;
}
