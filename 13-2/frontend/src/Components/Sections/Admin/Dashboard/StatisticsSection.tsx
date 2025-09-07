import { motion } from "framer-motion";
import { StatisticsData } from "@/Types/Admin";
import {
  DASHBOARD_CONFIG,
  ANIMATION_CONFIG,
} from "@/Constants/adminDashboardData";
import { TrendingUp, Users, Activity } from "lucide-react";
import StatisticsCard from "./StatisticsCard";

interface StatisticsSectionProps {
  statsData: StatisticsData | null;
  statsLoading: boolean;
}

interface StatsCard {
  title: string;
  value: number;
  description: string;
  icon: React.ReactElement;
  formatter: (value: number) => string;
  delay: number;
  color: string;
}

export const formatPercent = (value: number) => `${value.toFixed(1)}%`;
export const formatCount = (value: number) => value.toLocaleString();

export const createStatsCards = (
  statsData: StatisticsData | null
): StatsCard[] => [
  {
    title: DASHBOARD_CONFIG.stats.totalPredictions.title,
    value: statsData?.total_predictions || 0,
    description: DASHBOARD_CONFIG.stats.totalPredictions.description,
    icon: <TrendingUp className="w-4 h-4 text-blue-400" />,
    formatter: formatCount,
    delay: 0.2,
    color: "text-blue-400",
  },
  {
    title: DASHBOARD_CONFIG.stats.survived.title,
    value: statsData?.survival_ratio.survived || 0,
    description: DASHBOARD_CONFIG.stats.survived.description,
    icon: <Users className="w-4 h-4 text-green-400" />,
    formatter: formatCount,
    delay: 0.4,
    color: "text-green-400",
  },
  {
    title: DASHBOARD_CONFIG.stats.died.title,
    value: statsData?.survival_ratio.died || 0,
    description: DASHBOARD_CONFIG.stats.died.description,
    icon: <Users className="w-4 h-4 text-red-400" />,
    formatter: formatCount,
    delay: 0.6,
    color: "text-red-400",
  },
  {
    title: DASHBOARD_CONFIG.stats.avgSurvival.title,
    value: statsData?.avg_survival_probability || 0,
    description: DASHBOARD_CONFIG.stats.avgSurvival.description,
    icon: <Activity className="w-4 h-4 text-purple-400" />,
    formatter: formatPercent,
    delay: 0.8,
    color: "text-purple-400",
  },
];

export default function StatisticsSection({
  statsData,
  statsLoading,
}: StatisticsSectionProps) {
  const statsCards = createStatsCards(statsData);

  return (
    <motion.div
      initial={ANIMATION_CONFIG.statistics.initial}
      animate={ANIMATION_CONFIG.statistics.animate}
      transition={ANIMATION_CONFIG.statistics.transition}
      className="mb-8"
    >
      <h2 className="text-2xl font-bold text-white mb-6">
        {DASHBOARD_CONFIG.sections.statistics}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((card, index) => (
          <StatisticsCard
            key={index}
            title={card.title}
            value={card.value}
            description={card.description}
            icon={card.icon}
            loading={statsLoading}
            formatter={card.formatter}
            delay={card.delay}
            color={card.color}
          />
        ))}
      </div>
    </motion.div>
  );
}
