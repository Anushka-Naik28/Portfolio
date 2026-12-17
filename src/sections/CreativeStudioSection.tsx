'use client';

import { motion } from 'framer-motion';
import { experiences } from '@/data/portfolio';

const galactic = experiences.find(e => e.id === 'galactic3d')!;

const paletteSwatches = [
  { name: 'Lavender', hex: '#c4b5fd' },
  { name: 'Sky Blue', hex: '#bae6fd' },
  { name: 'Cream', hex: '#fef9f0' },
  { name: 'Pale Pink', hex: '#fce7f3' },
  { name: 'Butter', hex: '#fef9c3' },
];

export default function CreativeStudioSection() {
  return (
    <section className="min-h-screen relative px-4 py-12 max-w-7xl mx-auto" aria-label="Area 5: Creative Studio">
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 25%, rgba(252,231,243,0.38) 0%, transparent 70%)' }}
      />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
        <p className="text-pale-pink font-mono text-xs uppercase tracking-widest mb-2">Area 05 · Creative Studio</p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-cream mb-3">
          🎨 Creative Atelier
        </h2>
        <p className="text-cream/75 max-w-xl mx-auto text-sm sm:text-base">
          Where visual design, editorial typography, Figma systems, and brand storytelling meet engineering.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Galactic 3D Internship Card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl p-6 glass border border-pale-pink/35 space-y-4"
          style={{
            background: 'linear-gradient(145deg, rgba(252,231,243,0.14), rgba(30,27,75,0.78))',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-3xl">{galactic.icon}</span>
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-pale-pink/20 text-pale-pink border border-pale-pink/35">
              {galactic.duration}
            </span>
          </div>

          <div>
            <h3 className="font-display font-bold text-cream text-2xl">{galactic.role}</h3>
            <p className="text-pale-pink font-semibold text-sm mt-0.5">{galactic.company}</p>
          </div>

          <ul className="space-y-2">
            {galactic.responsibilities.map((r, i) => (
              <li key={i} className="text-cream/85 text-sm flex items-start gap-2">
                <span className="text-pale-pink">✦</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-2">
            {galactic.tech.map(t => (
              <span key={t} className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-cream/80 border border-pale-pink/25 font-mono">
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Figma-inspired Artboard & Editable Design Gallery */}
        <div className="space-y-6">
          {/* Palette & Typography Experiment */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-3xl p-5 border border-lavender/25"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-mono text-lavender uppercase tracking-wider">Figma-Inspired Design Board</p>
              <span className="text-[10px] font-mono text-cream/50">Space Grotesk · Inter</span>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-4">
              {paletteSwatches.map(swatch => (
                <div key={swatch.name} className="text-center">
                  <div
                    className="h-10 rounded-xl border border-white/25 mb-1"
                    style={{ background: swatch.hex }}
                  />
                  <p className="text-[10px] text-cream/75 font-medium">{swatch.name}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-navy-deep/65 p-4 border border-white/10">
              <p className="font-display text-lg font-bold text-cream">Design + Code Harmony</p>
              <p className="text-xs text-cream/70 mt-1">
                Combining Figma mockups, campaign visuals, and interactive web engineering.
              </p>
            </div>
          </motion.div>

          {/* Editable Gallery Placeholder (Honest — no fake work samples) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-3xl p-5 border border-dashed border-pale-pink/35"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-cream/85 text-xs uppercase tracking-wider font-semibold">
                Design Work Gallery (Editable Placeholder)
              </p>
              <span className="text-[10px] font-mono text-pale-pink">public/designs/</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-3">
              {['Figma Mockup', 'Campaign Asset', 'Event Poster', 'Social Creative', 'UI Concept', 'Brand Graphic'].map((slot, i) => (
                <div
                  key={slot}
                  className="aspect-square rounded-2xl bg-white/[0.04] border border-dashed border-white/15 flex flex-col items-center justify-center p-2 text-center"
                >
                  <span className="text-[10px] text-cream/40 font-mono">Slot 0{i + 1}</span>
                  <span className="text-[11px] text-cream/65 mt-1">{slot}</span>
                </div>
              ))}
            </div>

            <p className="text-cream/55 text-xs leading-relaxed">
              Placeholder slots ready for your real posters, Figma mockups, and campaign images — intentionally left blank rather than displaying fabricated samples.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
