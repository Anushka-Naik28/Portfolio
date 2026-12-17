'use client';

import { motion } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { projects, roles } from '@/data/portfolio';
import { MapPin, Sparkles } from 'lucide-react';

function DataFlowAnim() {
  return (
    <svg viewBox="0 0 320 64" className="w-full max-w-md mx-auto mb-8" aria-hidden="true">
      {['Next.js UI', 'REST API', 'MongoDB', 'Gemini AI'].map((label, i) => (
        <g key={label}>
          <rect x={i * 78 + 6} y="16" width="66" height="32" rx="9" fill="rgba(167,243,208,0.12)" stroke="#a7f3d0" strokeWidth="1.3" />
          <text x={i * 78 + 39} y="35" textAnchor="middle" fill="#fef9f0" fontSize="8.5" fontFamily="monospace">
            {label}
          </text>
          {i < 3 && (
            <line x1={i * 78 + 72} y1="32" x2={i * 78 + 84} y2="32" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="3 2" />
          )}
        </g>
      ))}
    </svg>
  );
}

export default function WebCitySection() {
  const { setProjectModal, selectedRole, isProjectPrioritized, playChime } = useUniverse();
  const activeRole = roles.find(r => r.id === selectedRole);

  const webProjects = projects
    .filter(p => p.area.includes('fullstack'))
    .sort((a, b) => Number(isProjectPrioritized(b.id)) - Number(isProjectPrioritized(a.id)));

  return (
    <section className="min-h-screen relative px-4 py-12 max-w-7xl mx-auto" aria-label="Area 3: Web City Full Stack">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 25%, rgba(167,243,208,0.35) 0%, transparent 70%)' }}
      />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
        <p className="text-emerald-200 font-mono text-xs uppercase tracking-widest mb-2">Area 03 · Web City</p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-cream mb-3">
          🏙️ Web City — Full Stack
        </h2>
        <p className="text-cream/75 max-w-xl mx-auto text-sm sm:text-base">
          Connected frontend towers, Node.js &amp; FastAPI bridges, MongoDB databases, and real-time geolocation services.
        </p>
      </motion.div>

      <DataFlowAnim />

      {/* Mini Map-inspired highlight for Smart Nearby Recommender */}
      <div className="glass-pastel rounded-3xl p-5 border border-emerald-200/25 mb-8 max-w-3xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-300/20 border border-emerald-200/40 flex items-center justify-center flex-shrink-0">
              <MapPin size={18} className="text-emerald-200" />
            </div>
            <div>
              <p className="font-display font-semibold text-sm text-cream">
                Smart Nearby Recommender — Map Architecture
              </p>
              <p className="text-xs text-cream/70 mt-0.5">
                Browser Geolocation + Leaflet + OpenStreetMap tiles paired with Express/MongoDB and Gemini API preference filtering.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              playChime(659.25);
              setProjectModal('smart-nearby-recommender');
            }}
            className="text-xs px-4 py-2 rounded-xl bg-emerald-300/20 hover:bg-emerald-300/30 text-emerald-100 border border-emerald-200/40 font-medium whitespace-nowrap"
          >
            Inspect Map App →
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 relative z-10">
        {webProjects.map(project => {
          const prioritized = isProjectPrioritized(project.id);
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: prioritized ? 1 : 0.62, y: 0 }}
              whileHover={{ y: -4, scale: 1.01 }}
              onClick={() => {
                playChime(659.25);
                setProjectModal(project.id);
              }}
              className={`cursor-pointer rounded-2xl p-5 transition-all glass ${
                prioritized ? 'border-emerald-200/45 shadow-lg' : 'border-white/10'
              }`}
              style={{ background: `linear-gradient(135deg, ${project.color}16, rgba(20,17,50,0.75))` }}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && setProjectModal(project.id)}
              aria-label={`View ${project.title} project details`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="font-display font-bold text-cream text-xl">{project.title}</h3>
                {activeRole && prioritized && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-butter/20 text-butter border border-butter/40 flex items-center gap-1">
                    <Sparkles size={10} /> {activeRole.label}
                  </span>
                )}
              </div>
              <p className="text-cream/75 text-sm leading-relaxed mb-4">{project.shortDesc}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.slice(0, 5).map(t => (
                  <span key={t} className="text-xs px-2 py-0.5 rounded-lg bg-white/5 text-cream/75 font-mono border border-white/10">
                    {t}
                  </span>
                ))}
                {project.tech.length > 5 && <span className="text-xs text-cream/45 self-center">+{project.tech.length - 5}</span>}
              </div>
              <span className="text-xs font-semibold" style={{ color: project.color }}>
                View Full-Stack Architecture →
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
