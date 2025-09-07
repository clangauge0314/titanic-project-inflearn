import { motion } from "framer-motion";
import { LoginFormData } from "@/Types/Admin";
import { ANIMATION_CONFIG } from "@/Constants/adminLoginData";
import LoginHeader from "./LoginHeader";

export default function AdminLoginContent() {
  return (
    <motion.div
      initial={ANIMATION_CONFIG.page.initial}
      animate={ANIMATION_CONFIG.page.animate}
      transition={ANIMATION_CONFIG.page.transition}
      className="min-h-screen bg-slate-950 flex items-center justify-center p-6"
    >
      <div className="w-full max-w-md">
        <LoginHeader />
      </div>
    </motion.div>
  );
}
