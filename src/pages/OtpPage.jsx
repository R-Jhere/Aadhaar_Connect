import { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LockKeyhole, MessageSquare, Loader2, KeyRound } from 'lucide-react';
import api from '../api/axios';

export default function OtpPage() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const inputRefs = useRef([]);
  const aadhaarNumber = searchParams.get('aadhaar') || '';

  useEffect(() => { inputRefs.current[0]?.focus(); }, []);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) inputRefs.current[index - 1]?.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length > 0) {
      const newOtp = [...otp];
      for (let i = 0; i < pasted.length; i++) newOtp[i] = pasted[i];
      setOtp(newOtp);
      inputRefs.current[Math.min(pasted.length, 5)]?.focus();
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const otpString = otp.join('');
    if (otpString.length !== 6) return;
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/verify-otp', { aadhaarNumber, otp: otpString });
      const { sessionId, userName, userHash, availableClaims } = res.data.data;
      localStorage.setItem('ac_userName', userName);
      localStorage.setItem('ac_maskedAadhaar', `XXXX XXXX ${aadhaarNumber.slice(-4)}`);
      localStorage.setItem('ac_userHash', userHash);
      localStorage.setItem('ac_claims', JSON.stringify(availableClaims));
      const clientId = searchParams.get('client_id') || localStorage.getItem('ac_selectedRpId') || 'groww';
      const redirectUri = searchParams.get('redirect_uri') || 'http://localhost:5173/callback';
      const scope = searchParams.get('scope') || 'openid profile age_over_18';
      const state = searchParams.get('state') || '';
      const codeChallenge = searchParams.get('code_challenge') || '';
      await api.post('/oauth/authorize/session', { sessionId, clientId, redirectUri, scope, state, codeChallenge });
      const params = new URLSearchParams();
      params.set('session_id', sessionId);
      params.set('user_name', userName);
      params.set('claims', JSON.stringify(availableClaims));
      params.set('state', state);
      navigate(`/consent?${params.toString()}`);
    } catch (err) {
      setError(err.response?.data?.message || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const maskedAadhaar = aadhaarNumber ? `XXXX XXXX ${aadhaarNumber.slice(-4)}` : '';
  const isComplete = otp.join('').length === 6;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35 } }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div className="w-full max-w-md" variants={containerVariants} initial="hidden" animate="visible">

        <motion.div variants={itemVariants} className="text-center mb-7">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-vault-primary/10 border border-vault-primary/20 flex items-center justify-center">
            <LockKeyhole className="w-8 h-8 text-vault-primary" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Verify Identity</h1>
          <p className="text-vault-on-surface-variant mt-1.5 text-sm max-w-[85%] mx-auto">
            6-digit code sent to mobile linked with <span className="text-white font-mono font-medium">{maskedAadhaar}</span>
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-vault-surface-low rounded-2xl p-6 border border-vault-outline-variant/10">
          <form onSubmit={handleVerify}>
            <div className="flex justify-center gap-2.5 mb-6" onPaste={handlePaste}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (inputRefs.current[i] = el)}
                  id={`otp-input-${i}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className={`w-12 h-14 text-center text-xl font-bold bg-vault-surface-high/40 border rounded-xl text-white transition-colors outline-none
                    ${digit ? 'border-vault-primary/40' : 'border-vault-outline-variant/15 focus:border-vault-primary/30'}`}
                />
              ))}
            </div>

            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mb-5 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center overflow-hidden">
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={!isComplete || loading}
              className="w-full py-3.5 bg-vault-primary text-vault-surface font-bold text-base rounded-xl transition-colors hover:bg-vault-primary-container disabled:opacity-40 disabled:cursor-not-allowed outline-none"
            >
              <span className="flex items-center justify-center gap-2">
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Verifying...</>
                ) : (
                  <><KeyRound className="w-4 h-4" /> Authenticate</>
                )}
              </span>
            </button>
          </form>

          <div className="mt-5 flex flex-col items-center gap-2.5">
            <div className="flex items-center gap-2 text-xs text-vault-on-surface-variant bg-vault-surface-high/30 px-3 py-2 rounded-lg border border-vault-outline-variant/8">
              <MessageSquare className="w-3.5 h-3.5 text-vault-outline" /> Demo OTP: <span className="text-vault-primary font-mono font-bold tracking-widest text-sm">123456</span>
            </div>
            <button className="text-xs text-vault-outline hover:text-white transition-colors" onClick={() => navigate(-1)}>
              Different Aadhaar Number?
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
