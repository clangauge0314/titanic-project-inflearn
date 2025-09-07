import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { ADMIN_LOGIN_CONFIG, ANIMATION_CONFIG } from '@/Constants/adminLoginData';

export default function LoginHeader() {
  return (
    <motion.div
      initial={ANIMATION_CONFIG.header.initial}
      animate={ANIMATION_CONFIG.header.animate}
      transition={ANIMATION_CONFIG.header.transition}
      className="text-center mb-8"
    >
      <div className="flex items-center justify-center mb-4">
        <div className="p-3 bg-blue-600 rounded-xl shadow-lg">
          <Shield className="w-8 h-8 text-white" />
        </div>
      </div>
      <h1 className="text-3xl font-bold text-white mb-2">{ADMIN_LOGIN_CONFIG.title}</h1>
      <p className="text-slate-400">{ADMIN_LOGIN_CONFIG.subtitle}</p>
    </motion.div>
  );
} 