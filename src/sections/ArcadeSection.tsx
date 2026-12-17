'use client';

import { motion } from 'framer-motion';
import { ArcadeConsole } from '@/components/Arcade';

export default function ArcadeSection() {
  return (
    <section className="min-h-screen relative px-4 py-12 max-w-5xl mx-auto flex flex-col items-center" aria-label="Area 9: Arcade">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
        <p className="text-butter font-mono text-xs uppercase tracking-widest mb-2">Area 09 · Mini-Game Arcade</p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-cream mb-3">
          🕹️ The Arcade
        </h2>
        <p className="text-cream/75 max-w-xl mx-auto text-sm sm:text-base">
          Take a break and play two working mini-games built right inside the portfolio — mouse, trackpad, or touch!
        </p>
      </motion.div>

      <div className="w-full max-w-xl h-[500px]">
        <ArcadeConsole />
      </div>
    </section>
  );
}
