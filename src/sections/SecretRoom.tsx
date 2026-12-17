'use client';

import { motion } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { personal } from '@/data/portfolio';

export default function SecretRoom() {
  const { currentSection, setCurrentSection, secretUnlocked } = useUniverse();

  if (currentSection !== 'secret') return null;

  return (
    <section className="min-h-screen relative flex items-center justify-center px-4 py-16" aria-label="Secret Star Room">
      <div
        className="absolute inset-0 opacity-45 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 50%, rgba(254,249,195,0.28) 0%, rgba(196,181,253,0.22) 50%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 text-center max-w-xl"
      >
        <div className="text-6xl mb-4" aria-hidden="true">🌟</div>

        <h2
          className="font-display font-bold text-4xl sm:text-5xl mb-4"
          style={{
            background: 'linear-gradient(135deg, #fef9c3, #c4b5fd, #bae6fd)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {secretUnlocked ? 'Welcome to the Secret Observatory' : 'Secret Room Locked'}
        </h2>

        <div className="glass rounded-3xl p-7 border border-butter/35 mb-6 text-left space-y-3">
          <p className="text-cream text-base leading-relaxed">
            Hey explorer — you discovered all 5 hidden stars across the universe!
          </p>
          <p className="text-cream/80 text-sm leading-relaxed">
            This portfolio was built to feel like a tiny playful world while staying grounded as a real engineering showcase across AI/ML, Full Stack, Blockchain, and Creative Design.
          </p>
          <p className="text-lavender font-medium text-sm">
            Thank you for taking the time to explore every corner. Let&apos;s build something memorable together!
          </p>
        </div>

        <div className="inline-flex items-center gap-3 glass rounded-2xl px-5 py-3 border border-butter/40 bg-butter/10 mb-6">
          <span className="text-2xl">🏅</span>
          <div className="text-left">
            <p className="text-butter font-bold text-sm">Universe Explorer Badge</p>
            <p className="text-cream/65 text-xs">Collected 5 / 5 hidden stars</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`mailto:${personal.email}`}
            className="px-6 py-3 rounded-xl font-semibold text-sm text-navy-deep"
            style={{ background: 'linear-gradient(135deg, #ede9fe, #bae6fd)' }}
          >
            📧 Say Hello
          </a>
          <button
            onClick={() => setCurrentSection('world')}
            className="px-6 py-3 rounded-xl font-semibold text-sm glass border border-lavender/35 text-cream"
          >
            ← Back to World Map
          </button>
        </div>
      </motion.div>
    </section>
  );
}
