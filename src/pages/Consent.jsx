import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

export default function Consent() {
  const navigate = useNavigate();
  const [stateConsent, setStateConsent] = useState(true);
  const [mobileConsent, setMobileConsent] = useState(false);

  const handleApprove = () => {
    navigate('/success');
  };

  const handleDeny = () => {
    navigate('/');
  };

  return (
    <div className="bg-background text-on-background font-body min-h-screen flex flex-col">
      <TopNavBar />
      
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
        {/* Progress Stepper */}
        <div className="w-full max-w-xl mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-surface-container-high -translate-y-1/2 z-0"></div>
            <div className="absolute top-1/2 left-0 w-3/4 h-0.5 bg-primary -translate-y-1/2 z-0"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-xs">1</div>
              <span className="absolute -bottom-6 text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold">Auth</span>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-xs">2</div>
              <span className="absolute -bottom-6 text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold">Verify</span>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold ring-4 ring-background">3</div>
              <span className="absolute -bottom-6 text-[10px] uppercase tracking-widest text-primary font-bold">Consent</span>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold text-xs">4</div>
              <span className="absolute -bottom-6 text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold">Ready</span>
            </div>
          </div>
        </div>

        {/* Consent Card */}
        <div className="w-full max-w-2xl bg-surface-container-high bg-opacity-70 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-[0px_24px_48px_rgba(0,0,0,0.4)] relative border border-outline-variant/15">
          {/* Asymmetric Header Accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl -mr-16 -mt-16 rounded-full"></div>
          
          <div className="p-8 md:p-12 relative z-10">
            <div className="flex items-start justify-between mb-8">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-on-surface mb-2">Review Data Request</h1>
                <p className="text-on-surface-variant max-w-md">Third-party application <span className="text-primary font-medium">FinanceFlow Pro</span> is requesting access to your verified identity claims.</p>
              </div>
              <div className="bg-surface-container-highest p-3 rounded-2xl">
                <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
              </div>
            </div>

            <div className="space-y-4 mb-10">
              {/* Required: Name */}
              <div className="flex items-center justify-between p-5 rounded-2xl bg-surface-container-low transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary">person</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-on-surface">Full Name</span>
                      <span className="text-[10px] bg-outline-variant/30 text-outline px-1.5 py-0.5 rounded uppercase tracking-tighter">Required</span>
                    </div>
                    <p className="text-xs text-on-surface-variant">Used for identity validation</p>
                  </div>
                </div>
                <div className="relative inline-flex items-center cursor-not-allowed opacity-50">
                  <div className="w-11 h-6 bg-primary rounded-full transition-colors"></div>
                  <div className="absolute left-6 w-4 h-4 bg-white rounded-full transition-transform"></div>
                </div>
              </div>

              {/* Required: Age */}
              <div className="flex items-center justify-between p-5 rounded-2xl bg-surface-container-low transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary">cake</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-on-surface">Age over 18</span>
                      <span className="text-[10px] bg-outline-variant/30 text-outline px-1.5 py-0.5 rounded uppercase tracking-tighter">Required</span>
                    </div>
                    <p className="text-xs text-on-surface-variant">Proof of adulthood for financial services</p>
                  </div>
                </div>
                <div className="relative inline-flex items-center cursor-not-allowed opacity-50">
                  <div className="w-11 h-6 bg-primary rounded-full transition-colors"></div>
                  <div className="absolute left-6 w-4 h-4 bg-white rounded-full transition-transform"></div>
                </div>
              </div>

              {/* Optional: State */}
              <div className="flex items-center justify-between p-5 rounded-2xl bg-surface-container-high hover:bg-surface-container-highest transition-all duration-200 group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">location_on</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-on-surface">State of residence</span>
                      <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded uppercase tracking-tighter">Optional</span>
                    </div>
                    <p className="text-xs text-on-surface-variant">Regional service optimization</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={stateConsent}
                    onChange={(e) => setStateConsent(e.target.checked)}
                  />
                  <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              {/* Optional: Mobile */}
              <div className="flex items-center justify-between p-5 rounded-2xl bg-surface-container-high hover:bg-surface-container-highest transition-all duration-200 group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">phone_iphone</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-on-surface">Mobile linked</span>
                      <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded uppercase tracking-tighter">Optional</span>
                    </div>
                    <p className="text-xs text-on-surface-variant">Two-factor authentication support</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={mobileConsent}
                    onChange={(e) => setMobileConsent(e.target.checked)}
                  />
                  <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <button 
                onClick={handleApprove}
                className="flex-grow bg-gradient-to-br from-primary to-primary-container text-on-primary-container font-bold py-4 px-8 rounded-xl shadow-[0_8px_20px_-4px_rgba(75,226,119,0.3)] hover:shadow-[0_12px_24px_-4px_rgba(75,226,119,0.5)] active:scale-[0.98] transition-all text-center"
              >
                Approve selected
              </button>
              <button 
                onClick={handleDeny}
                className="md:w-1/3 bg-transparent border border-outline-variant/30 text-on-surface-variant font-medium py-4 px-8 rounded-xl hover:bg-surface-container-highest hover:text-on-surface transition-all duration-200 text-center"
              >
                Deny all
              </button>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
              <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">End-to-End Encrypted Handshake</p>
            </div>
          </div>
        </div>

        {/* Security Badge */}
        <div className="mt-12 flex gap-8 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
          <img className="h-10 w-auto object-contain" alt="Official government digital identity verification seal with holographic patterns and security emblems" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRcPBHjP-B-H8JFCtExSREYVjZlxkMrqZlOKsEkiVsRFJ4v3cgKDcYGlfzya4wKnNzsuCfaqVK3GdR2QaWnCqYiBnT1dqqyUdfjJX1hG_0IZBMjzpoUMD_vfI6mlgzgcgyMSJaYEI768029OA-TT9enX-V5AE9LumV9Ivx73W4oEyi9ZuLuV0GVEJVIGhR9nBXii6ooTa-lrKu7-anKLfAEu_fwz1qi1aSkS8xa4M_ymv94qtQLzxb-sNc2v-4KW-OC19pbFU8cjM" />
          <img className="h-10 w-auto object-contain" alt="Data privacy compliance badge featuring a shield and digital lock icon with futuristic aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIo1pNMUMQsbkvrgv1G8nnM4j27siM2s8cyPhiPk5gV8lw45gpg1AcPZCsxdOGsNw57tUbPBsJgxGfWAN3bLm2_wfYCS_azu4LvqXhVlNnHddX3LcovTBss6OCC-7N7cKNoc-NkGWXN29wnAjMlMnKaW7vQto1W3B1z5w01tVVNx-Tz5auEd-1T8fcxOolefn4TZ46XwVXpFB38R4cobpxW5GmvbCPeB4fMBSH28bJ6rrL5DEHamB87zn8LPO_mNu6llsDqacmLyw" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
