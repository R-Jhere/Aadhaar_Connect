import { useState } from 'react';
import { Plus, Key, Copy, Check, Globe, Lock, Building2, ShieldCheck } from 'lucide-react';

const RP_STYLES = {
  'groww': { gradient: 'from-emerald-600 to-green-500', label: 'Groww', category: 'Investment' },
  'phonepe': { gradient: 'from-purple-600 to-indigo-500', label: 'PhonePe', category: 'Payments' },
  'hdfc-bank': { gradient: 'from-blue-600 to-blue-500', label: 'HDFC Bank', category: 'Banking' },
  'paytm': { gradient: 'from-cyan-600 to-sky-500', label: 'Paytm', category: 'Payments' },
  'amazon-in': { gradient: 'from-orange-600 to-amber-500', label: 'Amazon India', category: 'E-Commerce' },
};

export default function DeveloperPortalPage() {
  const [copied, setCopied] = useState('');

  // Current RP context
  const currentRpId = localStorage.getItem('ac_selectedRpId');
  const currentRpName = localStorage.getItem('ac_selectedRpName');
  const currentClaims = (() => {
    try { return JSON.parse(localStorage.getItem('ac_claims') || '{}'); } catch { return {}; }
  })();
  const claimKeys = Object.keys(currentClaims);
  const getRpStyle = (id) => RP_STYLES[id] || { gradient: 'from-gray-600 to-gray-500', label: id, category: 'Service' };

  const rpClient = {
    clientId: currentRpId || 'demo-rp-client',
    clientSecret: currentRpId ? `${currentRpId}-secret-hash` : 'demo-secret-hash',
    clientName: currentRpName || 'Demo Relying Party',
    status: 'Active Production',
    endpoints: ['/authorize', '/token', '/userinfo'],
    scopes: ['openid', 'profile', 'aadhaar_number'],
  };

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="animate-slide-up">
      <h1 className="text-2xl font-bold text-white mb-1">Developer Portal</h1>
      <p className="text-vault-on-surface-variant text-sm mb-6">Manage your apps and integrate AadhaarConnect OIDC.</p>

      {/* Status + Active platform */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
        <div className="bg-vault-surface-low rounded-xl border border-vault-outline-variant/10 p-4">
          <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider font-medium mb-3">System Status</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <div>
                <p className="text-sm font-medium text-white">Auth Gateway</p>
                <p className="text-xs text-vault-outline">Operational (99.9%)</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <div>
                <p className="text-sm font-medium text-white">KYC Pipeline</p>
                <p className="text-xs text-vault-outline">Active (42ms)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Active platform card */}
        {currentRpId ? (
          <div className="bg-vault-surface-low rounded-xl border border-vault-outline-variant/10 p-4">
            <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider font-medium mb-3">Active Integration</p>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${getRpStyle(currentRpId).gradient} flex items-center justify-center`}>
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{currentRpName || getRpStyle(currentRpId).label}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[10px] text-vault-outline font-mono">{currentRpId}</span>
                  <span className="text-[10px] text-vault-on-surface-variant">·</span>
                  <span className="text-[10px] text-vault-on-surface-variant">{getRpStyle(currentRpId).category}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-green-500/10 border border-green-500/15">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-[9px] font-bold text-green-400">LIVE</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-vault-surface-low rounded-xl border border-vault-outline-variant/10 p-4">
            <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider font-medium mb-2">API Requests</p>
            <p className="text-2xl font-bold text-white">—</p>
            <p className="text-xs text-vault-outline mt-1">Demo mode — no production traffic</p>
          </div>
        )}
      </div>

      {/* Active session scopes */}
      {currentRpId && claimKeys.length > 0 && (
        <div className="bg-vault-surface-low rounded-xl border border-vault-outline-variant/10 p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="w-4 h-4 text-vault-primary" />
            <p className="text-xs font-semibold text-vault-on-surface-variant uppercase tracking-wider">Active Token Scopes — {currentRpName || currentRpId}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {claimKeys.map(claim => (
              <span key={claim} className="px-2.5 py-1 text-xs font-medium rounded-lg bg-vault-primary/8 text-vault-primary border border-vault-primary/15">
                {claim}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Register New App */}
        <div className="bg-vault-surface-low rounded-xl border border-vault-outline-variant/10 border-dashed p-5">
          <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
            <Plus className="w-4 h-4 text-vault-primary" />
            Register New App
          </h3>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-vault-on-surface-variant uppercase tracking-wider mb-1.5 font-medium">App Name</label>
              <input
                type="text"
                placeholder="e.g. My Secure Portal"
                className="w-full px-3.5 py-2.5 bg-vault-surface-high/40 border border-vault-outline-variant/15 rounded-lg text-sm text-white placeholder-vault-outline focus:outline-none focus:border-vault-primary/40 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs text-vault-on-surface-variant uppercase tracking-wider mb-1.5 font-medium">Redirect URI</label>
              <input
                type="text"
                placeholder="https://api.myapp.com/callback"
                className="w-full px-3.5 py-2.5 bg-vault-surface-high/40 border border-vault-outline-variant/15 rounded-lg text-sm text-white placeholder-vault-outline focus:outline-none focus:border-vault-primary/40 transition-colors"
              />
            </div>
            <button className="w-full py-2.5 rounded-lg bg-vault-primary text-vault-surface font-semibold text-sm hover:bg-vault-primary-container transition-colors flex items-center justify-center gap-2">
              <Key className="w-4 h-4" />
              Create Application
            </button>
          </div>
        </div>

        {/* Registered Application */}
        <div>
          <p className="text-xs text-vault-on-surface-variant uppercase tracking-wider font-medium mb-3">Registered Applications (1)</p>
          <div className="bg-vault-surface-low rounded-xl border border-vault-outline-variant/10 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                {currentRpId ? (
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${getRpStyle(currentRpId).gradient} flex items-center justify-center`}>
                    <Building2 className="w-4 h-4 text-white" />
                  </div>
                ) : (
                  <div className="w-9 h-9 rounded-lg bg-vault-primary/10 flex items-center justify-center">
                    <Globe className="w-4 h-4 text-vault-primary" />
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-white">{rpClient.clientName}</p>
                  <span className="text-[10px] text-green-400 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    ACTIVE
                  </span>
                </div>
              </div>
            </div>

            {/* Credentials */}
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="p-3 rounded-lg bg-vault-surface-high/30 border border-vault-outline-variant/8">
                <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider mb-1">Client ID</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-vault-primary font-mono truncate">{rpClient.clientId}</p>
                  <button onClick={() => copyToClipboard(rpClient.clientId, 'id')} className="p-1 text-vault-outline hover:text-white transition-colors">
                    {copied === 'id' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-vault-surface-high/30 border border-vault-outline-variant/8">
                <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider mb-1">Client Secret</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-vault-on-surface-variant font-mono">••••••••••••••</p>
                  <button onClick={() => copyToClipboard(rpClient.clientSecret, 'secret')} className="p-1 text-vault-outline hover:text-white transition-colors">
                    {copied === 'secret' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Endpoints & Scopes */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-vault-surface-high/30 border border-vault-outline-variant/8">
              <div>
                <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider mb-1">OAuth 2.0 Endpoints</p>
                <div className="flex items-center gap-2">
                  {rpClient.endpoints.map(ep => (
                    <span key={ep} className="text-xs text-vault-on-surface-variant font-mono">{ep}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {rpClient.scopes.map(scope => (
                  <span key={scope} className="px-2 py-0.5 text-[9px] font-medium rounded bg-vault-surface-high text-vault-on-surface-variant border border-vault-outline-variant/15">
                    {scope}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
