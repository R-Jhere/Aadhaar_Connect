import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, ShieldCheck, History, Code2, LogOut, Bell, Settings, User, Fingerprint } from 'lucide-react';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const userName = localStorage.getItem('ac_userName') || 'User';
  const maskedAadhaar = localStorage.getItem('ac_maskedAadhaar') || 'XXXX XXXX XXXX';

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { path: '/dashboard/security', icon: ShieldCheck, label: 'Security & Sign-In' },
    { path: '/dashboard/audit', icon: History, label: 'Audit Log' },
    { path: '/dashboard/developer', icon: Code2, label: 'Developer Portal' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('ac_userName');
    localStorage.removeItem('ac_maskedAadhaar');
    localStorage.removeItem('ac_userHash');
    localStorage.removeItem('ac_claims');
    navigate('/');
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-56 bg-vault-surface-low border-r border-vault-outline-variant/10 flex flex-col fixed h-full z-20">
        <div className="p-5 border-b border-vault-outline-variant/10">
          <div className="flex items-center gap-2">
            <Fingerprint className="w-5 h-5 text-vault-primary" />
            <span className="text-base font-bold text-white tracking-tight">AadhaarConnect</span>
          </div>
          <div className="flex items-center gap-1.5 mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-widest font-medium">Encrypted</p>
          </div>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                  ? 'bg-vault-primary/10 text-vault-primary'
                  : 'text-vault-on-surface-variant hover:text-white hover:bg-vault-surface-high/40'
                }`
              }
            >
              <item.icon className="w-[18px] h-[18px]" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* User + Logout */}
        <div className="p-3 border-t border-vault-outline-variant/10">
          <div className="flex items-center gap-2.5 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-vault-surface-high flex items-center justify-center">
              <User className="w-4 h-4 text-vault-on-surface-variant" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{userName}</p>
              <p className="text-[10px] text-vault-outline font-mono">{maskedAadhaar}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-vault-on-surface-variant hover:text-red-400 hover:bg-red-500/8 transition-colors"
          >
            <LogOut className="w-[18px] h-[18px]" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 ml-56 flex flex-col min-h-screen">
        <header className="h-14 border-b border-vault-outline-variant/10 bg-vault-surface-low/80 backdrop-blur-md flex items-center justify-end px-6 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg text-vault-on-surface-variant hover:text-white hover:bg-vault-surface-high/40 transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-vault-primary" />
            </button>
            <button className="p-2 rounded-lg text-vault-on-surface-variant hover:text-white hover:bg-vault-surface-high/40 transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
