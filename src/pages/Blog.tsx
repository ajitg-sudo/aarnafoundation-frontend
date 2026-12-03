import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Search, Star, User } from 'lucide-react';
import { fetchPublishedPosts } from '../api/blog';
import Spinner from '../components/ui/Spinner';
import type { BlogPostRecord, PaginationMeta } from '../types/admin';
import { BLOG_CATEGORIES } from '../types/admin';

const ease = [0.22, 1, 0.36, 1] as const;

function formatDate(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || '';
  const search = searchParams.get('q') || '';
  const page = Number(searchParams.get('page') || '1') || 1;

  const [posts, setPosts] = useState<BlogPostRecord[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Aarna Foundation Blogs';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    fetchPublishedPosts({
      page,
      limit: 9,
      category: category || undefined,
      search: search || undefined,
    })
      .then((result) => {
        if (cancelled) return;
        setPosts(result.data);
        setPagination(result.pagination);
      })
      .catch(() => {
        if (!cancelled) setError('Unable to load blog posts right now. Please try again later.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, category, search]);

  const updateParams = (next: Record<string, string>) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(next).forEach(([key, value]) => {
      if (!value) params.delete(key);
      else params.set(key, value);
    });
    setSearchParams(params);
  };

  return (
    <>
      <section
        aria-labelledby="blog-hero"
        className="relative isolate flex min-h-[50vh] items-center overflow-hidden pt-24 md:min-h-[55vh] md:pt-28"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-800 via-primary-600 to-primary-700" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_40%)]" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.08] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-24 -z-10 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-80 w-80 rounded-full bg-primary-300/20 blur-3xl"
        />

        <div className="container-custom py-12 text-center md:py-16">
          <motion.p
            className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary-50 ring-1 ring-white/20 backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
          >
            <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden />
            Aarna Foundation
          </motion.p>
          <motion.h1
            id="blog-hero"
            className="mx-auto mb-5 max-w-4xl text-balance text-white"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease }}
          >
            Aarna Foundation Blogs
          </motion.h1>
          <motion.p
            className="mx-auto max-w-3xl text-lg text-white/90 md:text-xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease }}
          >
            Stories, updates, and moments from Aarna Foundation’s work in the community.
          </motion.p>
        </div>
      </section>

      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => updateParams({ category: '', page: '1' })}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  !category
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-neutral-700 border border-neutral-200 hover:border-primary-300'
                }`}
              >
                All
              </button>
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => updateParams({ category: cat, page: '1' })}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    category === cat
                      ? 'bg-primary-600 text-white'
                      : 'bg-white text-neutral-700 border border-neutral-200 hover:border-primary-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <form
              className="relative w-full lg:max-w-sm"
              onSubmit={(e) => {
                e.preventDefault();
                updateParams({ q: searchInput.trim(), page: '1' });
              }}
            >
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search posts..."
                className="form-input pl-10"
              />
            </form>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <Spinner size="lg" />
            </div>
          ) : error ? (
            <p className="rounded-2xl bg-white border border-red-100 px-6 py-10 text-center text-red-600">
              {error}
            </p>
          ) : posts.length === 0 ? (
            <div className="rounded-2xl bg-white border border-neutral-200 px-6 py-16 text-center">
              <p className="text-neutral-600">No published posts found.</p>
              <p className="mt-2 text-sm text-neutral-400">Check back soon for new stories.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
              {posts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <Link to={`/blog/${post.slug}`} className="block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                      {post.coverImage ? (
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-neutral-400">
                          No image
                        </div>
                      )}
                      {post.isFeatured ? (
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-1 text-xs font-medium text-white">
                          <Star className="h-3 w-3 fill-white" />
                          Featured
                        </span>
                      ) : null}
                    </div>
                    <div className="p-5">
                      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                        <span className="rounded-full bg-primary-50 px-2.5 py-1 font-medium text-primary-700">
                          {post.category}
                        </span>
                        {post.publishedAt ? (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {formatDate(post.publishedAt)}
                          </span>
                        ) : null}
                      </div>
                      <h2 className="text-xl font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">
                        {post.title}
                      </h2>
                      <p className="mt-2 line-clamp-3 text-sm text-neutral-600 leading-relaxed">
                        {post.excerpt}
                      </p>
                      <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-neutral-400">
                        <User className="h-3.5 w-3.5" />
                        {post.authorName}
                      </p>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}

          {pagination && pagination.totalPages > 1 ? (
            <div className="mt-10 flex items-center justify-center gap-3">
              <button
                type="button"
                className="btn btn-outline"
                disabled={!pagination.hasPrevPage}
                onClick={() => updateParams({ page: String(page - 1) })}
              >
                Previous
              </button>
              <span className="text-sm text-neutral-500">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                type="button"
                className="btn btn-outline"
                disabled={!pagination.hasNextPage}
                onClick={() => updateParams({ page: String(page + 1) })}
              >
                Next
              </button>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}

