import { useState } from 'react';
import Sidebar from './Sidebar';

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background font-body text-on-surface selection:bg-primary/30 flex w-full">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="flex-1 flex flex-col min-w-0 md:ml-64 w-full">
        {/* Top Header */}
        <header className="fixed top-0 right-0 left-0 md:left-64 h-20 flex justify-between items-center px-6 md:px-10 z-30 bg-background/80 backdrop-blur-xl border-b border-outline-variant/5">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden h-10 w-10 flex items-center justify-center rounded-xl bg-surface-container-low border border-outline-variant/10 text-on-surface-variant hover:text-white transition-all active:scale-95"
              onClick={() => setIsSidebarOpen(true)}
            >
              <span className="material-symbols-outlined text-xl">menu</span>
            </button>
            <div className="h-10 w-10 rounded-xl bg-surface-container-high border border-outline-variant/10 items-center justify-center overflow-hidden shadow-inner hidden sm:flex">
              <img
                alt="User Profile Avatar"
                className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcv7hM-8RZaBr7YVjLHii1aGvGD_gkqgCi4VVYQSow7ou3_bVcQSnJHsJcVUuysutTE7d4JJNVvoZ6-Jx6Q5Cws_sgc5x0WHopmuLYb072KuRYJXAnijsDw9OM2WEkqwMQDsEp--y3d4a1HsRY5smmyVjwssd2qfgQaFYnFbz0XwDVLCcxfd-qDc3LT7g5YDEdzPMTLEJ2bmmiweTURQ1GFGAaL9TfzJzfMXxhop5cxbcphpnFozi8VGJEg4BT34WfL8ypuGWO300"
              />
            </div>
            <div className="hidden sm:block">
              <span className="font-body text-sm font-bold text-white block leading-tight">John Doe</span>
              <span className="text-[10px] text-on-surface-variant font-mono tracking-[0.2em] font-medium uppercase">**** **** 3456</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-surface-container-low border border-outline-variant/10 text-on-surface-variant hover:text-white transition-all group">
              <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">notifications</span>
            </button>
            <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-surface-container-low border border-outline-variant/10 text-on-surface-variant hover:text-white transition-all group">
              <span className="material-symbols-outlined text-xl group-hover:rotate-45 transition-transform">settings</span>
            </button>
          </div>
        </header>

        <main className="flex-1 relative pt-20">
          {children}
        </main>
      </div>
    </div>
  );
}
