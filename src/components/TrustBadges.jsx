import React from 'react';

export default function TrustBadges() {
  return (
    <div className="mt-8 flex items-center justify-center gap-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-[16px] text-on-surface-variant" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
        <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">End-to-End Encrypted</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-[16px] text-on-surface-variant" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
        <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant font-bold">UIDAI Compliant</span>
      </div>
    </div>
  );
}
