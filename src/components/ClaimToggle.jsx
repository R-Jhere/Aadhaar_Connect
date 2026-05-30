import { useState } from 'react';

export default function ClaimToggle({ claim, label, value, defaultChecked, onChange }) {
  const [checked, setChecked] = useState(defaultChecked ?? true);

  const handleToggle = () => {
    const newValue = !checked;
    setChecked(newValue);
    onChange(claim, newValue);
  };

  return (
    <div
      className={`flex items-center justify-between p-4 rounded-xl border transition-colors cursor-pointer ${checked
          ? 'bg-vault-surface-high/40 border-vault-primary/20'
          : 'bg-vault-surface-high/20 border-vault-outline-variant/10 opacity-60'
        }`}
      onClick={handleToggle}
      id={`claim-toggle-${claim}`}
    >
      <div className="flex-1">
        <p className="text-sm font-medium text-vault-on-surface-variant">{label}</p>
        <p className={`text-base font-semibold mt-0.5 ${checked ? 'text-white' : 'text-vault-outline'}`}>
          {typeof value === 'boolean' ? (value ? '✅ Yes' : '❌ No') : String(value)}
        </p>
      </div>
      <div className="ml-4">
        <div className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${checked ? 'bg-vault-primary' : 'bg-vault-outline'}`}>
          <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform duration-200 ${checked ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
        </div>
      </div>
    </div>
  );
}
