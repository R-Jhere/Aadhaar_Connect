import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';
import AuthStepper from '../components/AuthStepper';
import TrustBadges from '../components/TrustBadges';

export default function Vid() {
  const navigate = useNavigate();
  const [vid, setVid] = useState('');
  const [error, setError] = useState('');

  const handleVidChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formattedValue = rawValue.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    setVid(formattedValue);
    
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanVid = vid.replace(/\s/g, '');
    
    if (cleanVid.length !== 16) {
      setError('Virtual ID must be exactly 16 digits.');
      return;
    }
    
    navigate('/otp');
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary selection:text-on-primary">
      <TopNavBar />
      <main className="flex-grow flex items-center justify-center p-6 pt-32 md:p-12 md:pt-40 relative overflow-hidden bg-surface text-on-surface">
        {/* Abstract Background Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-primary-container/10 rounded-full blur-[100px]"></div>
        
        <div className="w-full max-w-2xl flex flex-col gap-8 relative z-10">
          {/* Header Section (Asymmetric) */}
          <div className="max-w-md">
            <span className="text-primary font-label text-xs tracking-[0.2em] font-bold uppercase mb-3 block">Identity Verification</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight mb-4">Secure Gateway</h1>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-6">Please enter your 16-digit Virtual ID to initiate a secure encrypted session with the Aadhaar vault.</p>
            <AuthStepper currentStep={1} />
          </div>

          {/* VID Entry Card (Glassmorphism) */}
          <div className="glass-morphism rounded-3xl p-8 md:p-12 border border-white/5 shadow-[0px_24px_48px_rgba(0,0,0,0.4)]">
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="space-y-4">
                <label className="text-on-surface-variant font-label text-xs tracking-wider uppercase flex items-center gap-2" htmlFor="vid-input">
                  <span className="material-symbols-outlined text-sm">shield_person</span>
                  Virtual ID (VID)
                </label>
                <div className="relative group">
                  <input 
                    className={`w-full bg-surface-container-high border-none rounded-xl px-6 py-5 text-2xl font-mono tracking-[0.2em] text-on-surface placeholder:text-on-surface-variant/30 focus:ring-2 focus:ring-primary/20 transition-all outline-none ${error ? 'ring-2 ring-error/50 focus:ring-error/50 text-error' : ''}`}
                    id="vid-input" 
                    maxLength="19" 
                    value={vid}
                    onChange={handleVidChange}
                    placeholder="0000 0000 0000 0000" 
                    required 
                    type="text"
                    inputMode="numeric"
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 flex gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant/50">info</span>
                  </div>
                </div>
                <div className="flex justify-between items-start mt-2">
                  <p className="text-on-surface-variant/60 text-xs">Your VID is a temporary, revocable 16-digit random number mapped with your Aadhaar number.</p>
                  {error && <p className="text-error text-xs font-medium ml-4 shrink-0">{error}</p>}
                </div>
              </div>

              {/* Claims Requested (Bento-style chips) */}
              <div className="space-y-4">
                <h3 className="text-on-surface font-semibold text-sm">Requested Claims</h3>
                <div className="flex flex-wrap gap-3">
                  <div className="bg-secondary-container/30 border border-secondary/10 px-4 py-2 rounded-full flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-lg">person</span>
                    <span className="text-on-secondary-container text-sm font-medium">Name</span>
                  </div>
                  <div className="bg-secondary-container/30 border border-secondary/10 px-4 py-2 rounded-full flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-lg">cake</span>
                    <span className="text-on-secondary-container text-sm font-medium">Age over 18</span>
                  </div>
                  <div className="bg-secondary-container/30 border border-secondary/10 px-4 py-2 rounded-full flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-lg">location_on</span>
                    <span className="text-on-secondary-container text-sm font-medium">State of residence</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold text-base py-5 rounded-xl shadow-[0_8px_20px_-4px_rgba(75,226,119,0.3)] hover:shadow-[0_12px_24px_-4px_rgba(75,226,119,0.5)] transition-all active:scale-[0.98] flex items-center justify-center gap-3" type="submit">
                <span>Send OTP to registered mobile</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>
          </div>

          {/* Trust Indicator */}
          <TrustBadges />
        </div>
      </main>

      <Footer />

      {/* Decorative Corner Element */}
      <div className="fixed bottom-0 left-0 p-8 hidden lg:block opacity-20 pointer-events-none">
        <img 
          alt="AadhaarConnect Logo Mark" 
          className="w-16 h-16 grayscale brightness-150" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTFtmU88WHESqwx_vc2yuulJm8RPPNUuS6doT2lzCT9JYNGoXllQJ2EvaHo_f3ei1SUOumUSBzTE04lp9vaqVaBB22lc6m2-hSYYvTyAAI-_cYNC6OOfAEBnygJaWQNGozYgZVqsOVJJxXzPQv3AXZ-YtwSwta0HcDWkYnJZ1iqYNMvgx9uAB61iPGga_WxYyxUt8Wn2tyLXLwASKUlROrfc2lR6LBUw4yawu9tVOcxSN26rciQ3SmciVbKZMnL4Wv3V7Dj9iflts"
        />
      </div>
    </div>
  );
}
