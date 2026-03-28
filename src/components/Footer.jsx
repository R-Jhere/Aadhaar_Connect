export default function Footer() {
  return (
    <footer className="w-full py-12 bg-surface-container-lowest mt-auto flex flex-col items-center gap-6 text-center">
      <div className="flex flex-wrap justify-center gap-8 px-6 mb-4">
        <a className="font-body text-xs uppercase tracking-[0.05em] text-on-surface-variant hover:text-primary opacity-80 hover:opacity-100 transition-opacity" href="#">Privacy Policy</a>
        <a className="font-body text-xs uppercase tracking-[0.05em] text-on-surface-variant hover:text-primary opacity-80 hover:opacity-100 transition-opacity" href="#">Terms of Service</a>
        <a className="font-body text-xs uppercase tracking-[0.05em] text-on-surface-variant hover:text-primary opacity-80 hover:opacity-100 transition-opacity" href="#">Security Architecture</a>
        <a className="font-body text-xs uppercase tracking-[0.05em] text-on-surface-variant hover:text-primary opacity-80 hover:opacity-100 transition-opacity" href="#">Contact</a>
      </div>
      <p className="font-body text-xs uppercase tracking-[0.05em] text-on-surface-variant opacity-60">
        © 2026 AadhaarConnect. The Digital Vault.
      </p>
      {/* Signature Element */}
      <div className="mt-4 flex items-center gap-2 text-primary/30">
        <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
        <span className="text-[9px] font-bold tracking-[0.2em] uppercase">Encrypted Connection</span>
      </div>
    </footer>
  );
}
