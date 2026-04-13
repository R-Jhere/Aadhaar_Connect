import { Link, useLocation } from 'react-router-dom';

export default function TopNavBar() {
  const location = useLocation();
  const isAuthPage = ['/vid', '/otp', '/consent', '/success'].includes(location.pathname);

  return (
    <div className="w-full fixed top-6 z-50 flex justify-center px-4 md:px-6 pointer-events-none">
      <nav className="w-full max-w-6xl bg-[#131313]/80 backdrop-blur-2xl border border-white/10 flex items-center px-6 py-3 rounded-full shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] pointer-events-auto transition-all duration-300">
        
        {/* Left Brand Area */}
        <div className="flex-1 flex justify-start">
          <Link to="/" className="flex items-baseline gap-0.5 group">
            <span className="text-xl font-extrabold tracking-tight text-white transition-colors">Aadhaar</span>
            <span className="text-xl font-light tracking-tight text-white/50 group-hover:text-white/80 transition-colors">Connect</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary mb-1 ml-0.5 shadow-[0_0_8px_rgba(75,226,119,0.6)] group-hover:shadow-[0_0_12px_rgba(75,226,119,0.9)] transition-shadow"></span>
          </Link>
        </div>

        {/* Center Links (Hidden on small screens to prevent collision) */}
        <div className="hidden lg:flex items-center justify-center gap-10 font-body tracking-tight text-sm font-medium">
          <Link className="text-[#a0a0a0] hover:text-white transition-colors duration-200" to="/docs">Documentation</Link>
          <Link className="text-[#a0a0a0] hover:text-white transition-colors duration-200" to="/api-reference">API Reference</Link>
          <Link className="text-[#a0a0a0] hover:text-white transition-colors duration-200" to="/status">Status</Link>
        </div>

        {/* Right CTA Area */}
        <div className="flex-1 flex justify-end items-center gap-4">
          {!isAuthPage ? (
            <Link to="/vid" className="bg-primary/10 text-primary border border-primary/20 font-body tracking-tight text-sm font-bold px-6 py-2 rounded-full active:scale-95 hover:bg-primary/20 hover:border-primary/40 transition-all flex items-center gap-2">
              Sign In
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          ) : (
            <Link to="/" className="text-[#a0a0a0] hover:text-white font-body tracking-tight text-sm font-bold px-6 py-2 rounded-full hover:bg-white/5 transition-all active:scale-95">
              Cancel
            </Link>
          )}
        </div>
        
      </nav>
    </div>
  );
}
