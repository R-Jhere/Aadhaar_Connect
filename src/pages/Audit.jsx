import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import Skeleton from '../components/Skeleton';

export default function Audit() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto p-10 py-8">
      {/* Hero Header */}
      <div className="mb-12 max-w-4xl">
        <h2 className="text-4xl font-black tracking-tight text-on-surface mb-3 flex items-center gap-4">
          <span className="text-on-surface-variant/40 text-2xl font-normal hidden lg:inline">/</span> Audit Logs
        </h2>
        <p className="text-on-surface-variant text-lg max-w-2xl leading-relaxed mt-2 lg:mt-0">
          A comprehensive immutable record of all cryptographic operations, authentication attempts, and data access requests within the AadhaarConnect ecosystem.
        </p>
      </div>

      {/* Metrics Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-surface-container-low p-8 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl">analytics</span>
          </div>
          <p className="text-on-surface-variant font-label text-xs tracking-widest uppercase mb-4">Total Events</p>
          {isLoading ? (
            <Skeleton className="h-12 w-32 mt-1 mb-2" />
          ) : (
            <h3 className="text-5xl font-black text-white">1,284</h3>
          )}
          <div className="mt-4 flex items-center gap-2 text-primary font-bold text-sm">
            <span className="material-symbols-outlined text-sm">trending_up</span>
            <span>+12% vs last 24h</span>
          </div>
        </div>
        
        <div className="bg-surface-container-low p-8 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-primary">
            <span className="material-symbols-outlined text-6xl">security_update_good</span>
          </div>
          <p className="text-on-surface-variant font-label text-xs tracking-widest uppercase mb-4">Health Status</p>
          <div className="flex items-center gap-3">
            {isLoading ? (
              <Skeleton className="h-12 w-16 mt-1 mb-2" />
            ) : (
              <h3 className="text-5xl font-black text-white">0</h3>
            )}
            <span className="bg-primary-container/20 text-primary-fixed-dim px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tighter">Alerts</span>
          </div>
          <p className="mt-4 text-on-surface-variant/60 text-sm">All cryptographic nodes online</p>
        </div>
        
        <div className="bg-surface-container-low p-8 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl">schedule</span>
          </div>
          <p className="text-on-surface-variant font-label text-xs tracking-widest uppercase mb-4">Last Event Recency</p>
          {isLoading ? (
            <Skeleton className="h-12 w-32 mt-1 mb-2" />
          ) : (
            <h3 className="text-5xl font-black text-white italic">2m <span className="text-2xl font-normal not-italic text-on-surface-variant">ago</span></h3>
          )}
          <p className="mt-4 text-on-surface-variant/60 text-sm">Syncing in real-time</p>
        </div>
      </div>

      {/* Log Actions */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        <div className="relative w-full md:w-96">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50">search</span>
          <input 
            className="w-full bg-surface-container-high border-none rounded-xl pl-12 pr-4 py-3 text-on-surface focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/40 transition-all focus:outline-none" 
            placeholder="Search operations, banks, or IDs..." 
            type="text"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-surface-container-high rounded-xl hover:bg-surface-container-highest transition-all text-sm font-bold active:scale-[0.98]">
            <span className="material-symbols-outlined text-lg">filter_list</span>
            Filter
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-primary-container text-on-primary-container rounded-xl hover:brightness-110 transition-all text-sm font-black active:scale-[0.98]">
            <span className="material-symbols-outlined text-lg">download</span>
            Export Log
          </button>
        </div>
      </div>

      {/* Activity Stream Timeline */}
      <div className="bg-surface-container-low rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/5 bg-surface-container-high/50">
          <h4 className="font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">history</span>
            Live Operation Stream
          </h4>
        </div>
        
        <div className="divide-y divide-white/5">
          {isLoading ? (
            <>
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="p-6 flex flex-col md:flex-row md:items-center gap-4 sm:gap-6">
                  <div className="flex flex-row md:flex-col gap-2 md:gap-1 min-w-[120px] items-baseline md:items-start">
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-3 w-16 mt-2" />
                  </div>
                  <Skeleton className="h-10 w-10 rounded-xl shrink-0 hidden sm:block" />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                       <Skeleton className="h-5 w-48" />
                       <Skeleton className="h-4 w-16 rounded" />
                    </div>
                    <Skeleton className="h-4 w-full max-w-md" />
                  </div>
                </div>
              ))}
            </>
          ) : (
            <>
              {/* Event 1 */}
              <div className="p-6 hover:bg-surface-container-high/30 transition-colors flex flex-col md:flex-row md:items-center gap-4 sm:gap-6">
                <div className="flex flex-row md:flex-col gap-2 md:gap-1 min-w-[120px] items-baseline md:items-start">
                  <span className="text-white font-black text-lg">14:22:10</span>
                  <span className="text-xs font-medium uppercase tracking-widest text-on-surface-variant">UTC Time</span>
                </div>
                <div className="h-10 w-10 rounded-xl bg-primary-container/10 hidden sm:flex items-center justify-center text-primary-container shrink-0">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>key</span>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1">
                    <span className="font-bold text-on-surface">Token issued to HDFC Bank</span>
                    <span className="bg-primary/10 text-primary-fixed-dim px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter border border-primary/20">Success</span>
                  </div>
                  <p className="text-on-surface-variant text-sm">OAuth2 client grant validated. Scopes: identity_verification, sign_document.</p>
                </div>
                <button className="text-on-surface-variant hover:text-white transition-colors self-end md:self-auto hidden sm:block">
                  <span className="material-symbols-outlined">info</span>
                </button>
              </div>
              
              {/* Event 2 */}
              <div className="p-6 hover:bg-surface-container-high/30 transition-colors flex flex-col md:flex-row md:items-center gap-4 sm:gap-6">
                <div className="flex flex-row md:flex-col gap-2 md:gap-1 min-w-[120px] items-baseline md:items-start">
                  <span className="text-white font-black text-lg">14:21:45</span>
                  <span className="text-xs font-medium uppercase tracking-widest text-on-surface-variant">UTC Time</span>
                </div>
                <div className="h-10 w-10 rounded-xl bg-secondary-container/10 hidden sm:flex items-center justify-center text-secondary-fixed-dim shrink-0">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1">
                    <span className="font-bold text-on-surface">Consent granted</span>
                    <span className="bg-secondary-container/20 text-secondary-fixed px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter border border-secondary-container/40">Verified</span>
                  </div>
                  <p className="text-on-surface-variant text-sm">Biometric cross-check completed against central registry. UID-XXXX-XXXX-8821.</p>
                </div>
                <button className="text-on-surface-variant hover:text-white transition-colors self-end md:self-auto hidden sm:block">
                  <span className="material-symbols-outlined">info</span>
                </button>
              </div>
              
              {/* Event 3 */}
              <div className="p-6 hover:bg-surface-container-high/30 transition-colors flex flex-col md:flex-row md:items-center gap-4 sm:gap-6">
                <div className="flex flex-row md:flex-col gap-2 md:gap-1 min-w-[120px] items-baseline md:items-start">
                  <span className="text-white font-black text-lg">14:20:12</span>
                  <span className="text-xs font-medium uppercase tracking-widest text-on-surface-variant">UTC Time</span>
                </div>
                <div className="h-10 w-10 rounded-xl bg-primary-container/10 hidden sm:flex items-center justify-center text-primary-container shrink-0">
                  <span className="material-symbols-outlined">task_alt</span>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1">
                    <span className="font-bold text-on-surface">OTP verified</span>
                    <span className="bg-primary/10 text-primary-fixed-dim px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter border border-primary/20">Success</span>
                  </div>
                  <p className="text-on-surface-variant text-sm">User session authorized via 2FA. Latency: 142ms. Client IP: 49.36.12.181.</p>
                </div>
                <button className="text-on-surface-variant hover:text-white transition-colors self-end md:self-auto hidden sm:block">
                  <span className="material-symbols-outlined">info</span>
                </button>
              </div>
              
              {/* Event 4 */}
              <div className="p-6 hover:bg-surface-container-high/30 transition-colors flex flex-col md:flex-row md:items-center gap-4 sm:gap-6">
                <div className="flex flex-row md:flex-col gap-2 md:gap-1 min-w-[120px] items-baseline md:items-start">
                  <span className="text-white font-black text-lg">14:18:55</span>
                  <span className="text-xs font-medium uppercase tracking-widest text-on-surface-variant">UTC Time</span>
                </div>
                <div className="h-10 w-10 rounded-xl bg-on-tertiary-container/10 hidden sm:flex items-center justify-center text-tertiary-container shrink-0">
                  <span className="material-symbols-outlined">pending</span>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1">
                    <span className="font-bold text-on-surface">OTP requested for login</span>
                    <span className="bg-surface-container-highest text-on-surface-variant px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter">Pending</span>
                  </div>
                  <p className="text-on-surface-variant text-sm">One-Time Password dispatched to registered mobile ending in +91 XXXX012.</p>
                </div>
                <button className="text-on-surface-variant hover:text-white transition-colors self-end md:self-auto hidden sm:block">
                  <span className="material-symbols-outlined">info</span>
                </button>
              </div>
            </>
          )}
        </div>
        
        <div className="p-6 bg-surface-container-lowest text-center">
          <button className="text-on-surface-variant hover:text-primary transition-colors font-bold text-sm tracking-wide uppercase">
            Load older events
          </button>
        </div>
      </div>
      </div>
    </DashboardLayout>
  );
}
