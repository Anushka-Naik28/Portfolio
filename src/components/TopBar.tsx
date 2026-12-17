'use client';

import { useState } from 'react';
import { useUniverse } from '@/context/UniverseContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Gamepad2, Briefcase, Map, Volume2, VolumeX, Sparkles, Menu, X } from 'lucide-react';
import { worldAreas } from '@/data/portfolio';

export default function TopBar() {
  const {
    currentSection,
    setCurrentSection,
    recruiterMode,
    setRecruiterMode,
    setTerminalOpen,
    setArcadeOpen,
    soundEnabled,
    setSoundEnabled,
    reducedMotion,
    setReducedMotion,
    playChime,
  } = useUniverse();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navJump = (id: string) => {
    playChime(523.25);
    if (id === 'arcade') {
      setCurrentSection('arcade');
    } else {
      setCurrentSection(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-lavender/20"
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
          {/* Brand + World Map trigger */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => navJump('landing')}
              className="font-display font-bold text-cream tracking-tight hover:text-lavender transition-colors text-sm sm:text-base flex items-center gap-1.5"
              aria-label="Go to landing screen"
            >
              <span className="text-lavender">✦</span>
              <span>ANUSHKA</span>
            </button>

            <button
              onClick={() => navJump('world')}
              className={`hidden sm:flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border transition-all ${
                currentSection === 'world'
                  ? 'bg-lavender/25 text-cream border-lavender/50'
                  : 'text-cream/70 border-white/10 hover:text-cream hover:border-lavender/40'
              }`}
              aria-label="Open Interactive World Map"
            >
              <Map size={12} />
              <span>World Map</span>
            </button>
          </div>

          {/* Direct quick section links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {[
              ['Home', 'landing'],
              ['About', 'about'],
              ['Projects', 'ai-lab'],
              ['Experience', 'experience'],
              ['Skills', 'skills'],
              ['Achievements', 'education'],
              ['Contact', 'contact'],
            ].map(([label, section]) => (
              <button
                key={section}
                onClick={() => navJump(section)}
                className={`text-xs xl:text-sm px-2.5 py-1.5 rounded-lg transition-all ${
                  currentSection === section
                    ? 'bg-lavender/20 text-cream font-medium'
                    : 'text-cream/70 hover:text-cream hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2 rounded-lg border transition-all text-xs ${
                soundEnabled
                  ? 'bg-lavender/20 text-lavender border-lavender/40'
                  : 'glass text-cream/60 border-white/10 hover:text-cream'
              }`}
              title={soundEnabled ? 'Mute chimes' : 'Enable subtle chimes'}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              aria-pressed={soundEnabled}
            >
              {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>

            <button
              onClick={() => setReducedMotion(!reducedMotion)}
              className={`hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs transition-all ${
                reducedMotion
                  ? 'bg-sky-soft/20 text-sky-soft border-sky-soft/40'
                  : 'glass text-cream/60 border-white/10 hover:text-cream'
              }`}
              title="Toggle Reduced Motion"
              aria-label="Toggle Reduced Motion"
              aria-pressed={reducedMotion}
            >
              <Sparkles size={12} />
              <span className="hidden xl:inline">{reducedMotion ? 'Motion Off' : 'Motion'}</span>
            </button>

            <button
              onClick={() => setTerminalOpen(true)}
              className="hidden sm:flex items-center gap-1.5 text-xs text-cream/80 hover:text-lavender glass rounded-lg px-2.5 py-1.5 border border-white/15 hover:border-lavender/40 transition-all"
              title="Open Terminal (T)"
              aria-label="Open interactive terminal"
            >
              <Terminal size={13} />
              <span className="font-mono hidden md:inline">~/term</span>
            </button>

            <button
              onClick={() => setArcadeOpen(true)}
              className="hidden sm:flex items-center gap-1.5 text-xs text-cream/80 hover:text-sky-soft glass rounded-lg px-2.5 py-1.5 border border-white/15 hover:border-sky-soft/40 transition-all"
              title="Open Arcade (G)"
              aria-label="Open mini-games arcade"
            >
              <Gamepad2 size={13} />
              <span className="hidden md:inline">Arcade</span>
            </button>

            <button
              onClick={() => setRecruiterMode(!recruiterMode)}
              className={`flex items-center gap-1.5 text-xs font-semibold rounded-lg px-3 py-1.5 border transition-all ${
                recruiterMode
                  ? 'bg-cream text-navy-deep border-cream'
                  : 'bg-lavender/25 text-cream border-lavender/50 hover:bg-lavender/35'
              }`}
              aria-label={recruiterMode ? 'Return to Interactive Universe' : 'Switch to Recruiter Mode'}
              aria-pressed={recruiterMode}
            >
              <Briefcase size={13} />
              <span>Recruiter Mode</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg glass border border-white/15 text-cream"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-14 left-3 right-3 z-50 glass rounded-2xl p-4 border border-lavender/30 lg:hidden shadow-2xl max-h-[75vh] overflow-y-auto"
            role="dialog"
            aria-label="Mobile navigation"
          >
            <div className="grid grid-cols-2 gap-2 mb-3">
              {worldAreas.map(area => (
                <button
                  key={area.id}
                  onClick={() => navJump(area.id)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl text-left text-xs border transition-all ${
                    currentSection === area.id
                      ? 'bg-lavender/25 border-lavender/50 text-cream font-semibold'
                      : 'bg-white/5 border-white/10 text-cream/80'
                  }`}
                >
                  <span className="text-base">{area.icon}</span>
                  <span className="truncate">{area.label}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
              <button
                onClick={() => {
                  setTerminalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="flex-1 flex items-center justify-center gap-1.5 text-xs py-2 rounded-xl bg-white/5 border border-white/15 text-cream"
              >
                <Terminal size={13} /> Terminal
              </button>
              <button
                onClick={() => {
                  setArcadeOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="flex-1 flex items-center justify-center gap-1.5 text-xs py-2 rounded-xl bg-white/5 border border-white/15 text-cream"
              >
                <Gamepad2 size={13} /> Arcade
              </button>
              <button
                onClick={() => setReducedMotion(!reducedMotion)}
                className="flex items-center justify-center gap-1 text-xs px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-cream/80"
              >
                <Sparkles size={13} /> {reducedMotion ? 'Motion Off' : 'Motion On'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
