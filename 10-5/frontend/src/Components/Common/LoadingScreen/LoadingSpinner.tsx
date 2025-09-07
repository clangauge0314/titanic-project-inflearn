'use client';

import { motion } from 'framer-motion';
import { Ship } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: { container: 'w-8 h-8', icon: 'w-4 h-4' },
  md: { container: 'w-12 h-12', icon: 'w-6 h-6' },
  lg: { container: 'w-16 h-16', icon: 'w-8 h-8' }
};

const LoadingSpinner = ({ size = 'lg', className = '' }: LoadingSpinnerProps) => {
  const { container, icon } = sizeClasses[size];

  return (
    <motion.div
      className={`${container} bg-slate-800 rounded-2xl flex items-center justify-center shadow-lg ${className}`}
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
    >
      <Ship className={`${icon} text-orange-300`} />
    </motion.div>
  );
};

export default LoadingSpinner; 