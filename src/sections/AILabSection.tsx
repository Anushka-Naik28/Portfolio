'use client';

import { motion } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { projects, Project, roles } from '@/data/portfolio';
import { CollectibleStar } from '@/components/StarHunt';
import { Sparkles } from 'lucide-react';

function NeuralNetworkAnim() {
  const nodes = [
    [1, 2, 3],
    [4, 5, 6, 7],
    [8, 9, 10],
    [11, 12],
  ];

  return (
    <svg viewBox="0 0 220 110" className="w-full max-w-xs opacity-60 mx-auto mb-6" aria-hidden="true">
      {nodes.map((layer, li) =>
        layer.map((nodeId, ni) => {
          const x = 25 + li * 56;
          const y = 55 - ((layer.length - 1) / 2 - ni) * 23;
          return (
            <g key={nodeId}>
              <circle cx={x} cy={y} r="6.5" fill="rgba(196,181,253,0.16)" stroke="#c4b5fd" strokeWidth="1.4" />
              <circle cx={x} cy={y} r="2.6" fill="#bae6fd" />
              {li < nodes.length - 1 &&
                nodes[li + 1].map((_, ni2) => {
                  const x2 = x + 56;
                  const y2 = 55 - ((nodes[li + 1].length - 1) / 2 - ni2) * 23;
                  return <line key={ni2} x1={x} y1={y} x2={x2} y2={y2} stroke="#c4b5fd" strokeWidth="0.6" opacity="0.45" />;
                })}
            </g>
          );
        })
      )}
    </svg>
  );
}

function ProjectCard({ project, prioritized, roleLabel }: { project: Project; prioritized: boolean; roleLabel?: string }) {
  const { setProjectModal, playChime } = useUniverse();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: prioritized ? 1 : 0.62, y: 0 }}
      whileHover={{ y: -4, scale: 1.01 }}
      onClick={() => {
        playChime(659.25);
        setProjectModal(project.id);
      }}
      className={`cursor-pointer rounded-2xl p-5 transition-all relative overflow-hidden glass ${
        prioritized ? 'border-lavender/45 shadow-lg' : 'border-white/10'
      }`}
      style={{
        background: `linear-gradient(135deg, ${project.color}16, rgba(20,17,50,0.75))`,
        borderColor: prioritized ? `${project.color}65` : undefined,
      }}
      role="button"
      aria-label={`View ${project.title} project details`}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && setProjectModal(project.id)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span
          className="text-[11px] px-2.5 py-0.5 rounded-full font-mono"
          style={{ background: `${project.color}22`, color: project.color, border: `1px solid ${project.color}45` }}
        >
          {project.status}
        </span>

        {roleLabel && prioritized && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-butter/20 text-butter border border-butter/40 flex items-center gap-1 font-medium">
            <Sparkles size={10} /> {roleLabel}
          </span>
        )}
      </div>

      <h3 className="font-display font-bold text-cream text-xl mb-2">{project.title}</h3>
      <p className="text-cream/75 text-sm leading-relaxed mb-4">{project.shortDesc}</p>

      {/* Mini workflow preview */}
      <div className="text-[11px] font-mono text-sky-soft/90 bg-navy-deep/60 rounded-xl px-3 py-2 border border-white/10 mb-4 truncate">
        {project.architecture}
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tech.slice(0, 5).map(t => (
          <span key={t} className="text-xs px-2 py-0.5 rounded-lg bg-white/5 text-cream/75 font-mono border border-white/10">
            {t}
          </span>
        ))}
        {project.tech.length > 5 && <span className="text-xs text-cream/45 self-center">+{project.tech.length - 5}</span>}
      </div>

      <span className="text-xs font-semibold tracking-wide" style={{ color: project.color }}>
        Explore Architecture &amp; Details →
      </span>
    </motion.div>
  );
}

export default function AILabSection() {
  const { selectedRole, isProjectPrioritized } = useUniverse();
  const activeRole = roles.find(r => r.id === selectedRole);

  const aiProjects = projects
    .filter(p => p.area.includes('ai'))
    .sort((a, b) => Number(isProjectPrioritized(b.id)) - Number(isProjectPrioritized(a.id)));

  return (
    <section className="min-h-screen relative px-4 py-12 max-w-7xl mx-auto" aria-label="Area 2: AI Lab">
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 20%, rgba(196,181,253,0.45) 0%, transparent 70%)' }}
      />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10 relative">
        <p className="text-lavender font-mono text-xs uppercase tracking-widest mb-2">Area 02 · AI Lab</p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-cream mb-3">
          🧠 The AI Lab
        </h2>
        <p className="text-cream/75 max-w-xl mx-auto text-sm sm:text-base">
          Intelligent applications spanning Generative AI, NLP, wellness support, and offline-aware Edge ML.
        </p>

        {/* Hidden Star #3 */}
        <div className="inline-block relative mt-2">
          <CollectibleStar starId="star-3" position="relative" />
        </div>
      </motion.div>

      <NeuralNetworkAnim />

      <div className="grid sm:grid-cols-2 gap-6 relative z-10">
        {aiProjects.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
            prioritized={isProjectPrioritized(project.id)}
            roleLabel={activeRole?.label}
          />
        ))}
      </div>
    </section>
  );
}
