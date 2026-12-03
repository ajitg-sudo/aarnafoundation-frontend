import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAdminStats } from '../../api/admin';
import StatCard from '../../components/admin/StatCard';
import Spinner from '../../components/ui/Spinner';
import type { AdminStats } from '../../types/admin';

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAdminStats()
      .then(setStats)
      .catch(() => setError('Failed to load dashboard stats.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !stats) {
    return <p className="text-red-600">{error || 'Unable to load stats.'}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-neutral-900">Dashboard</h2>
        <p className="text-sm text-neutral-500 mt-1">Overview of content and form submissions</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Applications" value={stats.applications.total} hint={`${stats.applications.internship} intern · ${stats.applications.volunteer} volunteer`} />
        <StatCard label="Total Donations" value={stats.donations.total} hint={`${stats.donations.monetary} monetary · ${stats.donations.inKind} in-kind`} />
        <StatCard label="Donation Amount" value={`₹${stats.donations.totalAmount.toLocaleString('en-IN')}`} hint="Monetary donations only" />
        <StatCard
          label="Blog Posts"
          value={stats.blog?.total ?? 0}
          hint={`${stats.blog?.published ?? 0} published · ${stats.blog?.draft ?? 0} draft`}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/admin/blog" className="admin-card p-6 hover:border-primary-300 transition-colors">
          <h3 className="font-semibold text-neutral-900">Blog CMS</h3>
          <p className="text-sm text-neutral-500 mt-2">Write, edit, and publish stories for the website blog.</p>
        </Link>
        <Link to="/admin/applications" className="admin-card p-6 hover:border-primary-300 transition-colors">
          <h3 className="font-semibold text-neutral-900">Manage Applications</h3>
          <p className="text-sm text-neutral-500 mt-2">View, search, and delete internship & volunteer submissions.</p>
        </Link>
        <Link to="/admin/donations" className="admin-card p-6 hover:border-primary-300 transition-colors">
          <h3 className="font-semibold text-neutral-900">Manage Donations</h3>
          <p className="text-sm text-neutral-500 mt-2">View, search, and delete monetary & in-kind donations.</p>
        </Link>
      </div>
    </div>
  );
}
