'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { roles, worldAreas } from '@/data/portfolio';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';

interface IslandNode {
  id: string;
  title: string;
  tag: string;
  desc: string;
  x: number; // % in panoramic map
  y: number; // % in panoramic map
  accent: string;
  badge: string;
  matchingRoles: string[];
}

const islands: IslandNode[] = [
  {
    id: 'about',
    title: 'Origin Room',
    tag: 'Area 01',
    desc: 'Cozy creative studio — interactive objects telling my story.',
    x: 17,
    y: 26,
    accent: '#fbcfe8',
    badge: '🏡',
    matchingRoles: ['ai-ml', 'fullstack', 'software', 'blockchain'],
  },
  {
    id: 'ai-lab',
    title: 'AI Lab',
    tag: 'Area 02',
    desc: 'AI-Career Assistant, AI Translator, Burnout Detector & EduTrackAI.',
    x: 44,
    y: 19,
    accent: '#c4b5fd',
    badge: '🧠',
    matchingRoles: ['ai-ml', 'fullstack', 'software'],
  },
  {
    id: 'web-city',
    title: 'Web City',
    tag: 'Area 03',
    desc: 'Smart Nearby Recommender, API bridges & full-stack apps.',
    x: 72,
    y: 25,
    accent: '#a7f3d0',
    badge: '🏙️',
    matchingRoles: ['fullstack', 'software'],
  },
  {
    id: 'blockchain',
    title: 'Blockchain Vault',
    tag: 'Area 04',
    desc: 'Crystal vault housing ChainCred & ProofVault smart contracts.',
    x: 84,
    y: 55,
    accent: '#a5b4fc',
    badge: '💎',
    matchingRoles: ['blockchain', 'software', 'fullstack'],
  },
  {
    id: 'creative',
    title: 'Creative Studio',
    tag: 'Area 05',
    desc: 'Galactic 3D design internship, moodboards & color palettes.',
    x: 20,
    y: 58,
    accent: '#f9a8d4',
    badge: '🎨',
    matchingRoles: ['fullstack'],
  },
  {
    id: 'experience',
    title: 'Experience City',
    tag: 'Area 06',
    desc: 'EtherX Innovations & Galactic 3D internship buildings.',
    x: 50,
    y: 48,
    accent: '#bae6fd',
    badge: '🏢',
    matchingRoles: ['blockchain', 'ai-ml', 'fullstack', 'software'],
  },
  {
    id: 'skills',
    title: 'Skill Constellation',
    tag: 'Area 07',
    desc: 'Interactive RPG skill tree across AI, Web3, Full Stack & Tools.',
    x: 36,
    y: 76,
    accent: '#fde68a',
    badge: '✨',
    matchingRoles: ['ai-ml', 'fullstack', 'software', 'blockchain'],
  },
  {
    id: 'education',
    title: 'Campus & Trophies',
    tag: 'Area 08',
    desc: 'CIT Bengaluru (9.2 CGPA), EduAI Hackathon & IBM RAG.',
    x: 64,
    y: 77,
    accent: '#bae6fd',
    badge: '🎓',
    matchingRoles: ['ai-ml', 'fullstack', 'software', 'blockchain'],
  },
  {
    id: 'arcade',
    title: 'Mini-Game Arcade',
    tag: 'Area 09',
    desc: 'Playable Bug Hunter & Memory Match games!',
    x: 13,
    y: 84,
    accent: '#fed7aa',
    badge: '🕹️',
    matchingRoles: ['ai-ml', 'fullstack', 'software', 'blockchain'],
  },
  {
    id: 'contact',
    title: 'Contact Portal',
    tag: 'Area 10',
    desc: 'Resumes, GitHub, LinkedIn & message station.',
    x: 88,
    y: 84,
    accent: '#fbcfe8',
    badge: '📮',
    matchingRoles: ['ai-ml', 'fullstack', 'software', 'blockchain'],
  },
];

export default function UniverseHub() {
  const { setCurrentSection, selectedRole, playChime, reducedMotion, collectedStars } = useUniverse();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [focusedIdx, setFocusedIdx] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeRole = roles.find(r => r.id === selectedRole);

  // Mouse camera parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setTilt({ x: nx, y: ny });
  };

  // Keyboard arrow navigation across islands
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        setFocusedIdx(prev => (prev + 1) % islands.length);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setFocusedIdx(prev => (prev - 1 + islands.length) % islands.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const enterIsland = (id: string) => {
    playChime(659.25);
    setCurrentSection(id);
  };

  return (
    <section className="min-h-screen px-4 py-10 max-w-7xl mx-auto" aria-label="Interactive Universe World Map">
      {/* Header */}
      <div className="text-center mb-6">
        <p className="text-lavender font-mono text-xs uppercase tracking-widest mb-2 flex items-center justify-center gap-1.5">
          <Compass size={13} /> Interactive World Archipelago
        </p>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-cream mb-2">
          Explore Anushka&apos;s Universe
        </h2>
        <p className="text-cream/70 text-sm sm:text-base max-w-2xl mx-auto">
          Click any floating island to travel there. Watch for 5 hidden stars ({collectedStars.length}/5 found), or use the Role Filter to spotlight relevant work.
        </p>
      </div>

      {/* Desktop Interactive 2.5D Archipelago Canvas */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="hidden md:block relative w-full h-[580px] rounded-3xl overflow-hidden glass border border-lavender/25 shadow-2xl"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 45%, rgba(196,181,253,0.16), rgba(30,27,75,0.68) 70%, rgba(18,15,45,0.92))',
        }}
      >
        {/* Parallax Layer */}
        <motion.div
          animate={{ x: -tilt.x, y: -tilt.y }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          className="absolute inset-0"
        >
          {/* Constellation connecting paths */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none opacity-30" aria-hidden="true">
            <path
              d="M17 26 L44 19 L72 25 L84 55 L64 77 L36 76 L20 58 Z M44 19 L50 48 L64 77 M20 58 L13 84 M84 55 L88 84"
              fill="none"
              stroke="#c4b5fd"
              strokeWidth="0.35"
              strokeDasharray="1.2 1.2"
            />
          </svg>

          {/* Islands */}
          {islands.map((island, idx) => {
            const highlighted = !activeRole || island.matchingRoles.includes(activeRole.id);
            const isSelectedFocus = focusedIdx === idx;
            return (
              <motion.button
                key={island.id}
                onClick={() => enterIsland(island.id)}
                onMouseEnter={() => setFocusedIdx(idx)}
                style={{
                  left: `${island.x}%`,
                  top: `${island.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [0, idx % 2 === 0 ? -7 : 7, 0] }
                }
                transition={{ duration: 4.5 + (idx % 3), repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.09, zIndex: 25 }}
                className={`absolute group flex flex-col items-center text-center transition-opacity ${
                  highlighted ? 'opacity-100' : 'opacity-45 hover:opacity-90'
                }`}
                aria-label={`Enter ${island.title}: ${island.desc}`}
              >
                {/* Floating Island Disc */}
                <div
                  className={`relative w-24 h-16 rounded-[999px] flex items-center justify-center transition-all border ${
                    isSelectedFocus ? 'ring-2 ring-cream/60' : ''
                  }`}
                  style={{
                    background: `radial-gradient(circle at 35% 30%, ${island.accent}45, rgba(30,27,75,0.85))`,
                    borderColor: `${island.accent}90`,
                    boxShadow: `0 12px 28px rgba(0,0,0,0.4), 0 0 22px ${island.accent}35`,
                  }}
                >
                  <span className="text-2xl drop-shadow">{island.badge}</span>
                  {activeRole && highlighted && (
                    <span
                      className="absolute -top-2 -right-2 text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-butter text-navy-deep font-bold"
                      title={`Recommended for ${activeRole.label}`}
                    >
                      ★
                    </span>
                  )}
                </div>

                {/* Label pill */}
                <div className="mt-1.5 px-2.5 py-1 rounded-xl bg-navy-deep/85 border border-white/15 backdrop-blur-sm">
                  <p className="font-display font-semibold text-xs text-cream whitespace-nowrap">
                    {island.title}
                  </p>
                </div>

                {/* Hover description */}
                <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute top-full mt-1 w-48 p-2 rounded-xl bg-navy-deep/95 border border-lavender/35 text-[11px] text-cream/85 shadow-xl z-30">
                  {island.desc}
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Bottom hint strip */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-cream/55 font-mono pointer-events-none">
          <span>Move mouse to tilt camera · Click any island to visit</span>
          <span>Shortcuts: [T] Terminal · [G] Arcade · [R] Recruiter Mode</span>
        </div>
      </div>

      {/* Mobile & Tablet Touch-Friendly Island Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:hidden">
        {islands.map(island => {
          const highlighted = !activeRole || island.matchingRoles.includes(activeRole.id);
          return (
            <button
              key={island.id}
              onClick={() => enterIsland(island.id)}
              className={`text-left glass-pastel rounded-2xl p-4 border transition-all flex items-start gap-3 ${
                highlighted ? 'border-lavender/40' : 'border-white/10 opacity-65'
              }`}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 border"
                style={{ background: `${island.accent}25`, borderColor: `${island.accent}60` }}
              >
                {island.badge}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display font-semibold text-sm text-cream">{island.title}</p>
                  {activeRole && highlighted && (
                    <Sparkles size={12} className="text-butter flex-shrink-0" />
                  )}
                </div>
                <p className="text-xs text-cream/70 mt-0.5 leading-snug">{island.desc}</p>
              </div>
              <ArrowRight size={15} className="text-lavender self-center flex-shrink-0" />
            </button>
          );
        })}
      </div>

      {/* Quick area pills for desktop accessibility */}
      <div className="hidden md:flex flex-wrap justify-center gap-2 mt-6" aria-label="Direct section links">
        {worldAreas.filter(a => a.id !== 'world').map(area => (
          <button
            key={area.id}
            onClick={() => enterIsland(area.id)}
            className="text-xs px-3 py-1.5 rounded-xl glass border border-white/15 hover:border-lavender/50 text-cream/85 hover:text-cream transition-all flex items-center gap-1.5"
          >
            <span>{area.icon}</span>
            <span>{area.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
