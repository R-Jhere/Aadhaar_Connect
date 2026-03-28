import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

export default function Otp() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputs = useRef([]);
  const navigate = useNavigate();

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (isNaN(value)) return;

    const newOtp = [...otp];
    // Allow single digit
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Move to next input if value is entered
    if (value && index < 5 && inputs.current[index + 1]) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0 && inputs.current[index - 1]) {
      inputs.current[index - 1].focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    if (otp.join('').length === 6) {
      navigate('/consent');
    }
  };

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30 min-h-screen flex flex-col">
      <TopNavBar />
      
      <main className="flex-grow flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="w-full max-w-xl z-10">
          {/* Progress Stepper */}
          <div className="flex items-center justify-between mb-16 relative">
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-surface-container-high -translate-y-1/2 -z-10"></div>
            
            {/* Step 1: Identity */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container shadow-[0_0_20px_rgba(75,226,119,0.3)]">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
              </div>
              <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">Identity</span>
            </div>
            
            {/* Step 2: Verify (Active) */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary border-4 border-surface flex items-center justify-center text-on-primary shadow-[0_0_30px_rgba(75,226,119,0.4)]">
                <span className="font-bold text-lg">2</span>
              </div>
              <span className="text-[10px] font-label uppercase tracking-widest text-primary font-bold">Verify</span>
            </div>
            
            {/* Step 3: Consent */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                <span className="font-bold text-sm">3</span>
              </div>
              <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Consent</span>
            </div>
          </div>

          <form onSubmit={handleVerify}>
            {/* OTP Card */}
            <div className="glass-card p-10 md:p-14 rounded-[2rem] shadow-[0_24px_48px_rgba(0,0,0,0.4)] border border-outline-variant/15 text-center">
              <div className="mb-10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary-container mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl">mark_email_read</span>
                </div>
                <h1 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface mb-3">Verification Required</h1>
                <p className="text-on-surface-variant text-md max-w-xs mx-auto">Enter the 6-digit code sent to your Aadhaar-linked mobile number ending in <span className="text-on-surface font-semibold">****5678</span>.</p>
              </div>

              {/* OTP Input Grid */}
              <div className="flex justify-between gap-3 mb-10">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputs.current[index] = el)}
                    className="w-full h-16 md:h-20 text-center text-2xl font-bold bg-surface-container-high text-on-surface border-none rounded-xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-highest transition-all outline-none"
                    maxLength="1"
                    type="text"
                    value={digit}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    placeholder="·"
                  />
                ))}
              </div>

              <div className="space-y-6">
                <button 
                  type="submit"
                  disabled={otp.join('').length < 6}
                  className="block w-full py-5 rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold text-lg shadow-[0_12px_24px_rgba(75,226,119,0.2)] hover:shadow-[0_12px_32px_rgba(75,226,119,0.4)] active:scale-[0.98] transition-all text-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Verify OTP
                </button>
                <div className="flex flex-col gap-4">
                  <button type="button" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium flex items-center justify-center gap-2">
                    Didn't receive code? <span className="text-primary hover:underline cursor-pointer">Resend (0:45)</span>
                  </button>
                  <Link className="text-on-surface-variant hover:text-white transition-colors text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2" to="/vid">
                    <span className="material-symbols-outlined text-sm">arrow_back</span>
                    Change VID
                  </Link>
                </div>
              </div>
            </div>
          </form>

          {/* Trust Badge */}
          <div className="mt-12 flex items-center justify-center gap-8 opacity-40">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">verified_user</span>
              <span className="text-[10px] font-label uppercase tracking-widest">End-to-End Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">shield_with_heart</span>
              <span className="text-[10px] font-label uppercase tracking-widest">UIDAI Compliant</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
