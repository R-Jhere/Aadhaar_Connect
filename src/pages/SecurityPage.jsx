import { useEffect, useState } from 'react';
import { Shield, Building2, ShieldCheck, Clock, XCircle } from 'lucide-react';
import api from '../api/axios';

const RP_STYLES = {
  'groww': { gradient: 'from-emerald-600 to-green-500', label: 'Groww', category: 'Investment' },
  'phonepe': { gradient: 'from-purple-600 to-indigo-500', label: 'PhonePe', category: 'Payments' },
  'hdfc-bank': { gradient: 'from-blue-600 to-blue-500', label: 'HDFC Bank', category: 'Banking' },
  'paytm': { gradient: 'from-cyan-600 to-sky-500', label: 'Paytm', category: 'Payments' },
  'amazon-in': { gradient: 'from-orange-600 to-amber-500', label: 'Amazon India', category: 'E-Commerce' },
};

export default function SecurityPage() {
  const [consents, setConsents] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [revoking, setRevoking] = useState(null);
  const userHash = localStorage.getItem('ac_userHash');

  // Read currently active RP from localStorage (set during OIDC flow)
  const currentRpId = localStorage.getItem('ac_selectedRpId');
  const currentRpName = localStorage.getItem('ac_selectedRpName');
  const currentClaims = (() => {
    try { return JSON.parse(localStorage.getItem('ac_claims') || '{}'); } catch { return {}; }
  })();

  useEffect(() => {
    loadConsents();
    loadAuditLogs();
  }, [userHash]);

  const loadConsents = () => {
    if (!userHash) return;
    api.get(`/api/user/consents?userHash=${userHash}`)
      .then(res => setConsents(res.data.data || []))
      .catch(console.error);
  };

  const loadAuditLogs = () => {
    if (!userHash) return;
    api.get(`/api/user/audit?userHash=${userHash}`)
      .then(res => setAuditLogs(res.data.data || []))
      .catch(console.error);
  };

  const handleRevoke = async (clientId) => {
    if (!confirm('Revoke access? This application will no longer be able to access your identity data.')) return;
    setRevoking(clientId);
    try {
      await api.post('/api/user/revoke', { userHash, clientId });
      if (clientId === currentRpId) {
        localStorage.removeItem('ac_selectedRpId');
        localStorage.removeItem('ac_selectedRpName');
      }
      loadConsents();
      loadAuditLogs();
    } catch (err) {
      console.error('Failed to revoke', err);
    } finally {
      setRevoking(null);
    }
  };

  const getClientName = (clientId) => {
    const consent = consents.find(c => c.clientId === clientId);
    if (consent?.clientName) return consent.clientName;
    return RP_STYLES[clientId]?.label || clientId || '—';
  };

  const getRpStyle = (clientId) => RP_STYLES[clientId] || { gradient: 'from-gray-600 to-gray-500', label: clientId, category: 'Service' };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  // Build the list of connected platforms from API data + localStorage fallback
  const getConnectedPlatforms = () => {
    const platforms = new Map();

    // From consents API
    consents.forEach(c => {
      platforms.set(c.clientId, {
        clientId: c.clientId,
        name: c.clientName || getClientName(c.clientId),
        claims: c.consentedClaims || [],
        grantedAt: c.createdAt || c.grantedAt,
        source: 'api',
      });
    });

    // From audit logs — fill in any missing platforms
    auditLogs.forEach(log => {
      if (log.clientId && !platforms.has(log.clientId)) {
        platforms.set(log.clientId, {
          clientId: log.clientId,
          name: getClientName(log.clientId),
          claims: [],
          grantedAt: log.createdAt,
          source: 'audit',
        });
      }
    });

    // Fallback: current session from localStorage (always show this if present)
    if (currentRpId && !platforms.has(currentRpId)) {
      platforms.set(currentRpId, {
        clientId: currentRpId,
        name: currentRpName || getClientName(currentRpId),
        claims: Object.keys(currentClaims),
        grantedAt: new Date().toISOString(),
        source: 'local',
      });
    }

    return Array.from(platforms.values());
  };

  const connectedPlatforms = getConnectedPlatforms();

  return (
    <div className="animate-slide-up">
      <h1 className="text-2xl font-bold text-white mb-1">Security & Sign-In</h1>
      <p className="text-vault-on-surface-variant text-sm mb-6">Platforms that accessed your AadhaarConnect identity.</p>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="p-4 rounded-xl bg-vault-surface-low border border-vault-outline-variant/10">
          <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider font-semibold mb-1">Connected</p>
          <p className="text-2xl font-bold text-white">{connectedPlatforms.length}</p>
          <p className="text-xs text-vault-primary mt-0.5">Active platforms</p>
        </div>
        <div className="p-4 rounded-xl bg-vault-surface-low border border-vault-outline-variant/10">
          <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider font-semibold mb-1">Claims Shared</p>
          <p className="text-2xl font-bold text-white">{Object.keys(currentClaims).length}</p>
          <p className="text-xs text-vault-on-surface-variant mt-0.5">Data attributes</p>
        </div>
        <div className="p-4 rounded-xl bg-vault-surface-low border border-vault-outline-variant/10">
          <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider font-semibold mb-1">Status</p>
          <p className="text-2xl font-bold text-vault-primary">●</p>
          <p className="text-xs text-vault-primary mt-0.5">{userHash ? 'Authenticated' : 'Not signed in'}</p>
        </div>
      </div>

      {/* Connected platforms list */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-4 h-4 text-vault-primary" />
          <p className="text-xs font-semibold text-vault-on-surface-variant uppercase tracking-wider">Connected Platforms</p>
        </div>

        {connectedPlatforms.length === 0 ? (
          <div className="bg-vault-surface-low rounded-xl border border-vault-outline-variant/10 p-12 text-center">
            <Shield className="w-10 h-10 text-vault-outline mx-auto mb-3" />
            <p className="text-vault-on-surface-variant text-sm">No platforms have accessed your identity yet.</p>
            <p className="text-vault-outline text-xs mt-1">When you grant consent, connected platforms will appear here.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {connectedPlatforms.map((platform) => {
              const style = getRpStyle(platform.clientId);
              return (
                <div key={platform.clientId} className="bg-vault-surface-low rounded-xl border border-vault-outline-variant/10 p-4">
                  <div className="flex items-start justify-between">
                    {/* Left: platform info */}
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${style.gradient} flex items-center justify-center shadow-sm`}>
                        <Building2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{platform.name}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] text-vault-outline font-mono">{platform.clientId}</span>
                          <span className="text-[10px] text-vault-on-surface-variant">·</span>
                          <span className="text-[10px] text-vault-on-surface-variant">{style.category}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: revoke */}
                    <button
                      onClick={() => handleRevoke(platform.clientId)}
                      disabled={revoking === platform.clientId}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors disabled:opacity-50 flex items-center gap-1.5"
                    >
                      <XCircle className="w-3 h-3" />
                      {revoking === platform.clientId ? 'Revoking...' : 'Revoke'}
                    </button>
                  </div>

                  {/* Shared claims */}
                  {platform.claims.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-vault-outline-variant/8">
                      <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider font-semibold mb-2">Shared Claims</p>
                      <div className="flex flex-wrap gap-1.5">
                        {platform.claims.map(claim => (
                          <span key={claim} className="px-2 py-0.5 text-[10px] font-medium rounded bg-vault-primary/8 text-vault-primary border border-vault-primary/15">
                            {claim}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Timestamp */}
                  <div className="mt-3 flex items-center gap-1.5 text-vault-outline">
                    <Clock className="w-3 h-3" />
                    <span className="text-[10px]">Granted {formatDate(platform.grantedAt)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
