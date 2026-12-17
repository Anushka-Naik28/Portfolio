'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { X, CheckCircle2, Clock, Sparkles, ShieldCheck } from 'lucide-react';
import { projects } from '@/data/portfolio';

function ProofVaultInteractiveDemo() {
  const [sampleText, setSampleText] = useState('Academic Transcript — Anushka D. Naik — 2026');
  const [hash, setHash] = useState<string>('');
  const [verified, setVerified] = useState<boolean | null>(null);

  const computeSha256 = async (text: string) => {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(text);
      const digest = await crypto.subtle.digest('SHA-256', data);
      const hex = Array.from(new Uint8Array(digest))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
      setHash(hex);
      setVerified(true);
    } catch {
      setHash('Web Crypto API unavailable in this browser context.');
    }
  };

  return (
    <div className="glass-pastel rounded-2xl p-4 border border-lavender/30 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-lavender uppercase tracking-wider">
          Interactive SHA-256 Proof Preview (Client-Side)
        </p>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-cream/70">
          Real Web Crypto SHA-256 · Simulated Chain Step
        </span>
      </div>

      <input
        type="text"
        value={sampleText}
        onChange={e => {
          setSampleText(e.target.value);
          setVerified(null);
        }}
        className="w-full rounded-xl bg-navy-deep/70 border border-white/15 px-3 py-2 text-xs text-cream font-mono focus:outline-none focus:border-lavender"
        placeholder="Enter sample document text to hash..."
        aria-label="Sample document text for SHA-256 hashing"
      />

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => computeSha256(sampleText)}
          className="text-xs px-3.5 py-2 rounded-xl bg-lavender/25 hover:bg-lavender/35 text-cream border border-lavender/50 font-medium transition-all"
        >
          1. Generate SHA-256 Hash
        </button>
        {hash && (
          <span className="text-[11px] text-emerald-300 flex items-center gap-1">
            <ShieldCheck size={13} /> Step 2 (IPFS/Polygon Amoy) shown conceptually below
          </span>
        )}
      </div>

      {hash && (
        <div className="rounded-xl bg-navy-deep/80 p-3 border border-white/10 space-y-2">
          <p className="text-[11px] text-cream/55 font-mono">SHA-256 Digest:</p>
          <p className="text-xs text-sky-soft font-mono break-all">{hash}</p>
          {verified && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] font-mono text-cream/80">
              <span className="px-2 py-0.5 rounded bg-lavender/20">Document</span>→
              <span className="px-2 py-0.5 rounded bg-sky-soft/20">SHA-256 Ready</span>→
              <span className="px-2 py-0.5 rounded bg-white/10 text-cream/60">IPFS/Pinata (Simulated)</span>→
              <span className="px-2 py-0.5 rounded bg-white/10 text-cream/60">Polygon Amoy (Simulated)</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function TranslatorPipelinePreview() {
  const [sourceLang, setSourceLang] = useState('English');
  const [targetLang, setTargetLang] = useState('Japanese');
  const [sample, setSample] = useState('Exploring digital worlds with intelligent software.');

  return (
    <div className="glass-pastel rounded-2xl p-4 border border-sky-soft/30 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-sky-soft uppercase tracking-wider">
          Translation Pipeline Architecture Preview
        </p>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-cream/70">
          Architecture Demo (No Live API Key)
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <select
          value={sourceLang}
          onChange={e => setSourceLang(e.target.value)}
          className="rounded-xl bg-navy-deep/80 border border-white/15 px-3 py-1.5 text-xs text-cream"
          aria-label="Source language"
        >
          <option>English</option>
          <option>Hindi</option>
          <option>Kannada</option>
        </select>
        <select
          value={targetLang}
          onChange={e => setTargetLang(e.target.value)}
          className="rounded-xl bg-navy-deep/80 border border-white/15 px-3 py-1.5 text-xs text-cream"
          aria-label="Target language"
        >
          <option>Japanese</option>
          <option>Spanish</option>
          <option>French</option>
          <option>Hindi</option>
        </select>
      </div>
      <input
        type="text"
        value={sample}
        onChange={e => setSample(e.target.value)}
        className="w-full rounded-xl bg-navy-deep/70 border border-white/15 px-3 py-2 text-xs text-cream"
        aria-label="Source text"
      />
      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-cream/85">
        <span className="px-2 py-1 rounded-lg bg-white/10">{sourceLang} Input</span>→
        <span className="px-2 py-1 rounded-lg bg-lavender/20">NLP Context Framing</span>→
        <span className="px-2 py-1 rounded-lg bg-sky-soft/20">OpenAI API Request</span>→
        <span className="px-2 py-1 rounded-lg bg-emerald-400/20">{targetLang} Output</span>
      </div>
    </div>
  );
}

export default function ProjectModal() {
  const { projectModal, setProjectModal } = useUniverse();
  const project = projects.find(p => p.id === projectModal);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-deep/80 z-[998] backdrop-blur-sm"
            onClick={() => setProjectModal(null)}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999]
              w-[94vw] max-w-3xl max-h-[86vh] overflow-y-auto rounded-3xl"
            style={{
              background: 'linear-gradient(155deg, #1e1b4b 0%, #151238 100%)',
              border: `1px solid ${project.color}65`,
              boxShadow: `0 24px 80px rgba(0,0,0,0.55)`,
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} project details`}
          >
            {/* Header */}
            <div
              className="sticky top-0 z-10 px-6 pt-5 pb-4 flex items-start justify-between border-b border-white/10"
              style={{ background: 'rgba(26, 23, 64, 0.95)', backdropFilter: 'blur(12px)' }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  {project.area.map(a => (
                    <span
                      key={a}
                      className="text-[11px] px-2.5 py-0.5 rounded-full font-medium uppercase tracking-wide"
                      style={{ background: `${project.color}22`, color: project.color, border: `1px solid ${project.color}55` }}
                    >
                      {a}
                    </span>
                  ))}
                  <span className="text-xs text-cream/60 font-mono">{project.status}</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-cream">{project.title}</h2>
              </div>
              <button
                onClick={() => setProjectModal(null)}
                className="text-cream/60 hover:text-cream p-2 rounded-full hover:bg-white/10 transition-all"
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-6 space-y-5">
              <p className="text-cream/90 text-base leading-relaxed">{project.shortDesc}</p>

              {project.disclaimer && (
                <div className="rounded-xl p-3.5 border border-butter/35 bg-butter/10">
                  <p className="text-butter text-xs leading-relaxed">{project.disclaimer}</p>
                </div>
              )}

              {/* Interactive project-specific previews */}
              {project.id === 'proofvault' && <ProofVaultInteractiveDemo />}
              {project.id === 'ai-translator' && <TranslatorPipelinePreview />}

              {/* EduTrackAI Honest Implementation Split */}
              {project.implementedParts && project.inDevelopmentParts && (
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="glass rounded-2xl p-4 border border-emerald-300/25">
                    <h3 className="text-xs font-semibold text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <CheckCircle2 size={13} /> Implemented / Core Architecture
                    </h3>
                    <ul className="space-y-1.5 text-xs text-cream/85">
                      {project.implementedParts.map((item, i) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="glass rounded-2xl p-4 border border-butter/30">
                    <h3 className="text-xs font-semibold text-butter uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Clock size={13} /> Ongoing / In Development
                    </h3>
                    <ul className="space-y-1.5 text-xs text-cream/85">
                      {project.inDevelopmentParts.map((item, i) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Problem / Solution */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="glass rounded-2xl p-4">
                  <h3 className="text-xs font-semibold text-cream/55 uppercase tracking-wider mb-1.5">Problem</h3>
                  <p className="text-cream/85 text-sm leading-relaxed">{project.problem}</p>
                </div>
                <div className="glass rounded-2xl p-4">
                  <h3 className="text-xs font-semibold text-cream/55 uppercase tracking-wider mb-1.5">Solution</h3>
                  <p className="text-cream/85 text-sm leading-relaxed">{project.solution}</p>
                </div>
              </div>

              {/* Architecture Pipeline */}
              <div className="glass rounded-2xl p-4">
                <h3 className="text-xs font-semibold text-cream/55 uppercase tracking-wider mb-3">
                  Architecture Flow
                </h3>
                <div className="flex items-center gap-2 flex-wrap">
                  {project.architecture.split(' → ').map((step, i, arr) => (
                    <div key={i} className="flex items-center gap-2">
                      <span
                        className="text-xs px-3 py-1.5 rounded-lg font-medium font-mono"
                        style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}45` }}
                      >
                        {step}
                      </span>
                      {i < arr.length - 1 && <span className="text-cream/40 text-sm">→</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-xs font-semibold text-cream/55 uppercase tracking-wider mb-2.5">Features</h3>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {project.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-cream/85">
                      <Sparkles size={13} className="mt-1 flex-shrink-0" style={{ color: project.color }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech stack */}
              <div>
                <h3 className="text-xs font-semibold text-cream/55 uppercase tracking-wider mb-2.5">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-lg glass text-cream/85 border border-white/15 font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contribution */}
              <div className="glass rounded-2xl p-4">
                <h3 className="text-xs font-semibold text-cream/55 uppercase tracking-wider mb-1.5">My Contribution</h3>
                <p className="text-cream/85 text-sm leading-relaxed">{project.contribution}</p>
              </div>

              {/* Editable Placeholders for Repo / Live Demo / Screenshots */}
              <div className="rounded-2xl p-4 border border-dashed border-lavender/30 bg-white/[0.03] space-y-2">
                <p className="text-xs font-semibold text-lavender">Links &amp; Media (Editable Placeholders)</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-lavender/20 text-cream border border-lavender/40"
                    >
                      GitHub Repository →
                    </a>
                  ) : (
                    <span className="px-3 py-1.5 rounded-xl bg-white/5 text-cream/55 border border-white/10 font-mono">
                      GitHub URL: [Add repository link in src/data/portfolio.ts]
                    </span>
                  )}
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-sky-soft/20 text-cream border border-sky-soft/40"
                    >
                      Live Demo →
                    </a>
                  ) : (
                    <span className="px-3 py-1.5 rounded-xl bg-white/5 text-cream/55 border border-white/10 font-mono">
                      Live Demo URL: [Add live URL if deployed]
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
