'use client';

import { useUniverse } from '@/context/UniverseContext';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Star, Sparkles } from 'lucide-react';

export default function Notification() {
  const { notification } = useUniverse();

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          key="notif"
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] glass rounded-2xl px-6 py-3 flex items-center gap-3 shadow-glow-purple"
          style={{ border: '1px solid rgba(196,181,253,0.4)' }}
          role="status"
          aria-live="polite"
        >
          <Sparkles size={16} className="text-yellow-300 animate-twinkle" />
          <span className="text-white font-medium text-sm">{notification}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
