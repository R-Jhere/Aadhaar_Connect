import { useState, useEffect } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, LineChart, Smartphone, Building2, Banknote, Store, ChevronRight, Fingerprint, Loader2 } from 'lucide-react';
import api from '../api/axios';

export default function RpDemoPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [rpClients, setRpClients] = useState([]);
  const [selectedRp, setSelectedRp] = useState(null);
  const [tokenData, setTokenData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [codeVerifier] = useState('aadhaarconnect-demo-verifier-12345678');

  const isCallback = location.pathname === '/callback';
  const code = searchParams.get('code');

  useEffect(() => {
    api.get('/api/rp-clients')
      .then(res => setRpClients(res.data.data || []))
      .catch(() => {
        setRpClients([
          { clientId: 'groww', clientName: 'Groww' },
          { clientId: 'phonepe', clientName: 'PhonePe' },
          { clientId: 'hdfc-bank', clientName: 'HDFC Bank' },
          { clientId: 'paytm', clientName: 'Paytm' },
          { clientId: 'amazon-in', clientName: 'Amazon India' },
        ]);
      });
  }, []);

  const generateCodeChallenge = async (verifier) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(verifier);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return btoa(String.fromCharCode(...new Uint8Array(hash)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  };

  useEffect(() => {
    if (isCallback && code && !tokenData) exchangeToken(code);
  }, [isCallback, code]);

  const exchangeToken = async (authCode) => {
    setLoading(true);
    setError('');
    const rpClientId = localStorage.getItem('ac_selectedRpId') || 'groww';
    const rpSecret = `${rpClientId}-secret-hash`;
    try {
      const res = await api.post('/oauth/token', {
        grantType: 'authorization_code',
        code: authCode,
        redirectUri: 'http://localhost:5173/callback',
        clientId: rpClientId,
        clientSecret: rpSecret,
        codeVerifier: codeVerifier,
      });
      setTokenData(res.data);
      setTimeout(() => { window.location.href = '/dashboard'; }, 500);
    } catch (err) {
      setError(err.response?.data?.message || 'Token exchange failed');
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!selectedRp) return;
    localStorage.removeItem('ac_userName');
    localStorage.removeItem('ac_maskedAadhaar');
    localStorage.removeItem('ac_userHash');
    localStorage.removeItem('ac_claims');
    localStorage.setItem('ac_selectedRpId', selectedRp.clientId);
    localStorage.setItem('ac_selectedRpName', selectedRp.clientName);
    const codeChallenge = await generateCodeChallenge(codeVerifier);
    const params = new URLSearchParams({
      client_id: selectedRp.clientId,
      redirect_uri: 'http://localhost:5173/callback',
      response_type: 'code',
      scope: 'openid profile age_over_18',
      state: Math.random().toString(36).substring(7),
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
    });
    window.location.href = `/login?${params.toString()}`;
  };

  const getRpDetails = (clientId) => {
    const styles = {
      'groww': { bg: 'from-emerald-600 to-green-500', icon: LineChart, color: 'text-green-400' },
      'phonepe': { bg: 'from-purple-600 to-indigo-500', icon: Smartphone, color: 'text-purple-400' },
      'hdfc-bank': { bg: 'from-blue-600 to-blue-500', icon: Building2, color: 'text-blue-400' },
      'paytm': { bg: 'from-cyan-600 to-sky-500', icon: Banknote, color: 'text-cyan-400' },
      'amazon-in': { bg: 'from-orange-600 to-amber-500', icon: Store, color: 'text-orange-400' },
    };
    return styles[clientId] || { bg: 'from-gray-600 to-gray-500', icon: Building2, color: 'text-gray-400' };
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35 } }
  };

  if (isCallback) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-vault-primary mx-auto mb-4 animate-spin" />
          <p className="text-white font-semibold text-lg">Verifying Identity</p>
          <p className="text-vault-on-surface-variant text-sm mt-1">Exchanging authorization code...</p>
          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
                <button onClick={() => window.location.href = '/'} className="block mt-3 w-full py-2 bg-red-500/15 rounded-lg text-white hover:bg-red-500/25 transition-colors">← Back to Home</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-8">
      <motion.div className="w-full max-w-2xl" variants={containerVariants} initial="hidden" animate="visible">

        {/* Hero */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-vault-primary/10 border border-vault-primary/20 flex items-center justify-center mx-auto mb-5">
            <Fingerprint className="w-8 h-8 text-vault-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            AadhaarConnect
          </h1>
          <p className="text-vault-on-surface-variant mt-3 text-sm max-w-md mx-auto leading-relaxed">
            Privacy-first OIDC Identity Provider with cryptographic verifiable consent.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="px-2.5 py-1 text-[10px] font-semibold rounded-full bg-vault-primary/10 text-vault-primary border border-vault-primary/20 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> OIDC Compliant
            </span>
            <span className="px-2.5 py-1 text-[10px] font-semibold rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">PKCE</span>
          </div>
        </motion.div>

        {/* Platform selector */}
        <motion.div variants={itemVariants} className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-vault-outline-variant/15" />
            <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-widest font-semibold">Select a Platform</p>
            <div className="h-px flex-1 bg-vault-outline-variant/15" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {rpClients.map(rp => {
              const { bg, icon: Icon } = getRpDetails(rp.clientId);
              const isSelected = selectedRp?.clientId === rp.clientId;
              return (
                <button
                  key={rp.clientId}
                  onClick={() => setSelectedRp(rp)}
                  className={`p-4 rounded-xl border transition-all text-left ${isSelected
                    ? 'bg-vault-surface-low border-vault-primary/40'
                    : 'bg-vault-surface-low/60 border-vault-outline-variant/10 hover:border-vault-outline-variant/25'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${bg} flex items-center justify-center shadow-sm`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{rp.clientName}</p>
                      <p className="text-[10px] text-vault-outline font-mono mt-0.5 truncate">{rp.clientId}</p>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="flex items-center gap-1.5 mt-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-vault-primary" />
                      <span className="text-[10px] text-vault-primary font-semibold">SELECTED</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div variants={itemVariants} className="bg-vault-surface-low rounded-2xl p-6 border border-vault-outline-variant/10 text-center">
          {selectedRp ? (
            <div className="flex items-center justify-between bg-vault-surface-high/30 border border-vault-outline-variant/8 rounded-xl p-4 mb-5 text-left">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${getRpDetails(selectedRp.clientId).bg} flex items-center justify-center`}>
                  {(() => { const Icon = getRpDetails(selectedRp.clientId).icon; return <Icon className="w-5 h-5 text-white" />; })()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{selectedRp.clientName}</p>
                  <p className="text-xs text-vault-on-surface-variant mt-0.5">wants to verify your identity</p>
                </div>
              </div>
              <ShieldCheck className="w-6 h-6 text-vault-primary" />
            </div>
          ) : (
            <div className="text-sm text-vault-outline text-center mb-5 py-3 flex flex-col items-center gap-2">
              <Fingerprint className="w-7 h-7 text-vault-outline/50" />
              Select a platform above to start
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={!selectedRp}
            className="group w-full py-3.5 bg-vault-primary text-vault-surface font-bold text-base rounded-xl overflow-hidden disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:bg-vault-primary-container outline-none"
          >
            <span className="flex items-center justify-center gap-2">
              Continue with Aadhaar <ChevronRight className="w-4 h-4" />
            </span>
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
