import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  adminLogin as loginRequest,
  adminLogout,
  getAdminRefreshToken,
  getAdminToken,
  hasAdminSession,
  restoreAdminSession,
  scheduleAccessTokenRefresh,
} from '../api/admin';

interface AdminAuthContextValue {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(getAdminToken()));
  const [isLoading, setIsLoading] = useState(() => Boolean(getAdminRefreshToken()) && !getAdminToken());
  const [refreshTick, setRefreshTick] = useState(0);

  const logout = useCallback(() => {
    adminLogout();
    setIsAuthenticated(false);
  }, []);

  const handleSessionExpired = useCallback(() => {
    adminLogout();
    setIsAuthenticated(false);
  }, []);

  const handleSessionRefreshed = useCallback(() => {
    setIsAuthenticated(true);
    setRefreshTick((value) => value + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function bootstrapSession() {
      if (!hasAdminSession()) {
        setIsAuthenticated(false);
        setIsLoading(false);
        return;
      }

      if (getAdminToken()) {
        setIsAuthenticated(true);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      try {
        const restored = await restoreAdminSession();
        if (!cancelled) {
          setIsAuthenticated(restored);
        }
      } catch {
        if (!cancelled) {
          handleSessionExpired();
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    bootstrapSession();

    return () => {
      cancelled = true;
    };
  }, [handleSessionExpired]);

  useEffect(() => {
    if (!isAuthenticated || !getAdminRefreshToken()) {
      return undefined;
    }

    return scheduleAccessTokenRefresh(handleSessionRefreshed, handleSessionExpired);
  }, [isAuthenticated, refreshTick, handleSessionExpired, handleSessionRefreshed]);

  const value = useMemo(
    () => ({
      isAuthenticated,
      isLoading,
      login: async (username: string, password: string) => {
        await loginRequest(username, password);
        setIsAuthenticated(true);
        setRefreshTick((value) => value + 1);
      },
      logout,
    }),
    [isAuthenticated, isLoading, logout]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider');
  }
  return context;
}
