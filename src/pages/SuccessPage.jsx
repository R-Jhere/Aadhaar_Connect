import { useSearchParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export default function SuccessPage() {
  const [searchParams] = useSearchParams();
  const code = searchParams.get('code') || '';

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-slide-up text-center">
        <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-vault-primary/15 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-vault-primary" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-1.5">Authorization Complete</h1>
        <p className="text-vault-on-surface-variant text-sm mb-6">Your identity has been verified and consent was granted.</p>

        <div className="bg-vault-surface-low rounded-xl border border-vault-outline-variant/10 p-5 text-left">
          <p className="text-sm font-medium text-vault-on-surface-variant mb-2">Authorization Code</p>
          <p className="text-xs font-mono text-vault-primary bg-vault-surface-high/40 p-3 rounded-lg break-all border border-vault-outline-variant/8">
            {code || 'No code received'}
          </p>
          <p className="text-xs text-vault-outline mt-3">
            This code will be exchanged for a JWT token by the Relying Party.
          </p>
        </div>
      </div>
    </div>
  );
}
