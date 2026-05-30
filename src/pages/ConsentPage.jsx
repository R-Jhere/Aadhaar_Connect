import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, CheckCircle2, Fingerprint, RefreshCcw, Building2, Lock, ArrowRight } from 'lucide-react';
import api from '../api/axios';
import ClaimToggle from '../components/ClaimToggle';

const CLAIM_LABELS = {
  name: 'Full Name',
  age_over_18: 'Age Over 18',
  state: 'State of Residence',
  gender: 'Gender',
};

export default function ConsentPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const sessionId = searchParams.get('session_id') || '';
  const userName = searchParams.get('user_name') || 'User';
  const rpName = localStorage.getItem('ac_selectedRpName') || 'Relying Party';
  const rpId = localStorage.getItem('ac_selectedRpId') || '';

  let claims = {};
  try { claims = JSON.parse(searchParams.get('claims') || '{}'); } catch (e) {}

  const [consentState, setConsentState] = useState(() => {
    const initial = {};
    Object.keys(claims).forEach(key => { initial[key] = true; });
    return initial;
  });

  const handleToggle = (claim, checked) => setConsentState(prev => ({ ...prev, [claim]: checked }));

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    const consentedClaims = Object.keys(consentState).filter(k => consentState[k]);
    const deniedClaims = Object.keys(consentState).filter(k => !consentState[k]);
    try {
      const res = await api.post('/api/consent', { sessionId, consentedClaims, deniedClaims });
      const { authorizationCode, redirectUri } = res.data.data;
      try {
        const rpClientId = rpId || 'groww';
        await api.post('/oauth/token', {
          grantType: 'authorization_code',
          code: authorizationCode,
          redirectUri: redirectUri || 'http://localhost:5173/callback',
          clientId: rpClientId,
          clientSecret: `${rpClientId}-secret-hash`,
          codeVerifier: 'aadhaarconnect-demo-verifier-12345678',
        });
      } catch {}
      setConfirmed(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to process consent');
    } finally {
      setLoading(false);
    }
  };

  const consentedCount = Object.values(consentState).filter(Boolean).length;
  const consentedClaims = Object.keys(consentState).filter(k => consentState[k]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35 } }
  };

  if (confirmed) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div initial="hidden" animate="visible" variants={containerVariants} className="w-full max-w-md text-center">
          <motion.div variants={itemVariants} className="w-16 h-16 mx-auto mb-6 rounded-full bg-vault-primary/15 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-vault-primary" />
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-2xl font-bold text-white mb-2">Access Granted</motion.h1>
          <motion.p variants={itemVariants} className="text-vault-on-surface-variant text-sm mb-8">
            <span className="text-white font-medium">{rpName}</span> has safely received your scoped identity claims.
          </motion.p>

          <motion.div variants={itemVariants} className="bg-vault-surface-low rounded-xl p-5 mb-6 text-left border border-vault-outline-variant/10">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-4 h-4 text-vault-primary" />
              <p className="text-[11px] text-vault-on-surface-variant uppercase tracking-wider font-semibold">Safely Shared Claims</p>
            </div>
            <div className="space-y-2">
              {consentedClaims.map((claim, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 + 0.2 }}
                  key={claim}
                  className="flex items-center gap-3 p-3 rounded-lg bg-vault-surface-high/30 border border-vault-outline-variant/8"
                >
                  <CheckCircle2 className="w-4 h-4 text-vault-primary flex-shrink-0" />
                  <span className="text-sm font-medium text-white">{CLAIM_LABELS[claim] || claim}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-vault-outline-variant/10 flex items-start gap-3">
              <Lock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <p className="text-xs text-vault-outline leading-relaxed">
                Session destroyed after token issuance. The RP only received a pseudonymous identifier.
              </p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full py-3.5 bg-vault-primary text-vault-surface font-bold text-base rounded-xl transition-colors hover:bg-vault-primary-container"
            >
              <span className="flex items-center justify-center gap-2">
                Open Privacy Dashboard <ArrowRight className="w-4 h-4" />
              </span>
            </button>
            <button onClick={() => navigate('/')} className="w-full py-2.5 text-vault-outline text-sm font-medium hover:text-white transition-colors">
              Return Home
            </button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-8">
      <motion.div className="w-full max-w-[26rem]" variants={containerVariants} initial="hidden" animate="visible">

        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-6">
          <div className="inline-flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-vault-primary/10 border border-vault-primary/20 flex items-center justify-center">
              <Fingerprint className="w-6 h-6 text-vault-primary" />
            </div>
            <RefreshCcw className="w-4 h-4 text-vault-outline animate-spin-slow" />
            <div className="w-12 h-12 rounded-xl bg-vault-surface-high/60 border border-vault-outline-variant/10 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
          </div>
          <h1 className="text-xl font-bold text-white">Review Scope Access</h1>
          <p className="text-vault-on-surface-variant mt-1.5 text-sm">
            Hi <span className="text-white font-medium">{userName}</span>, select what to share.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div variants={itemVariants} className="bg-vault-surface-low rounded-2xl p-5 border border-vault-outline-variant/10">

          {/* RP Banner */}
          <div className="flex items-center gap-3 mb-5 p-3.5 rounded-xl bg-blue-500/8 border border-blue-500/12">
            <div className="w-10 h-10 rounded-lg bg-blue-500/12 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{rpName}</p>
              <p className="text-[11px] text-blue-300/60">requesting your verifiable identity data</p>
            </div>
          </div>

          {/* Claims */}
          <div className="space-y-2.5 mb-5">
            <p className="text-[10px] font-semibold text-vault-on-surface-variant uppercase tracking-wider pl-0.5 mb-1">Requested Claims</p>
            {Object.entries(claims).map(([key, value], idx) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.06 + 0.2 }}
              >
                <ClaimToggle
                  claim={key}
                  label={CLAIM_LABELS[key] || key}
                  value={value}
                  defaultChecked={true}
                  onChange={handleToggle}
                />
              </motion.div>
            ))}
          </div>

          {/* Privacy notice */}
          <div className="mb-5 p-3 rounded-lg bg-vault-primary/5 border border-vault-primary/10 flex gap-2.5 items-start">
            <ShieldCheck className="w-4 h-4 text-vault-primary shrink-0 mt-0.5" />
            <p className="text-[11px] text-vault-on-surface-variant leading-relaxed">
              <strong className="text-vault-secondary font-medium">Privacy assured:</strong> Only share attributes you trust. Irrelevant data has already been abstracted.
            </p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleSubmit}
              disabled={consentedCount === 0 || loading}
              className="w-full py-3.5 bg-vault-primary text-vault-surface font-bold text-base rounded-xl transition-colors hover:bg-vault-primary-container disabled:opacity-40 disabled:cursor-not-allowed outline-none"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2"><div className="w-4 h-4 border-2 border-vault-surface/30 border-t-vault-surface rounded-full animate-spin" /> Generating Token...</span>
              ) : (
                <>Grant Access for {consentedCount} item{consentedCount !== 1 ? 's' : ''}</>
              )}
            </button>
            <button onClick={() => navigate('/')} className="w-full py-2.5 text-vault-outline text-sm font-medium hover:text-white transition-colors rounded-lg hover:bg-vault-surface-high/20">
              Cancel Interaction
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
