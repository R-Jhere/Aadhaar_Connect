import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Fingerprint, CheckCircle2, UserCircle, Shield, ArrowRight, Loader2 } from 'lucide-react';
import api from '../api/axios';

export default function LoginPage() {
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const formatAadhaar = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 12);
    const parts = [];
    for (let i = 0; i < digits.length; i += 4) {
      parts.push(digits.slice(i, i + 4));
    }
    return parts.join(' ');
  };

  const handleAadhaarChange = (e) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 12);
    setAadhaarNumber(raw);
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/auth/send-otp', { aadhaarNumber });
      const params = new URLSearchParams();
      params.set('aadhaar', aadhaarNumber);
      ['client_id', 'redirect_uri', 'scope', 'state', 'code_challenge'].forEach(key => {
        const val = searchParams.get(key);
        if (val) params.set(key, val);
      });
      navigate(`/otp?${params.toString()}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const demoUsers = [
    { name: 'Rahul Sharma', aadhaar: '234567890123', desc: 'Adult, Maharashtra' },
    { name: 'Priya Verma', aadhaar: '345678901234', desc: 'Adult, Karnataka' },
    { name: 'Arjun Minor', aadhaar: '456789012345', desc: 'Minor, Delhi' },
  ];

  const isValid = aadhaarNumber.length === 12;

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
            <Shield className="w-8 h-8 text-vault-primary" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Identity Verification</h1>
          <p className="text-vault-on-surface-variant mt-1.5 text-sm">Securely login via AadhaarConnect</p>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-vault-surface-low rounded-2xl p-6 border border-vault-outline-variant/10">
          <div className="flex items-center gap-2 mb-5">
            <Fingerprint className="w-4 h-4 text-vault-primary" />
            <h2 className="text-lg font-semibold text-white">Enter Aadhaar ID</h2>
          </div>

          <form onSubmit={handleSendOtp}>
            <div className="mb-5">
              <label className="block text-xs font-medium tracking-wider text-vault-on-surface-variant uppercase mb-2" htmlFor="aadhaar-input">
                12-digit UID
              </label>
              <div className="relative">
                <input
                  id="aadhaar-input"
                  type="text"
                  inputMode="numeric"
                  value={formatAadhaar(aadhaarNumber)}
                  onChange={handleAadhaarChange}
                  placeholder="XXXX XXXX XXXX"
                  className={`w-full pl-5 pr-12 py-3.5 bg-vault-surface-high/40 border rounded-xl text-white text-lg tracking-widest font-mono placeholder-vault-outline focus:outline-none transition-colors ${isValid ? 'border-vault-primary/40' : 'border-vault-outline-variant/15 focus:border-vault-primary/30'}`}
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <AnimatePresence>
                    {isValid && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <CheckCircle2 className="w-5 h-5 text-vault-primary" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mb-5 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm overflow-hidden">
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={!isValid || loading}
              className="w-full py-3.5 bg-vault-primary text-vault-surface font-bold text-base rounded-xl transition-colors hover:bg-vault-primary-container disabled:opacity-40 disabled:cursor-not-allowed outline-none"
            >
              <span className="flex items-center justify-center gap-2">
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Sending OTP...</>
                ) : (
                  <>Request OTP <ArrowRight className="w-4 h-4" /></>
                )}
              </span>
            </button>
          </form>

          <div className="mt-4 flex items-start gap-2.5 p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
            <Shield className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <p className="text-[11px] text-blue-300/60 leading-relaxed">
              OTP sent to registered mobile. <strong className="text-blue-300/80">Your Aadhaar is never stored directly</strong> — a cryptographic hash is used.
            </p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-5 bg-vault-surface-low rounded-xl p-4 border border-vault-outline-variant/10">
          <p className="text-xs font-medium text-vault-on-surface-variant uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <UserCircle className="w-3.5 h-3.5" /> Demo Profiles (OTP: 123456)
          </p>
          <div className="space-y-2">
            {demoUsers.map((user) => (
              <button
                key={user.aadhaar}
                onClick={() => setAadhaarNumber(user.aadhaar)}
                className="w-full flex items-center justify-between p-3 rounded-lg bg-vault-surface-high/30 hover:bg-vault-surface-high/50 border border-vault-outline-variant/8 transition-colors text-left"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{user.name}</p>
                  <p className="text-[10px] text-vault-outline">{user.desc}</p>
                </div>
                <span className="text-xs text-vault-on-surface-variant font-mono bg-vault-surface px-2.5 py-1 rounded">{formatAadhaar(user.aadhaar)}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
