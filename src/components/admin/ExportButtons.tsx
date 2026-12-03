import { useState } from 'react';
import { Download, FileSpreadsheet } from 'lucide-react';
import Spinner from '../ui/Spinner';
import type { ExportFormat } from '../../api/admin';

interface ExportButtonsProps {
  onExport: (format: ExportFormat) => Promise<void>;
  disabled?: boolean;
}

export default function ExportButtons({ onExport, disabled = false }: ExportButtonsProps) {
  const [loading, setLoading] = useState<ExportFormat | null>(null);

  const handleExport = async (format: ExportFormat) => {
    setLoading(format);

    try {
      await onExport(format);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        className="btn btn-outline px-3 py-2 text-sm inline-flex items-center gap-2"
        disabled={disabled || loading !== null}
        onClick={() => handleExport('csv')}
      >
        {loading === 'csv' ? <Spinner size="sm" /> : <Download className="h-4 w-4" />}
        CSV
      </button>
      <button
        type="button"
        className="btn btn-outline px-3 py-2 text-sm inline-flex items-center gap-2"
        disabled={disabled || loading !== null}
        onClick={() => handleExport('xlsx')}
      >
        {loading === 'xlsx' ? <Spinner size="sm" /> : <FileSpreadsheet className="h-4 w-4" />}
        Excel
      </button>
    </div>
  );
}
