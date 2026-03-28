import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/DashboardLayout';
import Skeleton from '../components/Skeleton';

export default function Developer() {
  const [showSecret, setShowSecret] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    toast.success(`${type} copied to clipboard`, {
      icon: '📋',
      style: {
        background: '#1a1a1a',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.1)'
      }
    });
  };
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto p-10 py-8">
        <div className="mb-8 flex items-center gap-4">
          <h2 className="text-3xl font-black text-white">Developer Portal</h2>
          <div className="h-6 w-[1px] bg-outline-variant opacity-30"></div>
          <span className="text-sm text-on-surface-variant font-medium uppercase tracking-tighter">Integrate Aadhaar-based authentication</span>
        </div>

        {/* Bento Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-surface-container-low p-6 rounded-xl flex flex-col justify-between group hover:bg-surface-container transition-all">
            <div className="flex justify-between items-start mb-8">
              <span className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">API Requests</span>
              <div className="p-2 rounded-lg bg-primary-container/10 text-primary">
                <span className="material-symbols-outlined">analytics</span>
              </div>
            </div>
            <div>
              {isLoading ? (
                <>
                  <Skeleton className="h-10 w-24 mb-2 mt-4" />
                  <Skeleton className="h-4 w-32" />
                </>
              ) : (
                <>
                  <div className="text-4xl font-black text-white tracking-tighter">4,291</div>
                  <div className="text-xs text-primary mt-2 flex items-center gap-1 font-medium">
                    <span className="material-symbols-outlined text-sm">trending_up</span>
                    +12.4% from last period
                  </div>
                </>
              )}
            </div>
          </div>
          
          <div className="md:col-span-2 bg-surface-container-low p-6 rounded-xl overflow-hidden relative group">
            <div className="relative z-10">
              <span className="text-on-surface-variant text-xs font-bold uppercase tracking-widest mb-6 block">System Status</span>
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
                    <div className="absolute inset-0 w-3 h-3 rounded-full bg-primary blur-sm"></div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white leading-none">Auth Gateway</p>
                    <p className="text-[11px] text-on-surface-variant mt-1">Operational (99.9% Uptime)</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                    <div className="absolute inset-0 w-3 h-3 rounded-full bg-primary blur-sm"></div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white leading-none">KYC Pipeline</p>
                    <p className="text-[11px] text-on-surface-variant mt-1">Active (Processing Latency: 42ms)</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -right-12 -bottom-12 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-symbols-outlined text-[120px]">database</span>
            </div>
          </div>
        </div>

        {/* Main Interactive Area */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Register New App */}
          <section className="lg:col-span-2">
            <div className="glass-card p-8 rounded-xl border-l-4 border-primary">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary">add_box</span>
                <h3 className="text-lg font-bold text-white tracking-tight">Register New App</h3>
              </div>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant ml-1">App Name</label>
                  <input 
                    className="w-full bg-surface-container-high border-none rounded-xl px-5 py-4 text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                    placeholder="e.g. My Secure Portal" 
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant ml-1">Redirect URI</label>
                  <input 
                    className="w-full bg-surface-container-high border-none rounded-xl px-5 py-4 text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                    placeholder="https://api.myapp.com/callback" 
                    type="url"
                  />
                </div>
                <button 
                  className="w-full bg-gradient-to-r from-[#4be277] to-[#22c55e] py-4 rounded-xl text-on-primary font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all shadow-lg shadow-primary/20 mt-4" 
                  type="submit"
                >
                  <span className="material-symbols-outlined text-xl">rocket_launch</span>
                  Create Application
                </button>
              </form>
            </div>
            
            {/* Developer Documentation Teaser */}
            <div className="mt-8 bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10">
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Need help? Check our <a className="text-primary hover:underline" href="#">Quickstart Guide</a> to implement Aadhaar e-KYC in under 15 minutes.
              </p>
            </div>
          </section>

          {/* Registered Applications */}
          <section className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[10px] uppercase tracking-widest font-black text-on-surface-variant">Registered Applications (1)</h3>
              <button className="text-xs text-primary font-bold hover:underline">View All</button>
            </div>
            
            {isLoading ? (
              <div className="bg-surface-container-low rounded-xl overflow-hidden p-6">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <Skeleton className="w-12 h-12 rounded-xl shrink-0" />
                    <div>
                      <Skeleton className="h-6 w-40 mb-2" />
                      <Skeleton className="h-4 w-28 rounded-full" />
                    </div>
                  </div>
                  <Skeleton className="w-6 h-6 rounded shrink-0" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <div className="bg-surface-container-lowest p-4 rounded-lg">
                    <Skeleton className="h-3 w-16 mb-4" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                  <div className="bg-surface-container-lowest p-4 rounded-lg">
                    <Skeleton className="h-3 w-20 mb-4" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                </div>
                <div className="border-t border-outline-variant/10 pt-6">
                  <Skeleton className="h-14 w-full rounded-xl" />
                </div>
              </div>
            ) : (
              <div className="bg-surface-container-low rounded-xl overflow-hidden group">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center border border-outline-variant/10">
                        <span className="material-symbols-outlined text-primary text-3xl">medical_services</span>
                      </div>
                      <div>
                        <h4 className="text-xl font-black text-white leading-tight">MedSecure App</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="w-2 h-2 rounded-full bg-primary"></span>
                          <span className="text-[10px] uppercase tracking-widest font-bold text-on-secondary-container bg-secondary-container/30 px-2 py-0.5 rounded-full">Active Production</span>
                        </div>
                      </div>
                    </div>
                    <button className="text-on-surface-variant hover:text-white transition-colors">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="bg-surface-container-lowest p-4 rounded-lg">
                      <label className="text-[9px] uppercase tracking-widest font-black text-on-surface-variant mb-2 block">Client ID</label>
                      <div className="flex items-center justify-between">
                        <code className="text-sm text-primary font-mono tracking-tight">ms_live_49k2_9a21</code>
                        <button 
                          onClick={() => copyToClipboard('ms_live_49k2_9a21', 'Client ID')}
                          className="text-on-surface-variant hover:text-primary transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">content_copy</span>
                        </button>
                      </div>
                    </div>
                    
                    <div className="bg-surface-container-lowest p-4 rounded-lg">
                      <label className="text-[9px] uppercase tracking-widest font-black text-on-surface-variant mb-2 block">Client Secret</label>
                      <div className="flex items-center justify-between">
                        <code className="text-sm text-on-surface-variant font-mono tracking-tight">
                          {showSecret ? 'sec_live_a1b2c3d4e5f6g7h8' : '••••••••••••••••••••••••'}
                        </code>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => setShowSecret(!showSecret)}
                            className="text-on-surface-variant hover:text-primary transition-colors"
                            title={showSecret ? "Hide Secret" : "Show Secret"}
                          >
                            <span className="material-symbols-outlined text-sm">
                              {showSecret ? 'visibility_off' : 'visibility'}
                            </span>
                          </button>
                          <button 
                            onClick={() => copyToClipboard('sec_live_a1b2c3d4e5f6g7h8', 'Client Secret')}
                            className="text-on-surface-variant hover:text-primary transition-colors"
                            title="Copy Secret"
                          >
                            <span className="material-symbols-outlined text-sm">content_copy</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-outline-variant/10 pt-6">
                    <div className="bg-surface-container-high/50 px-6 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 rounded-xl">
                      <div>
                        <label className="text-[10px] uppercase tracking-widest font-black text-on-surface-variant mb-2 block">OAuth 2.0 Endpoints</label>
                        <div className="flex items-center gap-4 text-xs">
                          <span className="text-on-surface font-mono">/authorize</span>
                          <span className="text-on-surface font-mono">/token</span>
                          <span className="text-on-surface font-mono">/userinfo</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                          <div className="w-6 h-6 rounded-full border-2 border-surface bg-primary/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>key</span>
                          </div>
                          <div className="w-6 h-6 rounded-full border-2 border-surface bg-primary/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-[10px]">fingerprint</span>
                          </div>
                        </div>
                        <span className="text-[10px] text-on-surface-variant font-medium">openid, profile, aadhaar_number</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
