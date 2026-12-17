'use client';

import { motion } from 'framer-motion';
import { experiences, roles } from '@/data/portfolio';
import { useState } from 'react';
import { useUniverse } from '@/context/UniverseContext';
import { Sparkles, ChevronDown } from 'lucide-react';

export default function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string>('etherx');
  const { selectedRole, isExperiencePrioritized, playChime } = useUniverse();
  const activeRole = roles.find(r => r.id === selectedRole);

  const sortedExperiences = [...experiences].sort(
    (a, b) => Number(isExperiencePrioritized(b.id)) - Number(isExperiencePrioritized(a.id))
  );

  return (
    <section className="min-h-screen relative px-4 py-12 max-w-6xl mx-auto" aria-label="Area 6: Experience City">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
        <p className="text-sky-soft font-mono text-xs uppercase tracking-widest mb-2">Area 06 · Experience City</p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-cream mb-3">
          🏢 Experience City
        </h2>
        <p className="text-cream/75 max-w-xl mx-auto text-sm sm:text-base">
          Interactive career landmarks representing my internships across Web3 engineering and visual design.
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto space-y-5">
        {sortedExperiences.map(exp => {
          const expanded = expandedId === exp.id;
          const prioritized = isExperiencePrioritized(exp.id);

          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: prioritized ? 1 : 0.65, y: 0 }}
              className="rounded-3xl p-6 glass transition-all cursor-pointer"
              style={{
                background: `linear-gradient(135deg, ${exp.color}16, rgba(20,17,50,0.78))`,
                border: `1px solid ${prioritized ? exp.color + '65' : 'rgba(255,255,255,0.12)'}`,
              }}
              onClick={() => {
                playChime(587.33);
                setExpandedId(expanded ? '' : exp.id);
              }}
              role="button"
              aria-expanded={expanded}
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && setExpandedId(expanded ? '' : exp.id)}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 border"
                  style={{ background: `${exp.color}20`, borderColor: `${exp.color}50` }}
                >
                  {exp.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display font-bold text-cream text-xl">{exp.role}</h3>
                        {activeRole && prioritized && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-butter/20 text-butter border border-butter/40 flex items-center gap-1">
                            <Sparkles size={10} /> Highlighted for {activeRole.label}
                          </span>
                        )}
                      </div>
                      <p className="font-semibold text-sm mt-0.5" style={{ color: exp.color }}>
                        {exp.company}
                      </p>
                      <p className="text-cream/55 text-xs font-mono mt-0.5">{exp.duration}</p>
                    </div>

                    <ChevronDown
                      size={18}
                      className={`text-cream/60 transition-transform ${expanded ? 'rotate-180' : ''}`}
                    />
                  </div>

                  <p className="text-cream/80 text-sm mt-3">{exp.summary}</p>

                  {expanded && (
                    <div className="mt-5 pt-4 border-t border-white/10 space-y-4">
                      <div>
                        <p className="text-cream/55 text-xs uppercase tracking-wider font-semibold mb-2">
                          Work Summary &amp; Responsibilities
                        </p>
                        <ul className="space-y-1.5">
                          {exp.responsibilities.map((r, i) => (
                            <li key={i} className="text-cream/85 text-sm flex items-start gap-2">
                              <span style={{ color: exp.color }}>✦</span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-cream/55 text-xs uppercase tracking-wider font-semibold mb-2">
                          Technologies &amp; Tools
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.tech.map(t => (
                            <span key={t} className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-cream/80 border border-white/10 font-mono">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3 text-xs">
                        <div className="rounded-xl p-3 bg-white/[0.04] border border-dashed border-white/15">
                          <p className="text-cream/55 font-semibold mb-1">What I Learned</p>
                          <p className="text-cream/65 italic">{exp.learningsPlaceholder}</p>
                        </div>
                        <div className="rounded-xl p-3 bg-white/[0.04] border border-dashed border-white/15">
                          <p className="text-cream/55 font-semibold mb-1">My Contributions</p>
                          <p className="text-cream/65 italic">{exp.contributionsPlaceholder}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
