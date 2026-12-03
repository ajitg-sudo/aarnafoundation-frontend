interface DetailRowProps {
  label: string;
  value?: string | number | null;
}

export default function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div className="admin-detail-row">
      <dt className="admin-detail-label">{label}</dt>
      <dd className="admin-detail-value">{value || '—'}</dd>
    </div>
  );
}
