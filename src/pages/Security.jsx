import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import Skeleton from '../components/Skeleton';

export default function Security() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Mock API loading state
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto p-10 py-8">
      {/* Header Section */}
      <div className="mb-12">
        <h2 className="text-4xl font-extrabold tracking-tight text-white mb-2">Connected Ecosystem</h2>
        <p className="text-on-surface-variant text-lg max-w-2xl">Manage third-party applications and services securely linked to your digital identity.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Vault Integrity Card */}
        <section className="col-span-1 lg:col-span-5 relative">
          <div className="glass-card p-8 rounded-3xl relative overflow-hidden h-full flex flex-col justify-between">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
                <span className="text-primary font-bold tracking-widest text-xs uppercase">Vault Integrity Status</span>
              </div>
              <h3 className="text-5xl font-black text-white mb-4">Optimal</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                  Your digital vault is operating under maximum security parameters. All active sessions are encrypted using military-grade protocols.
              </p>
              <div className="space-y-4">
                <div className="bg-surface-container-lowest p-4 rounded-xl flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary-fixed">verified_user</span>
                  <div>
                    <p className="text-xs text-on-surface-variant uppercase tracking-tighter">Encryption Protocol</p>
                    <p className="text-sm font-mono font-bold text-white">256-bit AES (Advanced Encryption Standard)</p>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-4 rounded-xl flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary-fixed">hub</span>
                  <div>
                    <p className="text-xs text-on-surface-variant uppercase tracking-tighter">Node Distribution</p>
                    <p className="text-sm font-mono font-bold text-white">Multi-regional Redundancy Enabled</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/10 blur-[80px] rounded-full"></div>
          </div>
        </section>

        {/* Authorized Applications */}
        <section className="col-span-1 lg:col-span-7 space-y-6">
          <div className="flex justify-between items-end mb-2">
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-on-surface-variant">Authorized Applications</h4>
            {!isLoading && <span className="text-xs text-primary font-medium">3 Active Connections</span>}
          </div>
          
          {isLoading ? (
            <>
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-surface-container-low p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-6 w-full sm:w-auto">
                    <Skeleton className="w-14 h-14 rounded-xl shrink-0" />
                    <div>
                      <Skeleton className="h-6 w-40 mb-3" />
                      <div className="flex gap-2">
                        <Skeleton className="h-5 w-16 rounded-full" />
                        <Skeleton className="h-5 w-20 rounded-full" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto mt-2 sm:mt-0">
                    <div className="flex flex-col gap-2">
                      <Skeleton className="h-3 w-10" />
                      <Skeleton className="h-4 w-14" />
                    </div>
                    <Skeleton className="h-10 w-24 rounded-xl" />
                  </div>
                </div>
              ))}
            </>
          ) : (
            <>
              {/* App List Item 1 */}
              <div className="bg-surface-container-low p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between hover:bg-surface-container-high transition-all group gap-4">
                <div className="flex items-center gap-6 w-full sm:w-auto">
                  <div className="w-14 h-14 rounded-xl bg-surface-container-highest flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform shrink-0">
                      NB
                  </div>
                  <div>
                    <h5 className="text-white font-bold text-lg leading-tight">National Bank</h5>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase">name</span>
                      <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase">age_over_18</span>
                      <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase">address</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto mt-2 sm:mt-0">
                  <div className="block">
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Expiry</p>
                    <p className="text-sm font-medium text-white">28 days</p>
                  </div>
                  <Link to="/app-detail" className="px-5 py-2.5 rounded-xl border border-outline-variant text-sm font-bold text-white hover:bg-white/5 transition-colors whitespace-nowrap">Manage</Link>
                </div>
              </div>
              
              {/* App List Item 2 */}
              <div className="bg-surface-container-low p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between hover:bg-surface-container-high transition-all group gap-4">
                <div className="flex items-center gap-6 w-full sm:w-auto">
                  <div className="w-14 h-14 rounded-xl bg-surface-container-highest flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform shrink-0">
                      GH
                  </div>
                  <div>
                    <h5 className="text-white font-bold text-lg leading-tight">Global Health</h5>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase">name</span>
                      <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase">blood_group</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto mt-2 sm:mt-0">
                  <div className="block">
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Expiry</p>
                    <p className="text-sm font-medium text-white">142 days</p>
                  </div>
                  <Link to="/app-detail" className="px-5 py-2.5 rounded-xl border border-outline-variant text-sm font-bold text-white hover:bg-white/5 transition-colors whitespace-nowrap">Manage</Link>
                </div>
              </div>
              
              {/* App List Item 3 */}
              <div className="bg-surface-container-low p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between hover:bg-surface-container-high transition-all group gap-4">
                <div className="flex items-center gap-6 w-full sm:w-auto">
                  <div className="w-14 h-14 rounded-xl bg-surface-container-highest flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform shrink-0">
                      TL
                  </div>
                  <div>
                    <h5 className="text-white font-bold text-lg leading-tight">TechRent Logistics</h5>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase">phone_number</span>
                      <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase">address</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto mt-2 sm:mt-0">
                  <div className="block">
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Expiry</p>
                    <p className="text-sm font-medium text-error">3 days</p>
                  </div>
                  <Link to="/app-detail" className="px-5 py-2.5 rounded-xl border border-outline-variant text-sm font-bold text-white hover:bg-white/5 transition-colors whitespace-nowrap">Manage</Link>
                </div>
              </div>
            </>
          )}
        </section>
      </div>

      {/* Feature Highlights Bento Section */}
      <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-low p-8 rounded-3xl group cursor-default">
          <div className="w-12 h-12 bg-surface-container-highest rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <span className="material-symbols-outlined">vpn_key</span>
          </div>
          <h6 className="text-xl font-bold text-white mb-2">Zero-Knowledge Proof</h6>
          <p className="text-sm text-on-surface-variant leading-relaxed">Validate your identity without ever sharing raw biometric data or sensitive identifiers with third parties.</p>
        </div>
        
        <div className="bg-surface-container-low p-8 rounded-3xl group cursor-default">
          <div className="w-12 h-12 bg-surface-container-highest rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <span className="material-symbols-outlined">auto_delete</span>
          </div>
          <h6 className="text-xl font-bold text-white mb-2">Auto-Revoke Rules</h6>
          <p className="text-sm text-on-surface-variant leading-relaxed">Set custom expiration timelines for data access. Permissions are automatically severed when goals are met.</p>
        </div>
        
        <div className="bg-surface-container-low p-8 rounded-3xl group cursor-default">
          <div className="w-12 h-12 bg-surface-container-highest rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <span className="material-symbols-outlined">analytics</span>
          </div>
          <h6 className="text-xl font-bold text-white mb-2">Real-time Audits</h6>
          <p className="text-sm text-on-surface-variant leading-relaxed">Instant alerts for any attempt to access your vault, with comprehensive logging and forensic-ready audit trails.</p>
        </div>
      </section>
      </div>
    </DashboardLayout>
  );
}
