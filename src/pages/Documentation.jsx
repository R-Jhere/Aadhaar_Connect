import { Link } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

export default function Documentation() {
  const sections = [
    {
      icon: 'rocket_launch',
      title: 'Getting Started',
      desc: 'Set up your AadhaarConnect integration in under 15 minutes with our step-by-step quickstart guide.',
      tags: ['Quickstart', 'Setup', 'Installation'],
    },
    {
      icon: 'integration_instructions',
      title: 'SDK Integration',
      desc: 'Native SDKs for React, Node.js, Python, and Go. Drop-in components for seamless identity verification.',
      tags: ['React', 'Node.js', 'Python', 'Go'],
    },
    {
      icon: 'token',
      title: 'Authentication Flow',
      desc: 'Understand the VID → OTP → Consent → Token pipeline. Learn how zero-knowledge proofs protect user data.',
      tags: ['OAuth 2.0', 'OIDC', 'JWT'],
    },
    {
      icon: 'webhook',
      title: 'Webhooks & Events',
      desc: 'Real-time notifications for consent changes, token rotations, and identity verification completions.',
      tags: ['Events', 'Callbacks', 'Real-time'],
    },
    {
      icon: 'shield',
      title: 'Security Best Practices',
      desc: 'Encryption standards, key rotation policies, and compliance guidelines for enterprise deployments.',
      tags: ['Encryption', 'Compliance', 'DPDP Act'],
    },
    {
      icon: 'bug_report',
      title: 'Error Handling',
      desc: 'Comprehensive error codes, troubleshooting guides, and debugging strategies for production environments.',
      tags: ['Errors', 'Debugging', 'FAQ'],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-surface font-body">
      <TopNavBar />
      <main className="flex-grow pt-32 pb-24 relative overflow-hidden">
        {/* Background accents */}
        <div className="absolute top-[-10%] right-[-5%] w-[35%] h-[35%] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[25%] h-[25%] bg-secondary/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-6">
          {/* Hero */}
          <div className="mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/30 border border-outline-variant/20 mb-6">
              <span className="material-symbols-outlined text-primary text-sm">menu_book</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Documentation</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-on-surface leading-[1.1] mb-6">
              Build with<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">AadhaarConnect</span>
            </h1>
            <p className="text-on-surface-variant text-lg max-w-xl leading-relaxed mb-10">
              Everything you need to integrate Aadhaar-based identity verification into your application — from quick start guides to advanced security patterns.
            </p>
            <div className="relative max-w-xl">
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant/40">search</span>
              <input
                className="w-full bg-surface-container-high border-none rounded-2xl pl-14 pr-6 py-5 text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-lg"
                placeholder="Search documentation..."
                type="text"
              />
            </div>
          </div>

          {/* Documentation Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section) => (
              <div
                key={section.title}
                className="group bg-surface-container-low hover:bg-surface-container-high p-8 rounded-3xl transition-all duration-300 cursor-pointer border border-transparent hover:border-outline-variant/10 hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]"
              >
                <div className="w-12 h-12 rounded-2xl bg-surface-container-highest flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-on-primary text-primary transition-colors duration-300">
                  <span className="material-symbols-outlined">{section.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{section.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{section.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {section.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-surface-container-highest text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-20 glass-card p-12 rounded-3xl text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 pointer-events-none"></div>
            <div className="relative z-10">
              <span className="material-symbols-outlined text-primary text-5xl mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>support_agent</span>
              <h3 className="text-3xl font-extrabold text-white mb-4">Need Help?</h3>
              <p className="text-on-surface-variant max-w-md mx-auto mb-8">
                Our developer support team is available 24/7 to help you with integration questions and troubleshooting.
              </p>
              <div className="flex justify-center gap-4">
                <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary-container font-bold px-8 py-4 rounded-xl hover:shadow-[0_8px_20px_rgba(75,226,119,0.3)] transition-all active:scale-95">
                  Contact Support
                </button>
                <Link to="/api-reference" className="bg-surface-container-high text-on-surface font-bold px-8 py-4 rounded-xl border border-outline-variant/15 hover:bg-surface-container-highest transition-all active:scale-95">
                  API Reference →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
