import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-[#0a0a0a] border-t border-white/5 pt-20 pb-10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2 flex flex-col items-start">
            <Link to="/" className="flex items-baseline gap-0.5 group mb-6">
              <span className="text-2xl font-extrabold tracking-tight text-white transition-colors">Aadhaar</span>
              <span className="text-2xl font-light tracking-tight text-white/50 group-hover:text-white/80 transition-colors">Connect</span>
              <span className="w-2 h-2 rounded-full bg-primary mb-1 ml-0.5 shadow-[0_0_8px_rgba(75,226,119,0.6)] group-hover:shadow-[0_0_12px_rgba(75,226,119,0.9)] transition-shadow"></span>
            </Link>
            <p className="text-[#a0a0a0] text-sm leading-relaxed mb-8 max-w-sm">
              Enterprise-grade zero-knowledge identity verification infrastructure. We provide the trust layer while ensuring sensitive data never leaves the user's control.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#a0a0a0] hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
                <span className="material-symbols-outlined text-lg">code</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#a0a0a0] hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
                <span className="material-symbols-outlined text-lg">forum</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#a0a0a0] hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
                <span className="material-symbols-outlined text-lg">mail</span>
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="col-span-1">
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6">Product</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">Digital Vault</a></li>
              <li><a href="#" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">Identity API</a></li>
              <li><a href="#" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">Compliance</a></li>
              <li><a href="#" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div className="col-span-1">
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6">Developers</h4>
            <ul className="space-y-4">
              <li><Link to="/docs" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">Documentation</Link></li>
              <li><Link to="/api-reference" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">API Reference</Link></li>
              <li><a href="#" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">SDKs</a></li>
              <li><Link to="/status" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">System Status</Link></li>
            </ul>
          </div>
          <div className="col-span-1">
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">About Us</a></li>
              <li><a href="#" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">Blog</a></li>
              <li><a href="#" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">Careers</a></li>
              <li><a href="#" className="text-[#a0a0a0] hover:text-white text-sm transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <p className="font-body text-xs text-[#a0a0a0]">
              &copy; 2026 AadhaarConnect. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-xs text-[#a0a0a0]">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Security</a>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary">
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <span className="text-[10px] font-bold tracking-[0.1em] uppercase">E2E Encrypted</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
