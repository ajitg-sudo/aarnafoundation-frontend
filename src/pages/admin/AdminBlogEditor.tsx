import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import {
  AdminApiError,
  createBlogPost,
  fetchBlogPost,
  previewBlogSlug,
  updateBlogPost,
} from '../../api/admin';
import CoverImageField from '../../components/admin/CoverImageField';
import RichTextEditor from '../../components/admin/RichTextEditor';
import Spinner from '../../components/ui/Spinner';
import { showError, showSuccess } from '../../lib/toast';
import { BLOG_CATEGORIES, type BlogPostInput, type BlogStatus } from '../../types/admin';

type FormState = BlogPostInput;

type FieldErrors = Partial<Record<keyof FormState | 'image', string>>;

const EMPTY_FORM: FormState = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  coverImage: null,
  coverImagePublicId: null,
  category: 'Updates',
  authorName: 'Aarna Foundation',
  status: 'draft',
  isFeatured: false,
  metaTitle: '',
  metaDescription: '',
};

function slugifyLocal(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')
    .slice(0, 200);
}

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function validateForm(form: FormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!form.title.trim()) errors.title = 'Title is required.';
  else if (form.title.trim().length < 3) errors.title = 'Title must be at least 3 characters.';
  else if (form.title.trim().length > 200) errors.title = 'Title must be 200 characters or less.';

  if (!form.slug.trim()) errors.slug = 'Slug is required.';
  else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug.trim())) {
    errors.slug = 'Use lowercase letters, numbers, and hyphens only.';
  }

  if (!form.excerpt.trim()) errors.excerpt = 'Excerpt is required.';
  else if (form.excerpt.trim().length < 10) errors.excerpt = 'Excerpt must be at least 10 characters.';
  else if (form.excerpt.trim().length > 500) errors.excerpt = 'Excerpt must be 500 characters or less.';

  const contentText = stripHtml(form.content);
  if (!contentText) errors.content = 'Please write your blog content.';
  else if (contentText.length < 20) errors.content = 'Content is too short (min 20 characters).';

  if (!form.category) errors.category = 'Please select a category.';
  if (!form.authorName.trim()) errors.authorName = 'Author name is required.';

  if (form.status === 'published' && !form.coverImage) {
    errors.coverImage = 'Upload a cover image before publishing.';
  }

  if (form.metaTitle && form.metaTitle.length > 160) {
    errors.metaTitle = 'Meta title must be 160 characters or less.';
  }

  if (form.metaDescription && form.metaDescription.length > 320) {
    errors.metaDescription = 'Meta description must be 320 characters or less.';
  }

  return errors;
}

export default function AdminBlogEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id && id !== 'new');

  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [slugManual, setSlugManual] = useState(false);
  const [showSeo, setShowSeo] = useState(false);

  useEffect(() => {
    if (!isEdit) return;

    let cancelled = false;
    setLoading(true);

    fetchBlogPost(id!)
      .then((result) => {
        if (cancelled) return;
        const post = result.data;
        setForm({
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          coverImage: post.coverImage || null,
          coverImagePublicId: post.coverImagePublicId || null,
          category: post.category,
          authorName: post.authorName,
          status: post.status,
          isFeatured: post.isFeatured,
          metaTitle: post.metaTitle || '',
          metaDescription: post.metaDescription || '',
        });
        setSlugManual(true);
        setShowSeo(Boolean(post.metaTitle || post.metaDescription));
      })
      .catch(() => {
        showError('Failed to load blog post.');
        navigate('/admin/blog');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, isEdit, navigate]);

  useEffect(() => {
    if (slugManual || !form.title.trim()) return;

    const local = slugifyLocal(form.title);
    setForm((prev) => ({ ...prev, slug: local }));

    const timer = window.setTimeout(() => {
      previewBlogSlug(form.title, isEdit ? id : undefined)
        .then((slug) => {
          if (!slugManual) {
            setForm((prev) => ({ ...prev, slug }));
          }
        })
        .catch(() => {
          // Keep local slug if preview fails
        });
    }, 350);

    return () => window.clearTimeout(timer);
  }, [form.title, slugManual, isEdit, id]);

  const excerptCount = form.excerpt.length;
  const titleCount = form.title.length;

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSave = async (nextStatus?: BlogStatus) => {
    const payload: FormState = {
      ...form,
      status: nextStatus || form.status,
      title: form.title.trim(),
      slug: form.slug.trim(),
      excerpt: form.excerpt.trim(),
      authorName: form.authorName.trim() || 'Aarna Foundation',
      metaTitle: form.metaTitle?.trim() || null,
      metaDescription: form.metaDescription?.trim() || null,
    };

    const fieldErrors = validateForm(payload);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      showError('Please fix the highlighted fields before saving.');
      return;
    }

    setSaving(true);
    try {
      if (isEdit) {
        const result = await updateBlogPost(id!, payload);
        showSuccess(result.message || 'Post updated.');
        setForm((prev) => ({ ...prev, ...result.data, metaTitle: result.data.metaTitle || '', metaDescription: result.data.metaDescription || '' }));
      } else {
        const result = await createBlogPost(payload);
        showSuccess(result.message || 'Post created.');
        navigate(`/admin/blog/${result.data.id}`, { replace: true });
      }
    } catch (err) {
      if (err instanceof AdminApiError) {
        if (err.errors) {
          setErrors(err.errors as FieldErrors);
        }
        showError(err.message);
      } else {
        showError('Failed to save blog post.');
      }
    } finally {
      setSaving(false);
    }
  };

  const pageTitle = useMemo(
    () => (isEdit ? 'Edit Blog Post' : 'Create Blog Post'),
    [isEdit]
  );

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <Link
            to="/admin/blog"
            className="mb-3 inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-primary-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog CMS
          </Link>
          <h2 className="text-2xl font-semibold text-neutral-900">{pageTitle}</h2>
          <p className="mt-1 text-sm text-neutral-500">
            Fill in the fields below. Save as draft anytime, or publish when ready.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-outline"
            disabled={saving}
            onClick={() => handleSave('draft')}
          >
            {saving ? <Spinner size="sm" className="mr-2" /> : <Save className="mr-2 h-4 w-4" />}
            Save Draft
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={saving}
            onClick={() => handleSave('published')}
          >
            {saving ? <Spinner size="sm" className="mr-2" /> : null}
            Publish
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <div className="admin-card p-5 sm:p-6 space-y-5">
            <div className="form-field">
              <label className="form-label" htmlFor="blog-title">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                id="blog-title"
                className={`form-input ${errors.title ? 'form-input-error' : ''}`}
                value={form.title}
                maxLength={200}
                placeholder="e.g. How our Toy Donation Drive brought smiles"
                onChange={(e) => setField('title', e.target.value)}
              />
              <div className="flex justify-between">
                {errors.title ? <p className="form-error">{errors.title}</p> : <p className="form-hint">Clear and descriptive headline</p>}
                <p className="form-hint">{titleCount}/200</p>
              </div>
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="blog-slug">
                Slug (URL) <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <span className="shrink-0 text-sm text-neutral-400">/blog/</span>
                <input
                  id="blog-slug"
                  className={`form-input ${errors.slug ? 'form-input-error' : ''}`}
                  value={form.slug}
                  placeholder="toy-donation-drive"
                  onChange={(e) => {
                    setSlugManual(true);
                    setField('slug', slugifyLocal(e.target.value));
                  }}
                />
              </div>
              {errors.slug ? (
                <p className="form-error">{errors.slug}</p>
              ) : (
                <p className="form-hint">Auto-filled from title. You can edit it if needed.</p>
              )}
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="blog-excerpt">
                Excerpt <span className="text-red-500">*</span>
              </label>
              <textarea
                id="blog-excerpt"
                className={`form-textarea ${errors.excerpt ? 'form-input-error' : ''}`}
                rows={3}
                maxLength={500}
                value={form.excerpt}
                placeholder="Short summary shown on the blog listing cards…"
                onChange={(e) => setField('excerpt', e.target.value)}
              />
              <div className="flex justify-between">
                {errors.excerpt ? <p className="form-error">{errors.excerpt}</p> : <p className="form-hint">1–2 sentences</p>}
                <p className="form-hint">{excerptCount}/500</p>
              </div>
            </div>

            <div className="form-field mb-0">
              <label className="form-label">
                Content <span className="text-red-500">*</span>
              </label>
              <RichTextEditor
                value={form.content}
                error={errors.content}
                disabled={saving}
                onChange={(html) => setField('content', html)}
              />
            </div>
          </div>

          <div className="admin-card p-5 sm:p-6">
            <button
              type="button"
              className="flex w-full items-center justify-between text-left"
              onClick={() => setShowSeo((v) => !v)}
            >
              <div>
                <h3 className="font-semibold text-neutral-900">SEO (optional)</h3>
                <p className="text-sm text-neutral-500">Meta title & description for Google</p>
              </div>
              <span className="text-sm text-primary-600">{showSeo ? 'Hide' : 'Show'}</span>
            </button>

            {showSeo ? (
              <div className="mt-5 space-y-5">
                <div className="form-field">
                  <label className="form-label" htmlFor="meta-title">
                    Meta title
                  </label>
                  <input
                    id="meta-title"
                    className={`form-input ${errors.metaTitle ? 'form-input-error' : ''}`}
                    value={form.metaTitle || ''}
                    maxLength={160}
                    placeholder="Defaults to post title if empty"
                    onChange={(e) => setField('metaTitle', e.target.value)}
                  />
                  {errors.metaTitle ? <p className="form-error">{errors.metaTitle}</p> : null}
                </div>
                <div className="form-field mb-0">
                  <label className="form-label" htmlFor="meta-description">
                    Meta description
                  </label>
                  <textarea
                    id="meta-description"
                    className={`form-textarea ${errors.metaDescription ? 'form-input-error' : ''}`}
                    rows={3}
                    maxLength={320}
                    value={form.metaDescription || ''}
                    placeholder="Defaults to excerpt if empty"
                    onChange={(e) => setField('metaDescription', e.target.value)}
                  />
                  {errors.metaDescription ? (
                    <p className="form-error">{errors.metaDescription}</p>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="space-y-6">
          <div className="admin-card p-5 space-y-5">
            <h3 className="font-semibold text-neutral-900">Publishing</h3>

            <div className="form-field">
              <label className="form-label" htmlFor="blog-status">
                Status
              </label>
              <select
                id="blog-status"
                className="form-select"
                value={form.status}
                onChange={(e) => setField('status', e.target.value as BlogStatus)}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
              <p className="form-hint">Drafts are hidden from the public website.</p>
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="blog-category">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                id="blog-category"
                className={`form-select ${errors.category ? 'form-input-error' : ''}`}
                value={form.category}
                onChange={(e) => setField('category', e.target.value)}
              >
                {BLOG_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category ? <p className="form-error">{errors.category}</p> : null}
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="blog-author">
                Author name <span className="text-red-500">*</span>
              </label>
              <input
                id="blog-author"
                className={`form-input ${errors.authorName ? 'form-input-error' : ''}`}
                value={form.authorName}
                onChange={(e) => setField('authorName', e.target.value)}
              />
              {errors.authorName ? <p className="form-error">{errors.authorName}</p> : null}
            </div>

            <label className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3 cursor-pointer">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                checked={form.isFeatured}
                onChange={(e) => setField('isFeatured', e.target.checked)}
              />
              <span>
                <span className="block text-sm font-medium text-neutral-800">Featured post</span>
                <span className="block text-xs text-neutral-500 mt-0.5">
                  Highlight this post at the top of the blog page.
                </span>
              </span>
            </label>
          </div>

          <div className="admin-card p-5">
            <h3 className="mb-4 font-semibold text-neutral-900">
              Cover image {form.status === 'published' ? <span className="text-red-500">*</span> : null}
            </h3>
            <CoverImageField
              value={form.coverImage}
              publicId={form.coverImagePublicId}
              error={errors.coverImage}
              disabled={saving}
              onChange={({ url, publicId }) => {
                setForm((prev) => ({
                  ...prev,
                  coverImage: url,
                  coverImagePublicId: publicId,
                }));
                setErrors((prev) => {
                  if (!prev.coverImage) return prev;
                  const next = { ...prev };
                  delete next.coverImage;
                  return next;
                });
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
