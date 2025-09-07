import { Shield, RefreshCw, LogOut, Loader2 } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { AdminUser } from '@/Types/Admin';
import { DASHBOARD_CONFIG } from '@/Constants/adminDashboardData';

export interface DashboardHeaderProps {
  user: AdminUser | null;
  logoutLoading: boolean;
  onRefresh: () => void;
  onLogout: () => void;
}

export default function DashboardHeader({
  user,
  logoutLoading,
  onRefresh,
  onLogout
}: DashboardHeaderProps) {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-800">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">
                {DASHBOARD_CONFIG.title}
              </h1>
              <p className="text-slate-400 text-sm">{DASHBOARD_CONFIG.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-white font-medium">{user?.full_name}</p>
              <p className="text-slate-400 text-sm">@{user?.username}</p>
            </div>

            <Button
              onClick={onRefresh}
              variant="outline"
              size="sm"
              className="border-blue-500/50 text-blue-400 hover:bg-blue-500/10"
            >
              <RefreshCw className="w-4 h-4" />
            </Button>

            <Button
              onClick={onLogout}
              disabled={logoutLoading}
              variant="outline"
              size="sm"
              className="border-rose-500/60 bg-rose-600 text-white hover:bg-rose-700 hover:border-rose-400 shadow-lg hover:shadow-rose-500/25 transition-all duration-200"
            >
              {logoutLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <LogOut className="w-4 h-4 mr-2" />
                  로그아웃
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
} 