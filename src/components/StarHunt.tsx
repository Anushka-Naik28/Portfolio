'use client';

import { useState } from 'react';
import { useUniverse } from '@/context/UniverseContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles, X } from 'lucide-react';
import { stars as starData } from '@/data/portfolio';

interface CollectibleStarProps {
  starId: string;
  position?: string;
}

export function CollectibleStar({ starId, position }: CollectibleStarProps) {
  const { collectedStars, collectStar } = useUniverse();
  const isCollected = collectedStars.includes(starId);
  const starInfo = starData.find(s => s.id === starId);

  if (isCollected) return null;

  return (
    <motion.button
      type="button"
      className={`${position ?? 'absolute'} z-30 group p-1.5 rounded-full focus-visible:ring-2 focus-visible:ring-yellow-300`}
      onClick={() => collectStar(starId)}
      whileHover={{ scale: 1.28 }}
      whileTap={{ scale: 0.9 }}
      title={`Collect ${starInfo?.label ?? 'hidden star'}`}
      aria-label={`Collect hidden star: ${starInfo?.label ?? starId}`}
    >
      <motion.div
        animate={{
          rotate: [0, 14, -14, 0],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{ duration: 2.6, repeat: Infinity }}
        className="relative flex items-center justify-center"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" className="drop-shadow-[0_0_10px_rgba(254,249,195,0.85)]">
          <path
            d="M12 2l2.6 6.2L21 9l-4.8 4.4L17.5 20 12 16.6 6.5 20l1.3-6.6L3 9l6.4-.8L12 2z"
            fill="#fef08a"
            stroke="#fbbf24"
            strokeWidth="1.2"
          />
        </svg>
      </motion.div>
    </motion.button>
  );
}

export function StarCounter() {
  const { collectedStars, secretUnlocked, setCurrentSection } = useUniverse();
  const [openLog, setOpenLog] = useState(false);
  const count = collectedStars.length;

  return (
    <>
      <motion.button
        type="button"
        className="fixed bottom-2 right-2 sm:bottom-6 sm:right-6 z-50 glass rounded-2xl px-3.5 py-2 flex items-center gap-2 cursor-pointer border border-butter/35 shadow-lg"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => {
          if (secretUnlocked) {
            setCurrentSection('secret');
          } else {
            setOpenLog(v => !v);
          }
        }}
        title={secretUnlocked ? 'Open unlocked Secret Room!' : `${count}/5 stars collected — click for progress`}
        aria-label={`${count} of 5 stars collected. ${secretUnlocked ? 'Secret Room unlocked, click to enter.' : 'Click for progress.'}`}
      >
        <Star size={15} className="text-yellow-300" fill="currentColor" />
        <span className="text-butter font-mono text-xs font-semibold">{count}/5</span>
        {secretUnlocked && (
          <span className="flex items-center gap-1 text-[11px] text-yellow-200 font-semibold">
            <Sparkles size={12} /> Secret Room
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {openLog && !secretUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="fixed bottom-16 right-3 sm:right-6 z-50 w-72 glass rounded-2xl p-4 border border-butter/30 shadow-2xl"
            role="dialog"
            aria-label="Star Hunt progress"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="font-display font-semibold text-xs text-butter uppercase tracking-wider">
                Secret Star Hunt ({count}/5)
              </p>
              <button onClick={() => setOpenLog(false)} className="text-cream/50 hover:text-cream" aria-label="Close star log">
                <X size={14} />
              </button>
            </div>
            <p className="text-cream/70 text-xs mb-3 leading-relaxed">
              5 little stars are tucked across the universe. Collect all 5 to unlock the Secret Room!
            </p>
            <div className="space-y-1.5">
              {starData.map((s, idx) => {
                const found = collectedStars.includes(s.id);
                return (
                  <div
                    key={s.id}
                    className={`flex items-center gap-2 text-xs px-2.5 py-1.5 rounded-lg border ${
                      found
                        ? 'bg-butter/15 border-butter/40 text-butter'
                        : 'bg-white/5 border-white/10 text-cream/50'
                    }`}
                  >
                    <span>{found ? '★' : '☆'}</span>
                    <span className="font-medium">
                      {found ? s.label : `Star #${idx + 1} — Undiscovered`}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
