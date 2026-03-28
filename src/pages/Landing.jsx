import { Link } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

export default function Landing() {
  return (
    <div className="flex flex-col min-h-screen">
      <TopNavBar />
      <main className="flex-grow hero-gradient">
        {/* Hero Section */}
        <section className="relative px-6 pt-24 pb-32 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-3/5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/30 border border-outline-variant/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-[10px] uppercase tracking-[0.08em] font-semibold text-secondary">Zero-Knowledge Identity</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-on-background leading-[1.1]">
              Login with Aadhaar.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Without sharing your Aadhaar.</span>
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-xl mb-10 leading-relaxed">
              Verify identities with enterprise-grade security using Virtual IDs (VID). We provide the trust layer while ensuring sensitive data never leaves the user's control.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/vid" className="btn-gradient text-on-primary-container font-bold px-8 py-4 rounded-xl shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all text-center flex items-center justify-center gap-2 group">
                Verify with AadhaarConnect
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
              <button className="bg-surface-container-high text-on-surface font-semibold px-8 py-4 rounded-xl border border-outline-variant/15 hover:bg-surface-container-highest transition-all">
                View API Docs
              </button>
            </div>
          </div>

          {/* Visual Asset: Floating Identity Card */}
          <div className="w-full md:w-2/5 flex justify-center relative">
            <div className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full"></div>
            <div className="glass-card p-8 rounded-[2rem] shadow-2xl relative z-10 w-full max-w-sm border-t border-l border-white/10">
              <div className="flex justify-between items-start mb-12">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>shield_with_heart</span>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">Status</div>
                  <div className="text-primary text-xs font-bold">ENCRYPTED</div>
                </div>
              </div>

              <div className="space-y-6 mb-12">
                <div className="h-2 w-3/4 bg-surface-container-highest rounded-full"></div>
                <div className="h-2 w-1/2 bg-surface-container-highest rounded-full"></div>
                <div className="h-10 w-full bg-surface-container-lowest rounded-lg border border-outline-variant/10 flex items-center px-4">
                  <span className="text-xs font-mono text-secondary">VID: **** **** 9012</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden">
                  <img
                    alt="User"
                    className="w-full h-full object-cover grayscale opacity-80"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxdMaV1Y2ZyKThzdTkLPFvCDiPrbLbvJTnlKFJXDEhR_2rqbew80Y9WYVIt9Bg5axpNM_IjjQ0nREUhnFErofMhATrXoFJ4xo5DPWdRa9zJdnDfEKPaWaBe-d7hHlKGFLSxLLM6XbqeFpZ6dGJBlpSohQXS2kWztDjkQmVZx3jSZJtx32eCeTCyP0dsKFxPYaSnHiwQJRoepYENCnA4QAil-rqKUhhRi0CJ5ExyqUy4IP9OgIrLMwiGgzCJG-gOGqt9Cs2r0FYX3I"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold">Verified Individual</div>
                  <div className="text-[10px] text-on-surface-variant">Auth Hash: 0x92f...A1</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="bg-surface-container-lowest py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface-variant/60 mb-12">Trusted by Industry Leaders</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 items-center opacity-40 hover:opacity-100 transition-opacity duration-500">
              {/* Fintech */}
              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-3xl">account_balance</span>
                  <span className="font-bold text-xl tracking-tighter">FINTECH</span>
                </div>
                <span className="text-[9px] tracking-widest text-on-surface-variant uppercase">Financial Systems</span>
              </div>
              {/* Gov */}
              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-3xl">account_balance_wallet</span>
                  <span className="font-bold text-xl tracking-tighter">GOV.SEC</span>
                </div>
                <span className="text-[9px] tracking-widest text-on-surface-variant uppercase">Public Sector</span>
              </div>
              {/* Health */}
              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-3xl">medical_services</span>
                  <span className="font-bold text-xl tracking-tighter">HEALTH.ID</span>
                </div>
                <span className="text-[9px] tracking-widest text-on-surface-variant uppercase">Medical Infrastructure</span>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section className="max-w-7xl mx-auto px-6 py-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 glass-card p-10 rounded-[2rem] flex flex-col justify-between min-h-[400px]">
              <div>
                <span className="material-symbols-outlined text-primary text-4xl mb-6">lock_open</span>
                <h3 className="text-3xl font-bold mb-4">Zero-Retention Architecture</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed max-w-md">
                  We don't store Aadhaar numbers. Our bridge converts Aadhaar inputs into temporary, secure Virtual IDs for one-time verification.
                </p>
              </div>
              <div className="mt-8 pt-8 border-t border-outline-variant/10 flex items-center justify-between">
                <span className="text-sm font-medium text-secondary">99.9% API Uptime</span>
                <span className="text-sm text-on-surface-variant">Enterprise SLA</span>
              </div>
            </div>

            <div className="bg-surface-container-high p-10 rounded-[2rem] flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>speed</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Instant e-KYC</h3>
              <p className="text-on-surface-variant text-sm">Onboard users in under 15 seconds with seamless SDK integration.</p>
            </div>

            <div className="bg-surface-container-high p-10 rounded-[2rem] flex flex-col">
              <span className="material-symbols-outlined text-secondary text-3xl mb-6">integration_instructions</span>
              <h3 className="text-xl font-bold mb-2">REST API</h3>
              <p className="text-on-surface-variant text-sm mb-6">Developer-first integration with three lines of code.</p>
              <div className="mt-auto bg-surface-container-lowest p-4 rounded-xl font-mono text-[10px] text-primary/70">
                GET /v1/verify/identity<br />
                Auth: Bearer {`{token}`}
              </div>
            </div>

            <div className="md:col-span-2 glass-card p-10 rounded-[2rem] relative overflow-hidden group">
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                <div className="w-full md:w-1/2">
                  <h3 className="text-3xl font-bold mb-4">The Digital Vault Compliance</h3>
                  <p className="text-on-surface-variant text-base">Fully compliant with UIDAI regulations and the latest Digital Personal Data Protection (DPDP) Act guidelines.</p>
                </div>
                <div className="w-full md:w-1/2 flex justify-center">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface-container-lowest px-4 py-3 rounded-full border border-outline-variant/20 text-[10px] font-bold text-center">CERT-IN AUDITED</div>
                    <div className="bg-surface-container-lowest px-4 py-3 rounded-full border border-outline-variant/20 text-[10px] font-bold text-center">ISO 27001</div>
                    <div className="bg-surface-container-lowest px-4 py-3 rounded-full border border-outline-variant/20 text-[10px] font-bold text-center">SOC2 TYPE II</div>
                    <div className="bg-surface-container-lowest px-4 py-3 rounded-full border border-outline-variant/20 text-[10px] font-bold text-center">GDPR READY</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
