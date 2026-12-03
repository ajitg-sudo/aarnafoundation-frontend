import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  FolderOpen,
  Heart,
  Share2,
  Sparkles,
  User,
} from 'lucide-react';
import { BlogApiError, fetchPublishedPost, fetchPublishedPosts } from '../api/blog';
import Spinner from '../components/ui/Spinner';
import { sanitizeBlogHtml } from '../lib/sanitizeHtml';
import type { BlogPostRecord } from '../types/admin';
import { BLOG_CATEGORIES } from '../types/admin';

function formatDate(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function formatShortDate(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function upsertMeta(name: string, content: string) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

const PROGRAM_LINKS = [
  { label: 'Vidyadaan', to: '/programs#Vidyadaan' },
  { label: 'Jeevan Daan', to: '/programs#Jeevan%20Daan' },
  { label: 'Ann Daan', to: '/programs#Anndaan' },
  { label: 'Leftover Food', to: '/programs#Leftover%20Food' },
  { label: 'EmpowerHer', to: '/programs#EmpowerHer' },
  { label: 'Swachhta Seva', to: '/programs#Swachhta%20Seva' },
  { label: 'Free Ambulance Seva', to: '/free-ambulance-seva' },
];

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPostRecord | null>(null);
  const [related, setRelated] = useState<BlogPostRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [shareLabel, setShareLabel] = useState('Share');

  useEffect(() => {
    if (!slug) return;

    let cancelled = false;
    setLoading(true);
    setError('');
    setRelated([]);

    fetchPublishedPost(slug)
      .then(async (data) => {
        if (cancelled) return;
        setPost(data);

        try {
          const relatedResult = await fetchPublishedPosts({
            category: data.category,
            limit: 5,
          });
          if (cancelled) return;
          setRelated(relatedResult.data.filter((item) => item.slug !== data.slug).slice(0, 4));
        } catch {
          if (!cancelled) setRelated([]);
        }
      })
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof BlogApiError && err.status === 404) {
          setError('This blog post was not found.');
        } else {
          setError('Unable to load this post right now.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (!post) return;

    const previousTitle = document.title;
    const pageTitle = post.metaTitle || post.title;
    const pageDescription = post.metaDescription || post.excerpt;

    document.title = `${pageTitle} | Aarna Foundation`;
    upsertMeta('description', pageDescription);

    return () => {
      document.title = previousTitle;
    };
  }, [post]);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: post?.title || 'Aarna Foundation Blog',
      text: post?.excerpt || '',
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setShareLabel('Copied!');
      window.setTimeout(() => setShareLabel('Share'), 2000);
    } catch {
      // User cancelled share or clipboard failed — keep UI quiet.
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center pt-32">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container-custom pt-32 pb-20 text-center">
        <h1 className="text-3xl font-semibold text-neutral-900 mb-3">Post not found</h1>
        <p className="text-neutral-600 mb-6">{error || 'This article is unavailable.'}</p>
        <Link to="/blog" className="btn btn-primary">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <article className="bg-neutral-50 pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="container-custom">
        <Link
          to="/blog"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to blog
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Main column */}
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {post.coverImage ? (
              <div className="overflow-hidden rounded-2xl bg-neutral-200 shadow-sm">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            ) : null}

            <h1 className="mt-6 text-3xl font-semibold leading-tight text-neutral-900 md:text-4xl lg:text-[2.5rem]">
              {post.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-600">
              <Link
                to={`/blog?category=${encodeURIComponent(post.category)}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary-500 px-3 py-1 text-xs font-semibold text-white hover:bg-primary-600"
              >
                <FolderOpen className="h-3.5 w-3.5" />
                {post.category}
              </Link>

              <span className="inline-flex items-center gap-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                  <User className="h-3.5 w-3.5" />
                </span>
                {post.authorName}
              </span>

              {post.publishedAt ? (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-primary-600" />
                  {formatDate(post.publishedAt)}
                </span>
              ) : null}

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 font-medium text-primary-600 hover:text-primary-700"
              >
                <Share2 className="h-4 w-4" />
                {shareLabel}
              </button>
            </div>

            <div className="mt-8 flex justify-center">
              <Link
                to="/donate/monetary"
                className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-primary-600 hover:shadow-lg"
              >
                Support Our Cause
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {post.excerpt ? (
              <p className="mt-8 border-l-4 border-primary-500 pl-4 text-lg italic leading-relaxed text-neutral-600">
                {post.excerpt}
              </p>
            ) : null}

            <div
              className="blog-content mt-8"
              dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(post.content) }}
            />

            <div className="mt-12 border-t border-neutral-200 pt-8">
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                <ArrowLeft className="h-4 w-4" />
                More stories
              </Link>
            </div>
          </motion.div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              {/* Related articles */}
              <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
                <div className="bg-gradient-to-r from-primary-600 to-primary-500 px-5 py-4 text-white">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary-100">
                    <Sparkles className="h-3.5 w-3.5" />
                    Related Articles
                  </p>
                  <p className="mt-0.5 text-sm font-medium">{post.category}</p>
                </div>

                {related.length > 0 ? (
                  <ul className="divide-y divide-neutral-100">
                    {related.map((item, index) => (
                      <li key={item.id}>
                        <Link
                          to={`/blog/${item.slug}`}
                          className="flex gap-3 px-4 py-3.5 transition-colors hover:bg-neutral-50"
                        >
                          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                            {item.coverImage ? (
                              <img
                                src={item.coverImage}
                                alt=""
                                className="h-full w-full object-cover"
                                loading="lazy"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center text-[10px] text-neutral-400">
                                N/A
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start gap-2">
                              <span className="shrink-0 text-xs font-bold text-primary-500">
                                {String(index + 1).padStart(2, '0')}
                              </span>
                              <div className="min-w-0">
                                <p className="line-clamp-2 text-sm font-semibold leading-snug text-neutral-900">
                                  {item.title}
                                </p>
                                {item.publishedAt ? (
                                  <p className="mt-1 text-xs text-neutral-400">
                                    {formatShortDate(item.publishedAt)}
                                  </p>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-5 py-6 text-sm text-neutral-500">
                    No other articles in this category yet.
                  </p>
                )}

                <div className="border-t border-neutral-100 px-5 py-3">
                  <Link
                    to={`/blog?category=${encodeURIComponent(post.category)}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
                  >
                    Explore all {post.category}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Categories */}
              <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
                <div className="border-b border-neutral-100 bg-neutral-50 px-5 py-4">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    <FolderOpen className="h-3.5 w-3.5 text-primary-600" />
                    Browse by Topic
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-neutral-900">Blog Categories</p>
                </div>

                <ul className="p-2">
                  {BLOG_CATEGORIES.map((cat) => {
                    const isActive = cat === post.category;
                    return (
                      <li key={cat}>
                        <Link
                          to={`/blog?category=${encodeURIComponent(cat)}`}
                          className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-primary-500 text-white shadow-sm'
                              : 'text-neutral-700 hover:bg-primary-50 hover:text-primary-700'
                          }`}
                        >
                          {cat}
                          <ChevronRight
                            className={`h-4 w-4 ${isActive ? 'text-white/80' : 'text-neutral-400'}`}
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="border-t border-neutral-100 px-5 py-3">
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
                  >
                    View all categories
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Get involved floating-style CTA */}
              <Link
                to="/get-involved/volunteer"
                className="flex items-center justify-center gap-2 rounded-full bg-primary-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition hover:bg-primary-600"
              >
                <Heart className="h-4 w-4" />
                Ready to help? Volunteer
                <ArrowRight className="h-4 w-4" />
              </Link>

              {/* Our programs */}
              <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
                <div className="border-b border-neutral-100 bg-neutral-50 px-5 py-4">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    <Sparkles className="h-3.5 w-3.5 text-primary-600" />
                    Find Support
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-neutral-900">Our Programs</p>
                </div>

                <ul className="p-2">
                  {PROGRAM_LINKS.map((program) => (
                    <li key={program.to}>
                      <Link
                        to={program.to}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-primary-50 hover:text-primary-700"
                      >
                        {program.label}
                        <ChevronRight className="h-4 w-4 text-neutral-400" />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-neutral-100 px-5 py-3">
                  <Link
                    to="/programs"
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
                  >
                    View all programs
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
