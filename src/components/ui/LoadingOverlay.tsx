import Spinner from './Spinner';

interface LoadingOverlayProps {
  message?: string;
}

export default function LoadingOverlay({ message = 'Please wait...' }: LoadingOverlayProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-900/40 backdrop-blur-[2px]">
      <div className="mx-4 flex flex-col items-center gap-4 rounded-2xl bg-white px-8 py-7 shadow-xl">
        <Spinner size="lg" />
        <p className="text-sm font-medium text-neutral-700">{message}</p>
      </div>
    </div>
  );
}
