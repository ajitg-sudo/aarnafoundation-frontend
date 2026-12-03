import { useRef, useState } from 'react';
import { ImagePlus, Trash2, Upload } from 'lucide-react';
import { AdminApiError, uploadBlogCoverImage } from '../../api/admin';
import { showError, showSuccess } from '../../lib/toast';
import Spinner from '../ui/Spinner';

type CoverImageFieldProps = {
  value?: string | null;
  publicId?: string | null;
  onChange: (next: { url: string | null; publicId: string | null }) => void;
  error?: string;
  disabled?: boolean;
};

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];

export default function CoverImageField({
  value,
  publicId,
  onChange,
  error,
  disabled,
}: CoverImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file || disabled) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      showError('Only JPG, PNG, WEBP, and GIF images are allowed.');
      return;
    }

    if (file.size >= 2 * 1024 * 1024) {
      showError('Cover image must be less than 2 MB.');
      return;
    }

    setUploading(true);
    try {
      const uploaded = await uploadBlogCoverImage(file);
      onChange({ url: uploaded.url, publicId: uploaded.publicId });
      showSuccess('Cover image uploaded.');
    } catch (err) {
      const message =
        err instanceof AdminApiError
          ? err.errors?.image || err.message
          : 'Failed to upload cover image.';
      showError(message);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        disabled={disabled || uploading}
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {value ? (
        <div
          className={`overflow-hidden rounded-xl border bg-neutral-50 ${
            error ? 'border-red-300' : 'border-neutral-200'
          }`}
        >
          <img src={value} alt="Cover preview" className="h-52 w-full object-cover" />
          <div className="flex flex-wrap gap-2 p-3">
            <button
              type="button"
              className="btn btn-outline"
              disabled={disabled || uploading}
              onClick={() => inputRef.current?.click()}
            >
              {uploading ? <Spinner size="sm" className="mr-2" /> : <Upload className="mr-2 h-4 w-4" />}
              Replace image
            </button>
            <button
              type="button"
              className="btn btn-outline text-red-600 hover:bg-red-50"
              disabled={disabled || uploading}
              onClick={() => onChange({ url: null, publicId: null })}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Remove
            </button>
          </div>
          {publicId ? <p className="px-3 pb-3 text-xs text-neutral-400">Uploaded to Cloudinary</p> : null}
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled || uploading}
          onClick={() => inputRef.current?.click()}
          className={`flex w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-6 py-12 text-center transition-colors ${
            error
              ? 'border-red-300 bg-red-50/40'
              : 'border-neutral-300 bg-neutral-50 hover:border-primary-400 hover:bg-primary-50/40'
          }`}
        >
          {uploading ? (
            <Spinner size="lg" />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
              <ImagePlus className="h-6 w-6 text-primary-600" />
            </div>
          )}
          <div>
            <p className="font-medium text-neutral-800">
              {uploading ? 'Uploading cover image…' : 'Upload cover image'}
            </p>
            <p className="mt-1 text-sm text-neutral-500">JPG, PNG, WEBP or GIF · less than 2 MB</p>
          </div>
        </button>
      )}

      {error ? <p className="form-error">{error}</p> : (
        <p className="form-hint">Required when publishing. Shows on the blog list and article page.</p>
      )}
    </div>
  );
}
