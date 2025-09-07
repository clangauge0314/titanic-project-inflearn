import { motion } from 'framer-motion';
import { SystemHealth } from '@/Types/Admin';
import { DASHBOARD_CONFIG, ANIMATION_CONFIG } from '@/Constants/adminDashboardData';
import SystemHealthCard from './SystemHealthCard';

interface SystemHealthSectionProps {
  healthData: SystemHealth | null;
  lastUpdated: Date | null;
  refreshing: boolean;
}

export default function SystemHealthSection({ healthData, lastUpdated, refreshing }: SystemHealthSectionProps) {
  const healthCards = [
    {
      title: DASHBOARD_CONFIG.systemHealth.fastapi,
      healthStatus: healthData?.fastapi
    },
    {
      title: DASHBOARD_CONFIG.systemHealth.mongodb,
      healthStatus: healthData?.mongodb
    },
    {
      title: DASHBOARD_CONFIG.systemHealth.pytorch,
      healthStatus: healthData?.pytorch_model
    }
  ];

  return (
    <motion.div
      initial={ANIMATION_CONFIG.systemHealth.initial}
      animate={ANIMATION_CONFIG.systemHealth.animate}
      transition={ANIMATION_CONFIG.systemHealth.transition}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">{DASHBOARD_CONFIG.sections.systemHealth}</h2>
        {lastUpdated && (
          <p className="text-slate-400 text-sm">
            마지막 업데이트: {lastUpdated.toLocaleTimeString('ko-KR')}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {healthCards.map((card, index) => (
          <SystemHealthCard
            key={index}
            title={card.title}
            healthStatus={card.healthStatus}
            refreshing={refreshing}
          />
        ))}
      </div>
    </motion.div>
  );
} 