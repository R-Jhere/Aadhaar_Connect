export default function Footer() {
  return (
    <footer className="w-full py-12 bg-[#131313] mt-auto flex flex-col items-center gap-6 text-center">
      <div className="flex flex-wrap justify-center gap-8 px-6 mb-4">
        <a className="font-['Inter'] text-xs uppercase tracking-[0.05em] text-[#bccbb9] hover:text-[#4be277] opacity-80 hover:opacity-100 transition-opacity" href="#">Privacy Policy</a>
        <a className="font-['Inter'] text-xs uppercase tracking-[0.05em] text-[#bccbb9] hover:text-[#4be277] opacity-80 hover:opacity-100 transition-opacity" href="#">Terms of Service</a>
        <a className="font-['Inter'] text-xs uppercase tracking-[0.05em] text-[#bccbb9] hover:text-[#4be277] opacity-80 hover:opacity-100 transition-opacity" href="#">Security Architecture</a>
        <a className="font-['Inter'] text-xs uppercase tracking-[0.05em] text-[#bccbb9] hover:text-[#4be277] opacity-80 hover:opacity-100 transition-opacity" href="#">Contact</a>
      </div>
      <p className="font-['Inter'] text-xs uppercase tracking-[0.05em] text-[#bccbb9] opacity-60">
        © 2024 AadhaarConnect. The Digital Vault.
      </p>
      {/* Signature Element */}
      <div className="mt-4 flex items-center gap-2 text-primary/30">
        <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
        <span className="text-[9px] font-bold tracking-[0.2em] uppercase">Encrypted Connection</span>
      </div>
    </footer>
  );
}
