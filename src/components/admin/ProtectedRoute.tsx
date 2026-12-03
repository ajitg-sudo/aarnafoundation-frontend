import { Navigate, Outlet } from 'react-router-dom';
import Spinner from '../ui/Spinner';
import { useAdminAuth } from '../../context/AdminAuthContext';

export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAdminAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-100">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
