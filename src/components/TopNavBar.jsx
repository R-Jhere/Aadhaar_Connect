import { Link } from 'react-router-dom';

export default function TopNavBar() {
  return (
    <nav className="w-full top-0 sticky z-50 bg-surface-container-low border-b border-outline-variant/5 flex justify-between items-center px-6 py-4">
      <Link to="/" className="text-xl font-black tracking-tighter text-primary">
        AadhaarConnect
      </Link>
      <div className="hidden md:flex items-center gap-8 font-body tracking-tight text-sm font-medium">
        <a className="text-on-surface-variant hover:text-white transition-colors duration-200" href="#">Documentation</a>
        <a className="text-on-surface-variant hover:text-white transition-colors duration-200" href="#">API Reference</a>
        <a className="text-on-surface-variant hover:text-white transition-colors duration-200" href="#">Status</a>
      </div>
      <div className="flex items-center gap-4">
        <button className="bg-primary text-on-primary font-body tracking-tight text-sm font-bold px-5 py-2 rounded-full active:scale-95 hover:brightness-110 duration-150 transition-all">
          Login
        </button>
      </div>
    </nav>
  );
}
