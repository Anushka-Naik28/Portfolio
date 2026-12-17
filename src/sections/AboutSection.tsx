'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { personal } from '@/data/portfolio';
import { CollectibleStar } from '@/components/StarHunt';
import { useUniverse } from '@/context/UniverseContext';

const roomObjects = [
  { emoji: '💻', label: 'Laptop', info: 'Building AI systems, full-stack web apps, and Web3 interfaces.', x: 16, y: 26 },
  { emoji: '📚', label: 'Books', info: 'Continuous learning across AI/ML, distributed systems, and software design.', x: 74, y: 18 },
  { emoji: '🎓', label: 'Graduation Cap', info: 'B.E. in AI & ML at Cambridge Institute of Technology, Bengaluru (2023–2027 · CGPA 9.2/10).', x: 46, y: 12 },
  { emoji: '☕', label: 'Chai / Coffee', info: 'Cozy studio fuel — customize this personal note anytime!', x: 24, y: 58 },
  { emoji: '🧠', label: 'AI Symbols', info: 'Artificial Intelligence, Machine Learning, Generative AI, and NLP.', x: 64, y: 44 },
  { emoji: '💎', label: 'Blockchain Crystal', info: 'Solidity, Ethereum, Polygon, and decentralized verification apps.', x: 80, y: 64 },
  { emoji: '🎨', label: 'Paint Palette', info: 'Creative Design, UI/UX, and visual storytelling from Galactic 3D.', x: 14, y: 76 },
  { emoji: '📷', label: 'Camera', info: 'Visual framing and creative perspective.', x: 44, y: 46 },
  { emoji: '🎒', label: 'Backpack', info: 'Curiosity and exploring new technologies beyond a single domain.', x: 48, y: 78 },
  { emoji: '✨', label: 'Stars', info: 'Big ambitions — building meaningful products that combine tech & design.', x: 82, y: 38 },
];

export default function AboutSection() {
  const [activeObj, setActiveObj] = useState<number>(0);
  const { playChime, reducedMotion } = useUniverse();

  const selectObj = (idx: number) => {
    playChime(523.25 + idx * 35);
    setActiveObj(idx);
  };

  return (
    <section className="min-h-screen relative flex flex-col lg:flex-row items-center gap-10 px-4 py-12 max-w-7xl mx-auto" aria-label="Area 1: Origin Room and About Me">
      {/* Left — Story */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="lg:w-1/2 space-y-5"
      >
        <p className="text-pale-pink font-mono text-xs uppercase tracking-widest">Area 01 · My Origin / Personal Room</p>

        <h2 className="font-display font-bold text-4xl sm:text-5xl text-cream leading-tight">
          Hi, I&apos;m{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender via-pale-pink to-sky-soft">
            Anushka D. Naik
          </span>
        </h2>

        <p className="text-cream/85 text-base leading-relaxed">{personal.about}</p>

        <div>
          <p className="text-cream/55 text-xs uppercase tracking-wider font-semibold mb-2.5">Core Interests</p>
          <div className="flex flex-wrap gap-2">
            {personal.interests.map(interest => (
              <span
                key={interest}
                className="text-xs px-3 py-1.5 rounded-full glass-pastel text-lavender-light border border-lavender/25"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* A little more about me */}
        <div className="glass rounded-2xl p-5 border border-lavender/20 space-y-3">
          <p className="text-butter text-xs uppercase tracking-wider font-semibold">
            A little more about me
          </p>
          <ul className="space-y-2.5">
            {personal.funFacts.map((fact, i) => (
              <li key={i} className="text-cream/85 text-xs sm:text-sm leading-relaxed">
                <span className="font-semibold text-lavender">{fact.label}:</span>{' '}
                <span className="text-cream/80">{fact.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Right — Cozy Interactive Studio Room */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="lg:w-1/2 w-full"
      >
        <div
          className="relative w-full aspect-square max-w-md mx-auto rounded-3xl p-4 overflow-hidden glass border border-pale-pink/30 shadow-2xl"
          style={{
            background:
              'radial-gradient(ellipse at 30% 25%, rgba(252,231,243,0.18), rgba(196,181,253,0.12) 45%, rgba(30,27,75,0.8) 85%)',
          }}
        >
          {/* Cozy room backdrop shapes */}
          <svg viewBox="0 0 300 300" className="absolute inset-0 w-full h-full pointer-events-none opacity-25" aria-hidden="true">
            <rect x="35" y="45" width="75" height="65" rx="12" fill="none" stroke="#fef9c3" strokeWidth="1.5" />
            <circle cx="72" cy="74" r="14" fill="#fef9c3" opacity="0.4" />
            <line x1="25" y1="240" x2="275" y2="240" stroke="#c4b5fd" strokeWidth="1.5" />
            <rect x="65" y="210" width="170" height="30" rx="8" fill="#c4b5fd" opacity="0.2" />
          </svg>

          {/* Interactive objects */}
          {roomObjects.map((obj, i) => {
            const isSelected = activeObj === i;
            return (
              <motion.button
                key={obj.label}
                type="button"
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl transition-all border ${
                  isSelected
                    ? 'bg-lavender/35 border-cream shadow-glow-purple z-20 scale-110'
                    : 'bg-navy-deep/55 border-white/15 hover:border-lavender/60 z-10'
                }`}
                style={{ left: `${obj.x}%`, top: `${obj.y}%` }}
                animate={reducedMotion ? undefined : { y: [0, i % 2 === 0 ? -5 : 5, 0] }}
                transition={{ duration: 4 + (i % 3), repeat: Infinity }}
                whileHover={{ scale: 1.18 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => selectObj(i)}
                aria-label={`${obj.label}: ${obj.info}`}
                aria-pressed={isSelected}
              >
                {obj.emoji}
              </motion.button>
            );
          })}

          {/* Hidden Star #2 */}
          <CollectibleStar starId="star-2" position="bottom-6 left-1/3" />
        </div>

        {/* Selected object info card */}
        <div className="max-w-md mx-auto mt-4 glass-pastel rounded-2xl p-4 border border-lavender/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{roomObjects[activeObj].emoji}</span>
            <div>
              <p className="font-display font-semibold text-sm text-cream">
                {roomObjects[activeObj].label}
              </p>
              <p className="text-cream/80 text-xs sm:text-sm leading-relaxed mt-0.5">
                {roomObjects[activeObj].info}
              </p>
            </div>
          </div>
          <p className="text-[11px] text-cream/50 mt-2 font-mono">
            Click any object in the studio room above to reveal its story.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
