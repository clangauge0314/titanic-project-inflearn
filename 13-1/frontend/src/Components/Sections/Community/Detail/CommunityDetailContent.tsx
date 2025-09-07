import { motion } from "framer-motion";
import Navbar from "@/Components/Layout/Navbar/Navbar";
import Footer from "@/Components/Layout/Footer/Footer";
import { PredictionData } from "@/Types/Community";

import DetailHeader from "./DetailHeader";
import SurvivalProbabilityCard from "./SurvivalProbabilityCard";
import PassengerInfoCard from "./PassengerInfoCard";
import PredictionInfoCard from "./PredictionInfoCard";
import AIAnalysisAlert from "./AIAnalysisAlert";

interface CommunityDetailContentProps {
  prediction: PredictionData;
}

export default function CommunityDetailContent({
  prediction,
}: CommunityDetailContentProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-slate-950"
    >
      <Navbar />

      <main className="py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <DetailHeader prediction={prediction} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <SurvivalProbabilityCard prediction={prediction} />
            <PassengerInfoCard prediction={prediction} />
          </div>

          <PredictionInfoCard prediction={prediction} />
          <AIAnalysisAlert prediction={prediction} />
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
