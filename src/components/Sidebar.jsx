import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard', fill: 1 },
    { path: '/security', label: 'Security & Sign-in', icon: 'security', fill: 0 },
    { path: '/audit', label: 'Audit Log', icon: 'history_edu', fill: 0 },
    { path: '/developer', label: 'Developer Portal', icon: 'terminal', fill: 0 },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full flex flex-col z-40 w-64 bg-surface-container-lowest border-r border-outline-variant/5">
      <div className="px-8 py-8">
        <h1 className="text-xl font-black tracking-tighter text-white">AadhaarConnect</h1>
        <p className="text-[10px] font-body tracking-widest uppercase font-bold text-primary mt-1">Verified Identity</p>
      </div>
      <nav className="flex-grow px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path === '/security' && location.pathname === '/app-detail');
          const isSecurityRoot = item.path === '/security';
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-200 active:scale-[0.98] ${
                isActive 
                  ? 'text-primary bg-surface-container-high shadow-lg shadow-black/20' 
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
        <button className="w-full flex items-center justify-center gap-2 py-4 px-4 rounded-xl border border-outline-variant/10 text-on-surface-variant hover:text-white hover:bg-surface-container-low transition-all">
          <span className="material-symbols-outlined text-sm">logout</span>
          <span className="font-body text-[11px] tracking-widest uppercase font-bold">Secure Logout</span>
        </button>
      </div>
    </aside>
  );
}
