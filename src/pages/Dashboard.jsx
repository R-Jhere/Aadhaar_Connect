import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import Skeleton from '../components/Skeleton';

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto p-10 py-8 pb-24">
        {/* Security Alert Banner */}
        <section className="mb-8">
          <div className="relative overflow-hidden rounded-xl bg-error-container/10 border border-error/10 p-5 flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="bg-error/20 p-2 rounded-lg text-error flex-shrink-0">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <div className="flex-1">
              <h4 className="text-error font-bold text-sm uppercase tracking-wider">Unusual authentication attempt detected</h4>
              <p className="text-on-surface-variant text-sm mt-1">A sign-in attempt was blocked from Mumbai, India (IP: 192.168.1.1). If this wasn't you, please rotate your VID immediately.</p>
            </div>
            <button className="px-4 py-2 bg-error text-on-error rounded-lg text-xs font-bold hover:brightness-110 transition-all whitespace-nowrap">
              Secure Account
            </button>
          </div>
        </section>

        {/* Stats Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-surface-container-low rounded-xl p-6 flex flex-col justify-between">
            <span className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Apps Connected</span>
            <div className="flex items-baseline gap-2 mt-4">
              {isLoading ? (
                <>
                  <Skeleton className="w-12 h-10" />
                  <Skeleton className="w-20 h-4" />
                </>
              ) : (
                <>
                  <span className="text-4xl font-black text-white">12</span>
                  <span className="text-primary text-xs font-bold">+2 this month</span>
                </>
              )}
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-6 flex flex-col justify-between">
            <span className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Active Consents</span>
            <div className="flex items-baseline gap-2 mt-4">
              {isLoading ? (
                <>
                  <Skeleton className="w-12 h-10" />
                  <Skeleton className="w-24 h-4" />
                </>
              ) : (
                <>
                  <span className="text-4xl font-black text-white">08</span>
                  <span className="text-on-surface-variant text-xs">Revocable anytime</span>
                </>
              )}
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-6 flex flex-col justify-between">
            <span className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Last Activity</span>
            <div className="flex items-baseline gap-2 mt-4">
              {isLoading ? (
                <>
                  <Skeleton className="w-12 h-10" />
                  <Skeleton className="w-24 h-4" />
                </>
              ) : (
                <>
                  <span className="text-4xl font-black text-white">2m</span>
                  <span className="text-on-surface-variant text-xs">ago via DigiLocker</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Hero Section & Identity Map */}
        <section className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
          <div className="lg:col-span-3 glass-card rounded-2xl p-8 relative overflow-hidden flex flex-col justify-end min-h-[400px]">
            <div className="absolute inset-0 z-0 opacity-40">
              <img
                alt="Abstract Identity Map Visualization"
                className="w-full h-full object-cover grayscale mix-blend-overlay"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJvYKmxJ6OoAvRjowKxC2ujU5rX9dN1IzNSxQ_0zLlrswzf0oI1Uq3CyrgiaUqbOUI3rvWn7WOJVMRd2q_nSlG0lUqMLkX94oSZJUiBKpYZLDV1tx7POi2IYrh_HDiCzAWJ22Oj9eNKaBvI9FaFWNgg1tS-Xl5inRcFKgaw_2qPNmi29WjR-2nbqmnKkcTM7NSFFfLabVAytXunxUFB8pBrbyYEGigvupmTw_S_TZrEZ2ddJlGgiGbBE7b5oTlxKvHercnztLSjNM"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"></div>
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl font-black text-white tracking-tight leading-tight max-w-md">Your Secure Digital Footprint</h2>
              <p className="text-on-surface-variant mt-4 max-w-sm">Manage where and how your verified identity is shared across the digital ecosystem.</p>
              <div className="flex gap-4 mt-8">
                <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
                  Audit Map
                </button>
                <button className="border border-outline-variant/15 text-white px-6 py-3 rounded-xl font-bold hover:bg-white/5 transition-all">
                  View Settings
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-surface-container-low rounded-2xl p-6 h-full flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white tracking-tight">Recent Activity</h3>
                <Link to="/audit" className="text-primary text-xs font-bold uppercase tracking-widest hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                {/* Activity Item: HDFC */}
                <Link to="/app-detail" className="group flex items-center justify-between p-4 rounded-xl bg-surface-container-high hover:bg-surface-container-highest transition-all">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-surface-container-lowest flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">account_balance</span>
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">HDFC Bank</p>
                      <p className="text-xs text-on-surface-variant">KYC Re-verification</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">Active</span>
                  </div>
                </Link>

                {/* Activity Item: Zomato */}
                <Link to="/app-detail" className="group flex items-center justify-between p-4 rounded-xl bg-surface-container-high hover:bg-surface-container-highest transition-all">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-surface-container-lowest flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">restaurant</span>
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">Zomato</p>
                      <p className="text-xs text-on-surface-variant">Age Verification</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary"></span>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">Active</span>
                  </div>
                </Link>

                {/* Activity Item: DigiLocker */}
                <Link to="/app-detail" className="group flex items-center justify-between p-4 rounded-xl bg-surface-container-high hover:bg-surface-container-highest transition-all">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-surface-container-lowest flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">folder_shared</span>
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">DigiLocker</p>
                      <p className="text-xs text-on-surface-variant">Document Access</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary"></span>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">Active</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Identity Verification Status Card */}
        <section className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/5">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <div className="h-32 w-32 rounded-full border-4 border-primary/20 flex items-center justify-center">
                <div className="h-24 w-24 rounded-full bg-primary-container/20 flex items-center justify-center backdrop-blur-3xl">
                  <span className="material-symbols-outlined text-primary text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-primary text-on-primary text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-tighter">Level 3</div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-black text-white">Biometric Vault Locked</h3>
              <p className="text-on-surface-variant mt-2">Your Aadhaar biometrics are currently locked. You will need to unlock them via this dashboard before attempting any fingerprint or iris authentication.</p>
            </div>
            <div className="w-full md:w-auto mt-4 md:mt-0">
              <button className="w-full md:w-auto bg-surface-container-highest text-white px-8 py-4 rounded-xl font-bold border border-outline-variant/10 hover:bg-surface-container-high transition-all">
                Configure Biometrics
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* FAB for quick actions */}
      <div className="fixed bottom-8 right-8 z-50 hidden md:block">
        <button className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-[0px_24px_48px_rgba(34,197,94,0.3)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
          <span className="material-symbols-outlined text-3xl">qr_code_scanner</span>
        </button>
      </div>
    </DashboardLayout>
  );
}
