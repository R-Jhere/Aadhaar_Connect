import { useState } from 'react';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

export default function ApiReference() {
  const [activeTab, setActiveTab] = useState('auth');

  const endpoints = {
    auth: [
      { method: 'POST', path: '/v1/auth/initiate', desc: 'Initiate a new VID-based authentication session', status: 'stable' },
      { method: 'POST', path: '/v1/auth/verify-otp', desc: 'Verify the OTP sent to the user\'s registered mobile', status: 'stable' },
      { method: 'POST', path: '/v1/auth/token', desc: 'Exchange authorization code for access and refresh tokens', status: 'stable' },
      { method: 'POST', path: '/v1/auth/refresh', desc: 'Refresh an expired access token using a refresh token', status: 'stable' },
      { method: 'DELETE', path: '/v1/auth/revoke', desc: 'Revoke an active token and terminate the session', status: 'stable' },
    ],
    identity: [
      { method: 'GET', path: '/v1/identity/claims', desc: 'Retrieve verified identity claims for the authenticated user', status: 'stable' },
      { method: 'POST', path: '/v1/identity/verify', desc: 'Perform real-time identity verification against UIDAI', status: 'stable' },
      { method: 'GET', path: '/v1/identity/consent', desc: 'Retrieve the current consent configuration for a user', status: 'beta' },
      { method: 'PUT', path: '/v1/identity/consent', desc: 'Update or modify consent preferences for data sharing', status: 'beta' },
    ],
    apps: [
      { method: 'POST', path: '/v1/apps/register', desc: 'Register a new client application for OAuth integration', status: 'stable' },
      { method: 'GET', path: '/v1/apps/{client_id}', desc: 'Retrieve details of a registered application', status: 'stable' },
      { method: 'PATCH', path: '/v1/apps/{client_id}', desc: 'Update application settings and redirect URIs', status: 'stable' },
      { method: 'DELETE', path: '/v1/apps/{client_id}', desc: 'Deregister an application and revoke all issued tokens', status: 'stable' },
      { method: 'POST', path: '/v1/apps/{client_id}/rotate', desc: 'Rotate client secret for security compliance', status: 'beta' },
    ],
  };

  const tabs = [
    { id: 'auth', label: 'Authentication', icon: 'key' },
    { id: 'identity', label: 'Identity', icon: 'fingerprint' },
    { id: 'apps', label: 'Applications', icon: 'apps' },
  ];

  const methodColors = {
    GET: 'bg-primary/15 text-primary border-primary/20',
    POST: 'bg-[#60a5fa]/15 text-[#60a5fa] border-[#60a5fa]/20',
    PUT: 'bg-[#fbbf24]/15 text-[#fbbf24] border-[#fbbf24]/20',
    PATCH: 'bg-[#a78bfa]/15 text-[#a78bfa] border-[#a78bfa]/20',
    DELETE: 'bg-error/15 text-error border-error/20',
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-surface font-body">
      <TopNavBar />
      <main className="flex-grow pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-[5%] left-[-5%] w-[30%] h-[30%] bg-[#60a5fa]/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-6">
          {/* Hero */}
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#60a5fa]/10 border border-[#60a5fa]/20 mb-6">
              <span className="material-symbols-outlined text-[#60a5fa] text-sm">code</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#60a5fa]">API Reference</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-on-surface leading-[1.1] mb-6">
              API Reference
            </h1>
            <p className="text-on-surface-variant text-lg max-w-xl leading-relaxed">
              Complete REST API documentation for integrating AadhaarConnect identity verification into your applications.
            </p>
          </div>

          {/* Base URL Card */}
          <div className="bg-[#0e0e0e] rounded-2xl p-6 mb-12 border border-outline-variant/10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant block mb-2">Base URL</span>
                <code className="text-primary font-mono text-lg">https://api.aadhaarconnect.in/v1</code>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  <span className="text-xs font-bold text-primary">API v1.4.2</span>
                </div>
                <span className="text-xs text-on-surface-variant">|</span>
                <span className="text-xs text-on-surface-variant">OpenAPI 3.1</span>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-primary text-on-primary shadow-lg shadow-primary/20'
                    : 'bg-surface-container-high text-on-surface-variant hover:text-white hover:bg-surface-container-highest'
                }`}
              >
                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: activeTab === tab.id ? "'FILL' 1" : "'FILL' 0" }}>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Endpoints List */}
          <div className="bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/5">
            <div className="divide-y divide-white/5">
              {endpoints[activeTab].map((endpoint, i) => (
                <div key={i} className="p-6 hover:bg-surface-container-high/40 transition-colors group cursor-pointer">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <span className={`px-3 py-1 rounded-lg text-[11px] font-black tracking-wider border ${methodColors[endpoint.method]} shrink-0`}>
                        {endpoint.method}
                      </span>
                      <code className="text-sm font-mono text-white truncate">{endpoint.path}</code>
                    </div>
                    <div className="flex-1 flex items-center justify-between gap-4">
                      <p className="text-on-surface-variant text-sm">{endpoint.desc}</p>
                      <div className="flex items-center gap-3 shrink-0">
                        {endpoint.status === 'beta' && (
                          <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-[#fbbf24]/10 text-[#fbbf24] border border-[#fbbf24]/20">Beta</span>
                        )}
                        <span className="material-symbols-outlined text-on-surface-variant/40 group-hover:text-primary transition-colors text-lg">chevron_right</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Code Example */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#0e0e0e] rounded-2xl overflow-hidden border border-outline-variant/10">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-error/40"></span>
                  <span className="w-3 h-3 rounded-full bg-[#fbbf24]/40"></span>
                  <span className="w-3 h-3 rounded-full bg-primary/40"></span>
                </div>
                <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-widest">Request</span>
              </div>
              <div className="p-6">
                <pre className="text-xs font-mono text-primary/80 leading-loose overflow-x-auto">
{`curl -X POST \\
  https://api.aadhaarconnect.in/v1/auth/initiate \\
  -H "Authorization: Bearer {api_key}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "vid": "1234567890123456",
    "scope": ["identity", "age_verification"],
    "redirect_uri": "https://yourapp.com/callback"
  }'`}
                </pre>
              </div>
            </div>

            <div className="bg-[#0e0e0e] rounded-2xl overflow-hidden border border-outline-variant/10">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-error/40"></span>
                  <span className="w-3 h-3 rounded-full bg-[#fbbf24]/40"></span>
                  <span className="w-3 h-3 rounded-full bg-primary/40"></span>
                </div>
                <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-widest">Response — 200 OK</span>
              </div>
              <div className="p-6">
                <pre className="text-xs font-mono text-secondary/80 leading-loose overflow-x-auto">
{`{
  "session_id": "sess_a1b2c3d4e5f6",
  "status": "otp_sent",
  "masked_mobile": "+91 ****5678",
  "expires_in": 300,
  "claims_requested": [
    "full_name",
    "age_over_18"
  ]
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
