'use client';

import { motion } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { projects, roles } from '@/data/portfolio';
import { CollectibleStar } from '@/components/StarHunt';
import { Sparkles } from 'lucide-react';

function ChainAnimation() {
  return (
    <div className="flex items-center justify-center gap-2 mb-8 overflow-x-auto pb-2" aria-hidden="true">
      {['Genesis Block', 'SHA-256 Hash', 'Smart Contract', 'On-Chain Record', 'Verified'].map((block, i) => (
        <div key={block} className="flex items-center gap-2 flex-shrink-0">
          <div className="px-3 py-1.5 rounded-xl text-xs font-mono font-medium border border-indigo-300/35 bg-indigo-400/15 text-indigo-100">
            {block}
          </div>
          {i < 4 && <span className="text-indigo-200/70 text-xs">⛓</span>}
        </div>
      ))}
    </div>
  );
}

export default function BlockchainSection() {
  const { setProjectModal, selectedRole, isProjectPrioritized, playChime } = useUniverse();
  const activeRole = roles.find(r => r.id === selectedRole);

  const blockchainProjects = projects
    .filter(p => p.area.includes('blockchain'))
    .sort((a, b) => Number(isProjectPrioritized(b.id)) - Number(isProjectPrioritized(a.id)));

  return (
    <section className="min-h-screen relative px-4 py-12 max-w-7xl mx-auto" aria-label="Area 4: Blockchain Vault">
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 25%, rgba(165,180,252,0.4) 0%, transparent 70%)' }}
      />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
        <p className="text-indigo-200 font-mono text-xs uppercase tracking-widest mb-2">Area 04 · Blockchain Vault</p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-cream mb-3">
          💎 Blockchain Vault
        </h2>
        <p className="text-cream/75 max-w-xl mx-auto text-sm sm:text-base">
          Tamper-evident academic credentials, IPFS document proofs, Solidity smart contracts, and Hardhat test suites.
        </p>

        {/* Hidden Star #4 */}
        <div className="inline-block relative mt-2">
          <CollectibleStar starId="star-4" position="relative" />
        </div>
      </motion.div>

      <ChainAnimation />

      <div className="grid sm:grid-cols-2 gap-6 relative z-10">
        {blockchainProjects.map(project => {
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
                prioritized ? 'border-indigo-300/45 shadow-lg' : 'border-white/10'
              }`}
              style={{ background: `linear-gradient(135deg, ${project.color}16, rgba(20,17,50,0.75))` }}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && setProjectModal(project.id)}
              aria-label={`View ${project.title} project details`}
            >
              <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                <h3 className="font-display font-bold text-cream text-xl">{project.title}</h3>
                <div className="flex items-center gap-1.5">
                  {project.testCount && (
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-300/35 font-mono">
                      {project.testCount} Hardhat tests
                    </span>
                  )}
                  {activeRole && prioritized && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-butter/20 text-butter border border-butter/40 flex items-center gap-1">
                      <Sparkles size={10} /> {activeRole.label}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-cream/75 text-sm leading-relaxed mb-4">{project.shortDesc}</p>

              {/* Visual Process */}
              {project.id === 'chaincred' && (
                <div className="flex items-center gap-1 flex-wrap mb-4 text-[11px] font-mono">
                  {['Credential', 'SHA-256', 'Smart Contract', 'Verified'].map((step, i, arr) => (
                    <span key={step} className="flex items-center gap-1">
                      <span className="px-2 py-1 rounded-lg bg-indigo-300/15 text-indigo-100 border border-indigo-300/30">
                        {step}
                      </span>
                      {i < arr.length - 1 && <span className="text-indigo-200">→</span>}
                    </span>
                  ))}
                </div>
              )}

              {project.id === 'proofvault' && (
                <div className="flex items-center gap-1 flex-wrap mb-4 text-[11px] font-mono">
                  {['Document', 'SHA-256', 'IPFS / Pinata', 'Polygon Amoy'].map((step, i, arr) => (
                    <span key={step} className="flex items-center gap-1">
                      <span className="px-2 py-1 rounded-lg bg-lavender/15 text-lavender-light border border-lavender/30">
                        {step}
                      </span>
                      {i < arr.length - 1 && <span className="text-lavender">→</span>}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.slice(0, 5).map(t => (
                  <span key={t} className="text-xs px-2 py-0.5 rounded-lg bg-white/5 text-cream/75 font-mono border border-white/10">
                    {t}
                  </span>
                ))}
                {project.tech.length > 5 && <span className="text-xs text-cream/45 self-center">+{project.tech.length - 5}</span>}
              </div>

              <span className="text-xs font-semibold" style={{ color: project.color }}>
                {project.id === 'proofvault' ? 'Open Interactive Hash Demo & Details →' : 'Inspect Smart Contract Details →'}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
