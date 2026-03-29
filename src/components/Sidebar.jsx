import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

export default function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard', fill: 1 },
    { path: '/security', label: 'Security & Sign-in', icon: 'security', fill: 0 },
    { path: '/audit', label: 'Audit Log', icon: 'history_edu', fill: 0 },
    { path: '/developer', label: 'Developer Portal', icon: 'terminal', fill: 0 },
  ];

  const handleNavClick = () => {
    if (setIsOpen) setIsOpen(false);
  };

  return (
    <aside className={`fixed left-0 top-0 h-full flex flex-col z-50 w-64 bg-surface-container-lowest border-r border-outline-variant/10 transform transition-transform duration-300 ease-in-out md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="px-8 py-8 flex items-center justify-between">
        <Link to="/dashboard" className="block group" onClick={handleNavClick}>
          <div className="flex items-baseline gap-0.5">
            <span className="text-xl font-extrabold tracking-tight text-white transition-colors">Aadhaar</span>
            <span className="text-xl font-light tracking-tight text-white/50 group-hover:text-white/80 transition-colors">Connect</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary mb-1 ml-0.5 shadow-[0_0_8px_rgba(75,226,119,0.6)] group-hover:shadow-[0_0_12px_rgba(75,226,119,0.9)] transition-shadow"></span>
          </div>
          <p className="text-[10px] font-body tracking-widest uppercase font-bold text-primary/80 mt-1">Verified Identity</p>
        </Link>
        <button
          className="md:hidden text-on-surface-variant hover:text-white"
          onClick={() => setIsOpen(false)}
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>
      </div>
      <nav className="flex-grow px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path === '/security' && location.pathname === '/app-detail');
          const isSecurityRoot = item.path === '/security';

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={handleNavClick}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-200 active:scale-[0.98] ${isActive
                  ? 'text-primary bg-surface-container-high shadow-lg shadow-black/20 before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-r-full before:bg-primary'
                  : 'text-on-surface-variant hover:text-white hover:bg-surface-container-low'
                }`}
            >
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: `'FILL' ${isActive ? 1 : 0}` }}>
                {item.icon}
              </span>
              <span className="font-body text-[11px] tracking-widest uppercase font-bold">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 mt-auto border-t border-outline-variant/5">
        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-4 px-4 rounded-xl border border-outline-variant/10 text-on-surface-variant hover:text-white hover:bg-surface-container-low transition-all">
          <span className="material-symbols-outlined text-sm">logout</span>
          <span className="font-body text-[11px] tracking-widest uppercase font-bold">Secure Logout</span>
        </button>
      </div>
    </aside>
  );
}
