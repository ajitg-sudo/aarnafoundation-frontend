import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Eye, Plus, Search, Star, Trash2 } from 'lucide-react';
import { deleteBlogPost, fetchBlogPosts } from '../../api/admin';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import Spinner from '../../components/ui/Spinner';
import { showError, showSuccess } from '../../lib/toast';
import type { BlogPostRecord, PaginationMeta } from '../../types/admin';

function formatDate(value?: string | null) {
  if (!value) return '—';
  return new Date(value).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export default function AdminBlogPosts() {
  const [records, setRecords] = useState<BlogPostRecord[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const result = await fetchBlogPosts({ page, limit: 10, search, status, category });
      setRecords(result.data);
      setPagination(result.pagination);
    } catch {
      showError('Failed to load blog posts.');
    } finally {
      setLoading(false);
    }
  }, [page, search, status, category]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await deleteBlogPost(deleteId);
      showSuccess('Blog post deleted.');
      setDeleteId(null);
      loadData();
    } catch {
      showError('Failed to delete blog post.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900">Blog CMS</h2>
          <p className="mt-1 text-sm text-neutral-500">
            Create, edit, and publish stories for the website blog.
          </p>
        </div>
        <Link to="/admin/blog/new" className="btn btn-primary inline-flex items-center gap-2 self-start">
          <Plus className="h-4 w-4" />
          New Post
        </Link>
      </div>

      <div className="admin-card p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by title, excerpt, author..."
              className="form-input pl-10"
            />
          </div>
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="form-select"
          >
            <option value="">All statuses</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="form-select"
          >
            <option value="">All categories</option>
            <option value="Stories">Stories</option>
            <option value="Events">Events</option>
            <option value="Programs">Programs</option>
            <option value="Updates">Updates</option>
            <option value="Announcements">Announcements</option>
          </select>
        </div>
      </div>

      <div className="admin-card overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : records.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-neutral-600">No blog posts yet.</p>
            <Link to="/admin/blog/new" className="btn btn-primary mt-4 inline-flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Write your first post
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Post</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {records.map((post) => (
                  <tr key={post.id}>
                    <td className="min-w-[240px]">
                      <div className="flex items-center gap-3">
                        {post.coverImage ? (
                          <img
                            src={post.coverImage}
                            alt=""
                            className="h-12 w-16 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-neutral-100 text-xs text-neutral-400">
                            No img
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-neutral-900 flex items-center gap-1.5">
                            {post.title}
                            {post.isFeatured ? (
                              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            ) : null}
                          </p>
                          <p className="text-xs text-neutral-400">/{post.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="admin-badge">{post.category}</span>
                    </td>
                    <td>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
                          post.status === 'published'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="text-neutral-500">{formatDate(post.updatedAt)}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        {post.status === 'published' ? (
                          <Link
                            to={`/blog/${post.slug}`}
                            target="_blank"
                            className="admin-icon-btn"
                            title="View live"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                        ) : null}
                        <Link to={`/admin/blog/${post.id}`} className="admin-icon-btn" title="Edit">
                          <Edit3 className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          className="admin-icon-btn admin-icon-btn-danger"
                          title="Delete"
                          onClick={() => setDeleteId(post.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {pagination && pagination.totalPages > 1 ? (
          <div className="flex items-center justify-between border-t border-neutral-100 px-4 py-3">
            <p className="text-sm text-neutral-500">
              Page {pagination.page} of {pagination.totalPages} · {pagination.total} posts
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                className="btn btn-outline"
                disabled={!pagination.hasPrevPage}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </button>
              <button
                type="button"
                className="btn btn-outline"
                disabled={!pagination.hasNextPage}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete blog post?"
        message="This permanently removes the post and its cover image. This cannot be undone."
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
