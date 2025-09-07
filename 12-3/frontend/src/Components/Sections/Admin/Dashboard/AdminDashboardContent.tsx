import { motion } from "framer-motion";
import { ANIMATION_CONFIG } from "@/Constants/adminDashboardData";
import { useAdminDashboard } from "@/Hooks/useAdminDashboard";

import DashboardHeader from "./DashboardHeader";
import StatisticsSection from "./StatisticsSection";

export default function AdminDashboardContent() {
  const {
    dashboardState,
    filterState,
    statsData,
    statsLoading,
    healthData,
    lastUpdated,
    communityData,
    communityLoading,
    handleLogout,
    handleDeletePrediction,
    handleRefreshAll,
    updateFilter,
    toggleSortOrder,
  } = useAdminDashboard();

  return (
    <motion.div
      initial={ANIMATION_CONFIG.page.initial}
      animate={ANIMATION_CONFIG.page.animate}
      transition={ANIMATION_CONFIG.page.transition}
      className="min-h-screen bg-slate-950"
    >
      <DashboardHeader
        user={dashboardState.user}
        logoutLoading={dashboardState.logoutLoading}
        onRefresh={handleRefreshAll}
        onLogout={handleLogout}
      />
      <main className="container mx-auto px-6 py-8">
        <StatisticsSection statsData={statsData} statsLoading={statsLoading} />
      </main>
    </motion.div>
  );
}
