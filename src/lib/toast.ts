import toast from 'react-hot-toast';

export function showSuccess(message: string) {
  toast.success(message, {
    duration: 4500,
    style: {
      borderRadius: '10px',
      background: '#f0fdf9',
      color: '#065f46',
      border: '1px solid #99f6e4',
    },
  });
}

export function showError(message: string) {
  toast.error(message, {
    duration: 5000,
    style: {
      borderRadius: '10px',
      background: '#fef2f2',
      color: '#991b1b',
      border: '1px solid #fecaca',
    },
  });
}

export function showInfo(message: string) {
  toast(message, {
    duration: 5000,
    icon: 'ℹ️',
    style: {
      borderRadius: '10px',
      background: '#f8fafc',
      color: '#334155',
      border: '1px solid #e2e8f0',
    },
  });
}

export function showWarning(message: string) {
  toast(message, {
    duration: 6000,
    icon: '⚠️',
    style: {
      borderRadius: '10px',
      background: '#fffbeb',
      color: '#92400e',
      border: '1px solid #fde68a',
    },
  });
}
