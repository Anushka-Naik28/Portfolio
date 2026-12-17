'use client';

import { motion } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { CollectibleStar } from '@/components/StarHunt';
import { personal } from '@/data/portfolio';

export default function LandingSection() {
  const { setHasEntered, setCurrentSection, setRecruiterMode, playChime, reducedMotion } = useUniverse();

  const enterWorld = () => {
    playChime(659.25);
    setHasEntered(true);
    setCurrentSection('world');
  };

  const enterRecruiter = () => {
    playChime(523.25);
    setHasEntered(true);
    setRecruiterMode(true);
  };

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-8 sm:py-10"
      aria-label="Landing screen"
    >
      {/* Dreamy Pastel Nebula Layers */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 42%, rgba(196,181,253,0.28) 0%, rgba(186,230,253,0.16) 42%, rgba(252,231,243,0.08) 68%, transparent 85%)',
        }}
        aria-hidden="true"
      />

      {/* Drifting Soft Pastel Clouds */}
      <motion.div
        className="absolute top-[14%] left-[6%] w-48 sm:w-72 h-20 rounded-full blur-2xl bg-lavender/20 pointer-events-none"
        animate={reducedMotion ? undefined : { x: [0, 30, 0], y: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute bottom-[18%] right-[8%] w-56 sm:w-80 h-24 rounded-full blur-2xl bg-sky-soft/20 pointer-events-none"
        animate={reducedMotion ? undefined : { x: [0, -35, 0], y: [0, 12, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute top-[60%] left-[10%] w-40 h-16 rounded-full blur-2xl bg-pale-pink/15 pointer-events-none"
        animate={reducedMotion ? undefined : { x: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />

      {/* Balanced Centered Container */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
        {/* Floating Miniature Island Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-3 w-[230px] sm:w-[300px]"
        >
          <motion.div
            animate={reducedMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            {/* Hidden Star #1 nestled beside the floating planet */}
            <CollectibleStar starId="star-1" position="absolute top-2 right-4 sm:right-6" />

            <svg viewBox="0 0 420 245" className="w-full h-auto drop-shadow-[0_20px_44px_rgba(196,181,253,0.28)]" aria-hidden="true">
              <defs>
                <linearGradient id="islandTop" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ede9fe" />
                  <stop offset="55%" stopColor="#bae6fd" />
                  <stop offset="100%" stopColor="#fce7f3" />
                </linearGradient>
                <linearGradient id="islandBase" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6d5cae" />
                  <stop offset="100%" stopColor="#1e1b4b" />
                </linearGradient>
                <linearGradient id="portalGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fef9c3" />
                  <stop offset="100%" stopColor="#c4b5fd" />
                </linearGradient>
              </defs>

              <ellipse cx="210" cy="144" rx="174" ry="40" fill="none" stroke="rgba(196,181,253,0.28)" strokeWidth="1.2" strokeDasharray="5 6" />

              {/* Orbiting Pastel Planet */}
              <circle cx="352" cy="60" r="17" fill="#fce7f3" opacity="0.92" />
              <ellipse cx="352" cy="62" rx="27" ry="6.5" fill="none" stroke="#fef9c3" strokeWidth="1.8" transform="rotate(-18 352 62)" />

              {/* Small Moon */}
              <circle cx="64" cy="72" r="10" fill="#fef9c3" opacity="0.9" />

              {/* Floating Island Underside */}
              <path d="M92 150 Q210 236 328 150 L294 157 Q210 210 126 157 Z" fill="url(#islandBase)" opacity="0.95" />
              <ellipse cx="210" cy="150" rx="124" ry="32" fill="url(#islandTop)" />

              {/* Tiny Cozy Studio */}
              <rect x="134" y="98" width="56" height="42" rx="8" fill="#fef9f0" />
              <path d="M128 100 L162 74 L196 100 Z" fill="#a855f7" opacity="0.85" />
              <rect x="150" y="114" width="15" height="26" rx="4" fill="#1e1b4b" />
              <rect x="171" y="110" width="11" height="11" rx="2" fill="#fef9c3" />

              {/* Glowing Portal Arch */}
              <path d="M225 144 V102 A21 21 0 0 1 267 102 V144" fill="none" stroke="#c4b5fd" strokeWidth="7" strokeLinecap="round" />
              <path d="M233 144 V104 A13 13 0 0 1 259 104 V144 Z" fill="url(#portalGlow)" opacity="0.78" />

              {/* Pastel Foliage */}
              <circle cx="110" cy="132" r="13" fill="#a7f3d0" opacity="0.9" />
              <circle cx="120" cy="138" r="9" fill="#bae6fd" opacity="0.85" />
              <circle cx="296" cy="132" r="12" fill="#fbcfe8" opacity="0.9" />
              <circle cx="284" cy="139" r="9" fill="#fef9c3" opacity="0.85" />

              {/* Soft Clouds */}
              <g fill="#fef9f0" opacity="0.72">
                <ellipse cx="88" cy="176" rx="25" ry="9" />
                <ellipse cx="104" cy="171" rx="17" ry="9" />
                <ellipse cx="326" cy="172" rx="26" ry="9" />
                <ellipse cx="310" cy="166" rx="15" ry="8" />
              </g>
            </svg>
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-lavender font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase mb-2.5"
        >
          ✦ A Little Universe of Code, Creativity &amp; Curiosity ✦
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.45 }}
          className="font-display font-bold leading-none mb-3.5 tracking-tight"
          style={{
            fontSize: 'clamp(2.75rem, 6.8vw, 4.85rem)',
            background: 'linear-gradient(135deg, #fef9f0 0%, #c4b5fd 42%, #bae6fd 78%, #fce7f3 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {personal.nameShort}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-cream/90 text-sm sm:text-lg leading-relaxed mb-2 max-w-xl"
        >
          {personal.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="text-sky-soft/90 text-xs sm:text-sm font-medium tracking-wide mb-7"
        >
          {personal.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center gap-3.5 justify-center w-full sm:w-auto mb-5"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={enterWorld}
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-display font-semibold text-sm sm:text-base text-navy-deep shadow-glow-purple transition-all"
            style={{
              background: 'linear-gradient(135deg, #ede9fe 0%, #bae6fd 55%, #fce7f3 100%)',
              border: '1px solid rgba(254,249,240,0.6)',
            }}
          >
            ✦ ENTER MY WORLD
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={enterRecruiter}
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-semibold text-sm sm:text-base text-cream hover:text-lavender transition-all glass border border-lavender/35 hover:border-lavender/70"
          >
            RECRUITER QUICK VIEW
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.7 }}
          className="text-butter/85 text-xs sm:text-sm tracking-wide"
        >
          Explore. Discover. Collect little stars.
        </motion.p>
      </div>
    </section>
  );
}
