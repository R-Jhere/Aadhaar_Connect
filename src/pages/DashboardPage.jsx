import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Activity, Key, Clock, Network, Cpu, Building2, Lock } from 'lucide-react';
import api from '../api/axios';

const RP_STYLES = {
  'groww': { gradient: 'from-emerald-600 to-green-500', label: 'Groww', category: 'Investment' },
  'phonepe': { gradient: 'from-purple-600 to-indigo-500', label: 'PhonePe', category: 'Payments' },
  'hdfc-bank': { gradient: 'from-blue-600 to-blue-500', label: 'HDFC Bank', category: 'Banking' },
  'paytm': { gradient: 'from-cyan-600 to-sky-500', label: 'Paytm', category: 'Payments' },
  'amazon-in': { gradient: 'from-orange-600 to-amber-500', label: 'Amazon India', category: 'E-Commerce' },
};

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const userHash = localStorage.getItem('ac_userHash');
  const userName = localStorage.getItem('ac_userName') || 'User';

  // Current RP from localStorage
  const currentRpId = localStorage.getItem('ac_selectedRpId');
  const currentRpName = localStorage.getItem('ac_selectedRpName');
  const currentClaims = (() => {
    try { return JSON.parse(localStorage.getItem('ac_claims') || '{}'); } catch { return {}; }
  })();
  const claimKeys = Object.keys(currentClaims);

  useEffect(() => {
    if (userHash) {
      api.get(`/api/user/stats?userHash=${userHash}`)
        .then(res => setStats(res.data.data))
        .catch(console.error);
    }
  }, [userHash]);

  const totalEvents = stats?.totalEvents || 0;
  const activeConsents = stats?.activeConsents || (currentRpId ? 1 : 0);
  const lastEventTime = stats?.lastEventTime;

  const getTimeAgo = (dateStr) => {
    if (!dateStr) return 'Just now';
    const diff = Date.now() - new Date(dateStr).getTime();
    if (diff < 1000) return 'Just now';
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const getRpStyle = (id) => RP_STYLES[id] || { gradient: 'from-gray-600 to-gray-500', label: id, category: 'Service' };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants}>
      <motion.div variants={itemVariants} className="mb-8">
        <h1 className="text-2xl font-bold text-white tracking-tight mb-1">Identity Dashboard</h1>
        <p className="text-vault-on-surface-variant text-sm">
          Welcome back, <span className="text-white font-medium">{userName}</span>. Real-time telemetry for your decentralized identity.
        </p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <motion.div variants={itemVariants} className="bg-vault-surface-low rounded-xl p-5 border border-vault-outline-variant/10">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] text-vault-on-surface-variant uppercase tracking-wider font-semibold">Cryptographic Ops</p>
            <div className="w-9 h-9 rounded-lg bg-vault-primary/10 flex items-center justify-center">
              <Key className="w-4 h-4 text-vault-primary" />
            </div>
          </div>
          <p className="text-3xl font-bold text-white">{totalEvents.toLocaleString()}</p>
          <div className="mt-3 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-green-400" />
            <p className="text-xs text-green-400 font-medium">Verified Signatures</p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-vault-surface-low rounded-xl p-5 border border-vault-outline-variant/10">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] text-vault-on-surface-variant uppercase tracking-wider font-semibold">Network Health</p>
            <div className="w-9 h-9 rounded-lg bg-green-500/10 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-green-400" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-white">100%</p>
            <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-green-500/15 text-green-400">SECURE</span>
          </div>
          <p className="text-xs text-vault-on-surface-variant mt-3">No anomalous requests detected.</p>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-vault-surface-low rounded-xl p-5 border border-vault-outline-variant/10">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] text-vault-on-surface-variant uppercase tracking-wider font-semibold">Last Sync</p>
            <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          <p className="text-3xl font-bold text-white">{getTimeAgo(lastEventTime)}</p>
          <div className="mt-3 flex items-center gap-1.5">
            <Network className="w-3.5 h-3.5 text-blue-400" />
            <p className="text-xs text-blue-400 font-medium">Real-time ledger sync</p>
          </div>
        </motion.div>
      </div>

      {/* Active Platform + Connection Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">

        {/* Current Platform — main card */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-vault-surface-low rounded-xl p-5 border border-vault-outline-variant/10">
          <h2 className="text-sm font-semibold text-vault-on-surface-variant uppercase tracking-wider mb-4 flex items-center gap-2">
            <Network className="w-4 h-4" /> Active Connection
          </h2>

          {currentRpId ? (() => {
            const style = getRpStyle(currentRpId);
            return (
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${style.gradient} flex items-center justify-center shadow-sm`}>
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white">{currentRpName || style.label}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-vault-outline font-mono">{currentRpId}</span>
                      <span className="text-xs text-vault-on-surface-variant">·</span>
                      <span className="text-xs text-vault-on-surface-variant">{style.category}</span>
                    </div>
                    {/* Shared claims */}
                    {claimKeys.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {claimKeys.map(c => (
                          <span key={c} className="px-2 py-0.5 text-[10px] font-medium rounded bg-vault-primary/8 text-vault-primary border border-vault-primary/15">{c}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-green-500/10 border border-green-500/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span className="text-[10px] font-semibold text-green-400">CONNECTED</span>
                </div>
              </div>
            );
          })() : (
            <div className="text-center py-6">
              <Lock className="w-8 h-8 text-vault-outline mx-auto mb-2" />
              <p className="text-sm text-vault-on-surface-variant">No active platform connection</p>
              <p className="text-xs text-vault-outline mt-0.5">Grant consent to a platform to see it here</p>
            </div>
          )}
        </motion.div>

        {/* Quick stats sidebar */}
        <motion.div variants={itemVariants} className="bg-vault-surface-low rounded-xl p-5 border border-vault-outline-variant/10">
          <h2 className="text-sm font-semibold text-vault-on-surface-variant uppercase tracking-wider mb-4 flex items-center gap-2">
            <Cpu className="w-4 h-4" /> Identity Status
          </h2>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-vault-surface-high/30 border border-vault-outline-variant/8">
              <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider mb-1 font-medium">Verification</p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <p className="text-sm font-semibold text-white">Fully Verified</p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-vault-surface-high/30 border border-vault-outline-variant/8">
              <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider mb-1 font-medium">Relying Parties</p>
              <p className="text-xl font-bold text-white">{activeConsents} <span className="text-sm font-normal text-vault-on-surface-variant">Active</span></p>
            </div>
            <div className="p-3 rounded-lg bg-vault-surface-high/30 border border-vault-outline-variant/8">
              <p className="text-[10px] text-vault-on-surface-variant uppercase tracking-wider mb-1 font-medium">Access Model</p>
              <p className="text-sm font-semibold text-vault-primary">Consent-Gated</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Telemetry */}
      {stats?.eventCounts && (
        <motion.div variants={itemVariants} className="bg-vault-surface-low rounded-xl p-5 border border-vault-outline-variant/10">
          <h2 className="text-sm font-semibold text-vault-on-surface-variant uppercase tracking-wider mb-4 flex items-center gap-2">
            <Cpu className="w-4 h-4" /> Telemetry
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {Object.entries(stats.eventCounts).map(([type, count]) => (
              <div key={type} className="flex items-center justify-between p-3 rounded-lg bg-vault-surface-high/30 border border-vault-outline-variant/8">
                <p className="text-xs text-vault-on-surface-variant font-mono">{type}</p>
                <p className="text-sm font-bold text-white bg-vault-surface-high px-2.5 py-0.5 rounded">{count}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
