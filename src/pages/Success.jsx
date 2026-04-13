import { Link } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

export default function Success() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-body">
      <TopNavBar />
      
      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-12 pt-32 md:pt-40">
        {/* Success Container */}
        <div className="max-w-2xl w-full space-y-10">
          
          {/* Hero Status Section */}
          <div className="flex flex-col items-center text-center space-y-6">
            {/* Verified Badge with Glassmorphism Depth */}
            <div className="relative flex items-center justify-center w-32 h-32">
              <div className="absolute inset-0 bg-primary-container/20 rounded-full blur-3xl"></div>
              <div className="glass-card w-24 h-24 rounded-full flex items-center justify-center border border-primary/20 shadow-[0_0_40px_rgba(75,226,119,0.2)]">
                <span className="material-symbols-outlined text-primary text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface">Identity verified</h1>
              <p className="text-on-surface-variant text-lg">Your attributes have been successfully cryptographically signed.</p>
            </div>
          </div>

          {/* Content Grid (Asymmetric Bento Style) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Claims Card */}
            <div className="md:col-span-5 bg-surface-container-high rounded-xl p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.05em] text-primary mb-6">Shared Claims</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-4 py-1.5 rounded-full bg-secondary-container text-secondary text-xs font-medium border border-secondary/10">full_name</span>
                  <span className="px-4 py-1.5 rounded-full bg-secondary-container text-secondary text-xs font-medium border border-secondary/10">age_over_18</span>
                  <span className="px-4 py-1.5 rounded-full bg-secondary-container text-secondary text-xs font-medium border border-secondary/10">postal_code</span>
                  <span className="px-4 py-1.5 rounded-full bg-secondary-container text-secondary text-xs font-medium border border-secondary/10">gender</span>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-outline-variant/15">
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  These data points were verified against the UIDAI central repository and signed by the AadhaarConnect vault.
                </p>
              </div>
            </div>

            {/* Code Block Card */}
            <div className="md:col-span-7 bg-[#0e0e0e] rounded-xl p-6 overflow-hidden flex flex-col border border-outline-variant/10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-error/40"></span>
                  <span className="w-3 h-3 rounded-full bg-tertiary/40"></span>
                  <span className="w-3 h-3 rounded-full bg-primary/40"></span>
                </div>
                <span className="text-[10px] font-mono text-on-surface-variant tracking-widest uppercase">Verified JWT Response</span>
              </div>
              <div className="overflow-y-auto max-h-[180px] pr-2 custom-scrollbar">
                <code className="text-xs font-mono text-[#4be277]/90 break-all leading-loose">
                  eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.<br/>
                  eyJzdWIiOiIxMjM0NTY3ODkwMTIiLCJuYW1lIjoiUm9oYW4gU2hhcm1hIiwiYWdlX2d0XzE4Ijp0cnVlLCJwb3N0YWxfY29kZSI6IjExMDAwMSIsImlhdCI6MTYyNzczNDY4OX0.<br/>
                  SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c_REp-SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c_REp-f36POk6yJV_adQssw5c_REp-
                </code>
              </div>
            </div>
            
          </div>

          {/* CTA Section */}
          <div className="flex flex-col items-center pt-4">
            <Link to="/dashboard" className="group relative inline-flex items-center justify-center bg-gradient-to-br from-primary to-primary-container text-on-primary-container px-10 py-4 rounded-xl font-bold text-base transition-all hover:shadow-[0_0_30px_rgba(75,226,119,0.3)] active:scale-95">
              Continue to Dashboard
              <span className="material-symbols-outlined ml-2 transition-transform group-hover:translate-x-1">arrow_forward</span>
            </Link>
            <p className="mt-4 text-xs text-on-surface-variant font-medium tracking-wide">SECURE REDIRECT INITIATED</p>
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
}
