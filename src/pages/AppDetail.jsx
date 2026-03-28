import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/DashboardLayout';

export default function AppDetail() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRevoke = () => {
    setIsModalOpen(false);
    toast.success('Access securely revoked for National Bank.', {
      icon: '🔒',
    });
  };
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto p-10 py-8">
        {/* Back Navigation */}
        <div className="mb-6 flex">
          <Link to="/security" className="flex items-center gap-2 text-on-surface-variant hover:text-white transition-colors group">
            <span className="material-symbols-outlined text-sm group-hover:-translate-x-1 transition-transform">arrow_back</span>
            <span className="text-sm font-semibold">Back to Security</span>
          </Link>
        </div>

        {/* Hero App Branding Section */}
        <section className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex items-start gap-8">
            <div className="w-24 h-24 rounded-3xl bg-surface-container-high flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>
              <div className="w-16 h-16 rounded-xl bg-surface-container-highest flex items-center justify-center text-white font-bold text-3xl z-10">
                NB
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-extrabold tracking-tight text-white mb-2">National Bank</h2>
              <div className="flex flex-col gap-1">
                <a className="text-primary font-medium hover:underline flex items-center gap-1 text-sm" href="https://nationalbank.com" target="_blank" rel="noreferrer">
                  nationalbank.com
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest bg-surface-container-highest text-on-surface-variant">Client ID</span>
                  <code className="text-xs font-mono text-on-surface-variant/80">nb_auth_99284_prod</code>
                </div>
              </div>
            </div>
          </div>
          <div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-3 rounded-xl bg-error-container text-on-error-container hover:bg-error hover:text-on-error transition-all font-bold flex items-center gap-2 active:scale-95"
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>cancel</span>
              Revoke Access
            </button>
          </div>
        </section>

        {/* Bento Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Permissions Status (Large Card) */}
          <div className="md:col-span-8 space-y-6">
            <div className="glass-card p-8 rounded-3xl border border-outline-variant/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">Application Permissions</h3>
                  <p className="text-on-surface-variant text-sm mt-1">Authorized on March 12, 2024</p>
                </div>
                <div className="px-4 py-1.5 rounded-full bg-secondary-container/30 text-secondary font-bold text-xs uppercase tracking-wider flex items-center gap-2 self-start sm:self-auto">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                  Active Authorization
                </div>
              </div>

              <div className="bg-surface-container-lowest p-6 rounded-2xl mb-8">
                <p className="text-on-surface text-sm leading-relaxed">
                  National Bank is currently authorized to access your verified Aadhaar claims to facilitate &quot;Instant KYC&quot; for premium banking services. This authorization is refreshed automatically upon session renewal.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-on-surface-variant">
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">event</span>
                    Expires: Sept 12, 2024
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">sync</span>
                    Last Sync: 2 hours ago
                  </span>
                </div>
              </div>

              <h4 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Verified Claims In Use</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Claim Chip 1 */}
                <div className="bg-surface-container-high p-4 rounded-2xl flex flex-col gap-3 group hover:bg-surface-container-highest transition-colors">
                  <div className="flex justify-between items-start">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">VERIFIED</span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-tighter text-on-surface-variant font-bold">Identity</p>
                    <p className="text-sm font-semibold text-white">Full Name</p>
                  </div>
                </div>

                {/* Claim Chip 2 */}
                <div className="bg-surface-container-high p-4 rounded-2xl flex flex-col gap-3 group hover:bg-surface-container-highest transition-colors">
                  <div className="flex justify-between items-start">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">VERIFIED</span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-tighter text-on-surface-variant font-bold">Eligibility</p>
                    <p className="text-sm font-semibold text-white">Age Over 18</p>
                  </div>
                </div>

                {/* Claim Chip 3 */}
                <div className="bg-surface-container-high p-4 rounded-2xl flex flex-col gap-3 group hover:bg-surface-container-highest transition-colors">
                  <div className="flex justify-between items-start">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">VERIFIED</span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-tighter text-on-surface-variant font-bold">Residence</p>
                    <p className="text-sm font-semibold text-white">Postal Code</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Insights */}
            <div className="p-8 rounded-3xl bg-surface-container-low border border-outline-variant/5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-primary">security</span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Advanced Protection Active</h4>
                  <p className="text-on-surface-variant text-sm mt-1 max-w-lg">
                    All data exchanged with National Bank is encrypted using your device&apos;s Secure Enclave. This app cannot access your raw Aadhaar number, only the verified claims listed above.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity (Timeline Card) */}
          <div className="md:col-span-4">
            <div className="bg-surface-container p-6 rounded-3xl h-full border border-outline-variant/10">
              <h3 className="text-xl font-bold text-white mb-8">Recent Activity</h3>
              <div className="relative space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-outline-variant/20">
                {/* Activity Item 1 */}
                <div className="relative pl-10">
                  <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-surface-container-highest border-4 border-surface-container flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Identity Token Issued</p>
                    <p className="text-xs text-on-surface-variant mt-1">Successful OIDC handshake for KYC verification.</p>
                    <p className="text-[10px] font-mono mt-2 text-primary/60">Today, 10:42 AM</p>
                  </div>
                </div>

                {/* Activity Item 2 */}
                <div className="relative pl-10">
                  <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-surface-container-highest border-4 border-surface-container flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Refresh Token Rotation</p>
                    <p className="text-xs text-on-surface-variant mt-1">Automated security credential rotation completed.</p>
                    <p className="text-[10px] font-mono mt-2 text-on-surface-variant/40">Yesterday, 11:15 PM</p>
                  </div>
                </div>

                {/* Activity Item 3 */}
                <div className="relative pl-10">
                  <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-surface-container-highest border-4 border-surface-container flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-on-surface-variant/40"></div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Consent Policy Updated</p>
                    <p className="text-xs text-on-surface-variant mt-1">User acknowledged updated privacy terms for National Bank.</p>
                    <p className="text-[10px] font-mono mt-2 text-on-surface-variant/40">March 12, 2024</p>
                  </div>
                </div>

                {/* Activity Item 4 */}
                <div className="relative pl-10">
                  <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-surface-container-highest border-4 border-surface-container flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-on-surface-variant/40"></div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Application Authorized</p>
                    <p className="text-xs text-on-surface-variant mt-1">Initial connection established via secure QR scan.</p>
                    <p className="text-[10px] font-mono mt-2 text-on-surface-variant/40">March 12, 2024</p>
                  </div>
                </div>
              </div>
              
              <Link to="/audit" className="w-full mt-10 py-3 rounded-xl border border-outline-variant/20 text-xs font-bold tracking-widest uppercase text-on-surface-variant hover:text-white hover:bg-surface-container-highest transition-all block text-center">
                View Full Audit Log
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#131313]/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-surface-container-highest border border-outline-variant/10 rounded-3xl p-8 max-w-sm w-full shadow-[0_24px_48px_rgba(0,0,0,0.5)]">
            <div className="w-12 h-12 rounded-full bg-error/10 flex items-center justify-center text-error mb-4">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Revoke Access?</h3>
            <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">This will immediately terminate National Bank's access to your verified claims. Services may be interrupted.</p>
            <div className="flex gap-4">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 px-4 rounded-xl font-bold text-on-surface hover:bg-surface-container-high transition-colors text-sm"
              >
                Cancel
              </button>
              <button 
                onClick={handleRevoke}
                className="flex-1 py-3 px-4 rounded-xl font-bold bg-error text-on-error hover:brightness-110 transition-all text-sm shadow-[0_8px_16px_rgba(220,38,38,0.2)]"
              >
                Revoke Stop
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
