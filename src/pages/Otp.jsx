import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';
import AuthStepper from '../components/AuthStepper';
import TrustBadges from '../components/TrustBadges';

export default function Otp() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(45);
  const inputs = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleResend = () => {
    if (timer === 0) {
      setTimer(45);
      toast.success('OTP resent successfully!');
    }
  };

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
      
      <main className="flex-grow flex flex-col items-center justify-center px-6 py-12 pt-32 md:pt-40 relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="w-full max-w-xl z-10">
          {/* Progress Stepper */}
          <AuthStepper currentStep={2} />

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
                  <button 
                    type="button" 
                    onClick={handleResend}
                    disabled={timer > 0}
                    className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:text-on-surface-variant"
                  >
                    Didn't receive code? 
                    <span className={timer === 0 ? "text-primary hover:underline cursor-pointer" : ""}>
                      {timer > 0 ? `Wait ${timer}s to resend` : 'Resend OTP'}
                    </span>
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
          <TrustBadges />
        </div>
      </main>

      <Footer />
    </div>
  );
}
