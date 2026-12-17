'use client';

import { motion } from 'framer-motion';
import { education, achievements } from '@/data/portfolio';

export default function EducationAchievementsSection() {
  return (
    <section className="min-h-screen relative px-4 py-12 max-w-7xl mx-auto" aria-label="Area 8: Education and Achievements">
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        {/* Education Campus */}
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-7">
            <p className="text-sky-soft font-mono text-xs uppercase tracking-widest mb-2">Area 08A · Academic Campus</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-cream">🎓 Education</h2>
          </motion.div>

          {education.map(edu => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative rounded-3xl p-6 overflow-hidden glass border border-sky-soft/35"
              style={{
                background: 'linear-gradient(145deg, rgba(186,230,253,0.16) 0%, rgba(30,27,75,0.82) 100%)',
              }}
            >
              {/* Miniature Academic Campus SVG */}
              <svg viewBox="0 0 260 90" className="w-full max-w-[240px] mb-4 opacity-85" aria-hidden="true">
                <ellipse cx="130" cy="78" rx="110" ry="10" fill="rgba(186,230,253,0.22)" />
                <rect x="65" y="34" width="130" height="42" rx="6" fill="#fef9f0" />
                <polygon points="55,36 130,10 205,36" fill="#c4b5fd" />
                <rect x="117" y="48" width="26" height="28" rx="4" fill="#1e1b4b" />
                <rect x="80" y="46" width="18" height="14" rx="3" fill="#bae6fd" />
                <rect x="162" y="46" width="18" height="14" rx="3" fill="#bae6fd" />
              </svg>

              <h3 className="font-display font-bold text-cream text-2xl mb-1">{edu.institution}</h3>
              <p className="text-cream/70 text-sm mb-2">{edu.location}</p>
              <p className="text-sky-soft font-semibold text-base mb-1">
                {edu.degree} — {edu.field}
              </p>
              <p className="text-cream/60 text-xs font-mono mb-4">{edu.year}</p>

              <div className="inline-flex items-center gap-2 glass rounded-xl px-4 py-2 border border-butter/40 bg-butter/10">
                <span className="text-butter text-sm">★</span>
                <span className="font-bold text-cream font-mono text-base">{edu.cgpa}</span>
                <span className="text-cream/70 text-xs">CGPA</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements & Certifications */}
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-7">
            <p className="text-butter font-mono text-xs uppercase tracking-widest mb-2">Area 08B · Achievements &amp; Badges</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-cream">🏆 Achievements</h2>
          </motion.div>

          <div className="space-y-4">
            {achievements.map((ach, i) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl p-5 flex items-start gap-4 glass"
                style={{
                  background: `linear-gradient(135deg, ${ach.color}18, rgba(30,27,75,0.75))`,
                  border: `1px solid ${ach.color}45`,
                }}
              >
                <span className="text-3xl flex-shrink-0">{ach.icon}</span>
                <div>
                  <h3 className="font-display font-semibold text-cream text-base mb-1">{ach.title}</h3>
                  <p className="text-cream/75 text-sm leading-relaxed">{ach.description}</p>
                  <span
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded-full mt-2 inline-block"
                    style={{ background: `${ach.color}22`, color: ach.color }}
                  >
                    {ach.type}
                  </span>
                </div>
              </motion.div>
            ))}

            {/* Space for additional certifications */}
            <div className="rounded-2xl p-5 border border-dashed border-lavender/30 bg-white/[0.03] text-center">
              <p className="text-cream/70 text-sm font-medium">Additional Certifications Slot</p>
              <p className="text-cream/50 text-xs mt-1">
                [Editable placeholder in src/data/portfolio.ts — add new certifications here]
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
