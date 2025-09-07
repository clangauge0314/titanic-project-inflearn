import { motion } from 'framer-motion';
import Link from 'next/link';
import { ADMIN_LOGIN_CONFIG, ANIMATION_CONFIG } from '@/Constants/adminLoginData';

export default function LoginFooter() {
  return (
    <motion.div
      initial={ANIMATION_CONFIG.footer.initial}
      animate={ANIMATION_CONFIG.footer.animate}
      transition={ANIMATION_CONFIG.footer.transition}
      className="text-center mt-6"
    >
      <Link
        href="/"
        className="text-slate-400 hover:text-white transition-colors text-sm"
      >
        {ADMIN_LOGIN_CONFIG.homeLinkText}
      </Link>
    </motion.div>
  );
} 