import { useCallback, useEffect, useState } from 'react';
import { Eye, Search, Trash2 } from 'lucide-react';
import {
  deleteDonation,
  downloadDonationsExport,
  fetchDonation,
  fetchDonations,
} from '../../api/admin';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import DetailRow from '../../components/admin/DetailRow';
import ExportButtons from '../../components/admin/ExportButtons';
import Spinner from '../../components/ui/Spinner';
import { showError, showSuccess } from '../../lib/toast';
import type { DonationRecord, PaginationMeta } from '../../types/admin';

function formatDate(value?: string | null) {
  if (!value) return '—';
  return new Date(value).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export default function AdminDonations() {
  const [records, setRecords] = useState<DonationRecord[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<DonationRecord | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const result = await fetchDonations({ page, limit: 10, search, type });
      setRecords(result.data);
      setPagination(result.pagination);
    } catch {
      showError('Failed to load donations.');
    } finally {
      setLoading(false);
    }
  }, [page, search, type]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openDetails = async (id: number) => {
    try {
      const record = await fetchDonation(id);
      setSelected(record);
    } catch {
      showError('Failed to load donation details.');
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await deleteDonation(deleteId);
      showSuccess('Donation deleted.');
      setDeleteId(null);
      if (selected?.id === deleteId) setSelected(null);
      loadData();
    } catch {
      showError('Failed to delete donation.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-neutral-900">Donations</h2>
        <p className="text-sm text-neutral-500 mt-1">Monetary and in-kind donation submissions</p>
      </div>

      <div className="admin-card p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search by name, email, phone, fund, transaction ID..."
              className="form-input pl-10"
            />
          </div>
          <select
            value={type}
            onChange={(e) => { setType(e.target.value); setPage(1); }}
            className="form-select"
          >
            <option value="">All types</option>
            <option value="monetary">Monetary</option>
            <option value="in-kind">In-Kind</option>
          </select>
        </div>
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-sm text-neutral-500">
            Export respects current search and filter settings.
          </p>
          <ExportButtons
            disabled={loading}
            onExport={async (format) => {
              try {
                await downloadDonationsExport({ format, search, type });
                showSuccess(`${format.toUpperCase()} file downloaded.`);
              } catch {
                showError('Failed to export donations.');
              }
            }}
          />
        </div>
      </div>

      <div className="admin-card overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16"><Spinner size="lg" /></div>
        ) : records.length === 0 ? (
          <p className="p-8 text-center text-neutral-500">No donations found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Donor</th>
                  <th>Type</th>
                  <th>Phone</th>
                  <th>Amount / Items</th>
                  <th>Submitted</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id}>
                    <td className="font-medium">{`${record.firstName} ${record.lastName || ''}`.trim()}</td>
                    <td><span className="admin-badge">{record.donationType}</span></td>
                    <td>{record.phone}</td>
                    <td>
                      {record.donationType === 'monetary'
                        ? `₹${Number(record.amount || 0).toLocaleString('en-IN')}`
                        : `${record.items?.length || 0} item(s)`}
                    </td>
                    <td>{formatDate(record.createdAt)}</td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <button type="button" className="admin-icon-btn" onClick={() => openDetails(record.id)}>
                          <Eye className="h-4 w-4" />
                        </button>
                        <button type="button" className="admin-icon-btn admin-icon-btn-danger" onClick={() => setDeleteId(record.id)}>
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

        {pagination && pagination.totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-neutral-200">
            <p className="text-sm text-neutral-500">Page {pagination.page} of {pagination.totalPages}</p>
            <div className="flex gap-2">
              <button type="button" className="btn btn-outline px-3" disabled={!pagination.hasPrevPage} onClick={() => setPage((p) => p - 1)}>Previous</button>
              <button type="button" className="btn btn-outline px-3" disabled={!pagination.hasNextPage} onClick={() => setPage((p) => p + 1)}>Next</button>
            </div>
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/50" onClick={() => setSelected(null)}>
          <div className="admin-card w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-semibold">{`${selected.firstName} ${selected.lastName || ''}`.trim()}</h3>
                <p className="text-sm text-neutral-500">{selected.donationType} donation · #{selected.id}</p>
              </div>
              <button type="button" className="btn btn-outline px-3" onClick={() => setSelected(null)}>Close</button>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
              <DetailRow label="Email" value={selected.email} />
              <DetailRow label="Phone" value={selected.phone} />
              <DetailRow label="Address" value={selected.address} />
              <DetailRow label="Amount" value={selected.amount ? `₹${Number(selected.amount).toLocaleString('en-IN')}` : null} />
              <DetailRow label="Fund" value={selected.fund} />
              <DetailRow label="Payment Method" value={selected.paymentMethod} />
              <DetailRow label="Transaction ID" value={selected.transactionId} />
              <DetailRow label="Submitted" value={formatDate(selected.createdAt)} />
            </dl>

            {selected.items && selected.items.length > 0 && (
              <div className="mt-6">
                <h4 className="font-medium text-neutral-900 mb-3">In-Kind Items</h4>
                <div className="space-y-2">
                  {selected.items.map((item) => (
                    <div key={item.id} className="rounded-xl border border-neutral-200 p-3 text-sm">
                      <p className="font-medium">{item.quantity} × {item.itemName}</p>
                      {item.description && <p className="text-neutral-500 mt-1">{item.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete donation?"
        message="This action cannot be undone. The donation and related in-kind items will be permanently removed."
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
