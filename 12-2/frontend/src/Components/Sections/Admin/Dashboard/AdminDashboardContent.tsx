import { motion } from "framer-motion";
import { ANIMATION_CONFIG } from "@/Constants/adminDashboardData";
import { useAdminDashboard } from "@/Hooks/useAdminDashboard";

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
      <h1 className="text-white text-2xl font-bold">Admin Dashboard</h1>
    </motion.div>
  );
}
