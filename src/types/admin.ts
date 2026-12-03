export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ApplicationRecord {
  id: number;
  formType: 'Internship' | 'Volunteer';
  name: string;
  contactNumber: string;
  dateOfBirth: string;
  gender: string;
  residentialAddress: string;
  collegeName?: string | null;
  collegeAddress?: string | null;
  presentEducation?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  aadharNumber: string;
  preferredActivity?: string | null;
  transactionId: string;
  createdAt: string;
  updatedAt: string;
}

export interface InKindItemRecord {
  id: number;
  donationId: number;
  itemName: string;
  quantity: number;
  description?: string | null;
}

export interface DonationRecord {
  id: number;
  donationType: 'monetary' | 'in-kind';
  firstName: string;
  lastName?: string | null;
  email: string;
  phone: string;
  address?: string | null;
  amount?: string | number | null;
  fund?: string | null;
  paymentMethod?: string | null;
  transactionId?: string | null;
  items?: InKindItemRecord[];
  createdAt: string;
  updatedAt: string;
}

export interface AdminStats {
  applications: {
    total: number;
    internship: number;
    volunteer: number;
  };
  donations: {
    total: number;
    monetary: number;
    inKind: number;
    totalAmount: number;
  };
  blog: {
    total: number;
    published: number;
    draft: number;
    featured: number;
  };
}

export type BlogStatus = 'draft' | 'published';

export type BlogCategory =
  | 'Stories'
  | 'Events'
  | 'Programs'
  | 'Updates'
  | 'Announcements';

export interface BlogPostRecord {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string | null;
  coverImagePublicId?: string | null;
  category: BlogCategory | string;
  authorName: string;
  status: BlogStatus;
  isFeatured: boolean;
  metaTitle?: string | null;
  metaDescription?: string | null;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPostInput {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string | null;
  coverImagePublicId?: string | null;
  category: string;
  authorName: string;
  status: BlogStatus;
  isFeatured: boolean;
  metaTitle?: string | null;
  metaDescription?: string | null;
}

export interface BlogImageUploadResult {
  url: string;
  publicId: string;
  kind: 'cover' | 'content';
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Stories',
  'Events',
  'Programs',
  'Updates',
  'Announcements',
];
