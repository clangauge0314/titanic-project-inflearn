import { motion } from "framer-motion";
import { ANIMATION_CONFIG } from "@/Constants/adminDashboardData";
import { useAdminDashboard } from "@/Hooks/useAdminDashboard";

import DashboardHeader from "./DashboardHeader";
import StatisticsSection from "./StatisticsSection";
import PredictionsSection from "./PredictionsSection";
import SystemHealthSection from "./SystemHealthSection";

export default function AdminDashboardContent() {
  const {
    dashboardState,
    filterState,
    statsData,
    statsLoading,
    healthData,
    healthRefreshing,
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

        <PredictionsSection
          predictions={communityData}
          loading={communityLoading}
          filterState={filterState}
          onFilterChange={updateFilter}
          onSortOrderToggle={toggleSortOrder}
          onDelete={handleDeletePrediction}
        />

        <SystemHealthSection
          healthData={healthData}
          lastUpdated={lastUpdated}
          refreshing={healthRefreshing}
        />
      </main>
    </motion.div>
  );
}
