import { Loader2 } from 'lucide-react';
import { ADMIN_LOGIN_CONFIG } from '@/Constants/adminLoginData';

export default function LoadingState() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="w-8 h-8 mx-auto mb-4 text-blue-500 animate-spin" />
        <p className="text-slate-400">{ADMIN_LOGIN_CONFIG.authCheckingText}</p>
      </div>
    </div>
  );
} 