import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Loader2 } from 'lucide-react';
import { HealthStatus } from '@/Types/Admin';
import { STATUS_COLORS } from '@/Constants/adminDashboardData';

interface SystemHealthCardProps {
  title: string;
  healthStatus: HealthStatus | undefined;
  refreshing: boolean;
}

export default function SystemHealthCard({ title, healthStatus, refreshing }: SystemHealthCardProps) {
  const getStatusColor = (status: string | undefined) => {
    switch (status) {
      case 'healthy':
        return STATUS_COLORS.healthy;
      case 'error':
        return STATUS_COLORS.error;
      default:
        return STATUS_COLORS.unknown;
    }
  };

  return (
    <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
      <CardHeader className="pb-3">
        <CardTitle className="text-white flex items-center justify-between">
          <span>{title}</span>
          <div className="flex items-center gap-2">
            {refreshing && (
              <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
            )}
            <div
              className={`w-3 h-3 rounded-full ${getStatusColor(healthStatus?.status)}`}
            />
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-slate-400 text-sm">
          {refreshing ? '새로고침 중...' : (healthStatus?.message || '상태 확인 중...')}
        </p>
      </CardContent>
    </Card>
  );
} 