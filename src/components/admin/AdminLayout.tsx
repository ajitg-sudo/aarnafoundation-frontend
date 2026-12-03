import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, HeartHandshake, Newspaper, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAdminAuth } from '../../context/AdminAuthContext';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/blog', label: 'Blog CMS', icon: Newspaper },
  { to: '/admin/applications', label: 'Applications', icon: Users },
  { to: '/admin/donations', label: 'Donations', icon: HeartHandshake },
];

export default function AdminLayout() {
  const { logout } = useAdminAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-shell min-h-screen bg-neutral-100">
      <div className="admin-overlay md:hidden">
        {sidebarOpen && (
          <button
            type="button"
            className="fixed inset-0 z-40 bg-neutral-900/40"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          />
        )}
      </div>

      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar-open' : ''}`}>
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
          <div>
            <p className="text-xs uppercase tracking-wider text-primary-100">Aarna Foundation</p>
            <h1 className="text-lg font-semibold text-white">Admin Panel</h1>
          </div>
          <button type="button" className="md:hidden text-white" onClick={() => setSidebarOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? 'admin-nav-link-active' : ''}`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <button type="button" onClick={handleLogout} className="admin-nav-link w-full">
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button type="button" className="md:hidden btn btn-outline px-3" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-4 w-4" />
          </button>
          <p className="text-sm text-neutral-500">Manage content & form submissions</p>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
