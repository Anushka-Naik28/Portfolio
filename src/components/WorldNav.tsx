'use client';

import { useUniverse } from '@/context/UniverseContext';
import { motion } from 'framer-motion';
import { worldAreas } from '@/data/portfolio';

export default function WorldNav() {
  const { currentSection, setCurrentSection, playChime } = useUniverse();

  const handleNav = (id: string) => {
    playChime(587.33);
    setCurrentSection(id);
  };

  return (
    <>
      {/* Desktop vertical floating minimap dock */}
      <aside
        className="fixed left-3 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-1.5 glass rounded-2xl p-1.5 border border-lavender/20"
        aria-label="Universe islands minimap"
      >
        {worldAreas.map(s => {
          const active = currentSection === s.id;
          return (
            <motion.button
              key={s.id}
              onClick={() => handleNav(s.id)}
              whileHover={{ x: 3, scale: 1.08 }}
              className={`group relative w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                active
                  ? 'bg-lavender/35 border border-lavender/70 shadow-glow-purple'
                  : 'hover:bg-white/10 border border-transparent'
              }`}
              title={s.label}
              aria-label={`Jump to ${s.label}`}
              aria-current={active ? 'page' : undefined}
            >
              <span className="text-sm">{s.icon}</span>
              <span className="absolute left-12 bg-navy-deep/95 text-cream text-xs px-2.5 py-1 rounded-lg border border-lavender/30 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
                {s.label}
              </span>
            </motion.button>
          );
        })}
      </aside>

      {/* Mobile horizontal quick island scroller */}
      <nav
        className="fixed bottom-2 left-2 right-20 z-40 lg:hidden glass rounded-2xl px-2 py-1.5 border border-lavender/20 flex items-center gap-1 overflow-x-auto"
        aria-label="Quick island switcher"
      >
        {worldAreas.map(s => {
          const active = currentSection === s.id;
          return (
            <button
              key={s.id}
              onClick={() => handleNav(s.id)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs whitespace-nowrap transition-all ${
                active
                  ? 'bg-lavender/30 text-cream border border-lavender/50 font-semibold'
                  : 'text-cream/70'
              }`}
              aria-label={s.label}
            >
              <span>{s.icon}</span>
              <span>{s.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
