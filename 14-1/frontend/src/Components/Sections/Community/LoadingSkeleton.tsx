'use client';

import { motion } from 'framer-motion';

const LoadingSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
          className="relative overflow-hidden"
        >
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg h-64 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-400/10 to-transparent animate-shimmer" />
            
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-slate-700/60 rounded animate-smooth-pulse" />
                  <div className="w-12 h-4 bg-slate-700/60 rounded animate-smooth-pulse" />
                </div>
                <div className="w-16 h-6 bg-slate-700/60 rounded-full animate-smooth-pulse" />
              </div>
              
              <div className="w-32 h-6 bg-slate-700/60 rounded animate-smooth-pulse" style={{ animationDelay: '0.1s' }} />
              
              <div className="flex justify-between items-center">
                <div className="w-16 h-4 bg-slate-700/60 rounded animate-smooth-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="w-12 h-5 bg-slate-700/60 rounded animate-smooth-pulse" style={{ animationDelay: '0.3s' }} />
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <div className="w-12 h-3 bg-slate-700/60 rounded animate-smooth-pulse" style={{ animationDelay: '0.4s' }} />
                  <div className="w-8 h-4 bg-slate-700/60 rounded animate-smooth-pulse" style={{ animationDelay: '0.5s' }} />
                </div>
                <div className="space-y-1">
                  <div className="w-16 h-3 bg-slate-700/60 rounded animate-smooth-pulse" style={{ animationDelay: '0.6s' }} />
                  <div className="w-14 h-4 bg-slate-700/60 rounded animate-smooth-pulse" style={{ animationDelay: '0.7s' }} />
                </div>
              </div>
              
              <div className="border-t border-slate-700 pt-2">
                <div className="w-24 h-3 bg-slate-700/60 rounded animate-smooth-pulse" style={{ animationDelay: '0.8s' }} />
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default LoadingSkeleton; 