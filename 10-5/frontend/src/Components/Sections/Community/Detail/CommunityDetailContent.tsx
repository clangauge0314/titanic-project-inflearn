import { motion } from "framer-motion";
import Navbar from "@/Components/Layout/Navbar/Navbar";
import Footer from "@/Components/Layout/Footer/Footer";
import { PredictionData } from "@/Types/Community";

interface CommunityDetailContentProps {
  prediction: PredictionData;
}

export default function CommunityDetailContent({
  prediction,
}: CommunityDetailContentProps) {
  console.log(prediction);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-slate-950"
    >
      <Navbar />

      <main className="py-20"></main>

      <Footer />
    </motion.div>
  );
}
