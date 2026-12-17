'use client';

import { useState } from 'react';
import { UniverseProvider, useUniverse } from '@/context/UniverseContext';
import { AnimatePresence, motion } from 'framer-motion';
import StarField from '@/components/StarField';
import TopBar from '@/components/TopBar';
import WorldNav from '@/components/WorldNav';
import Notification from '@/components/Notification';
import Terminal from '@/components/Terminal';
import Arcade from '@/components/Arcade';
import ProjectModal from '@/components/ProjectModal';
import { StarCounter } from '@/components/StarHunt';
import RoleSelector from '@/components/RoleSelector';
import KeyboardShortcuts from '@/components/KeyboardShortcuts';

import LandingSection from '@/sections/LandingSection';
import UniverseHub from '@/sections/UniverseHub';
import AboutSection from '@/sections/AboutSection';
import AILabSection from '@/sections/AILabSection';
import WebCitySection from '@/sections/WebCitySection';
import BlockchainSection from '@/sections/BlockchainSection';
import CreativeStudioSection from '@/sections/CreativeStudioSection';
import ExperienceSection from '@/sections/ExperienceSection';
import SkillTreeSection from '@/sections/SkillTreeSection';
import EducationAchievementsSection from '@/sections/EducationAchievementsSection';
import ArcadeSection from '@/sections/ArcadeSection';
import ContactSection from '@/sections/ContactSection';
import SecretRoom from '@/sections/SecretRoom';
import RecruiterMode from '@/sections/RecruiterMode';
import { SlidersHorizontal } from 'lucide-react';
import { roles } from '@/data/portfolio';

function Universe() {
  const { currentSection, recruiterMode, hasEntered, selectedRole } = useUniverse();
  const [roleDrawerOpen, setRoleDrawerOpen] = useState(false);

  const activeRole = roles.find(r => r.id === selectedRole);

  if (recruiterMode) {
    return (
      <>
        <KeyboardShortcuts />
        <RecruiterMode />
        <ProjectModal />
        <Notification />
      </>
    );
  }

  const sections: Record<string, React.ReactNode> = {
    landing: <LandingSection />,
    world: <UniverseHub />,
    about: <AboutSection />,
    'ai-lab': <AILabSection />,
    'web-city': <WebCitySection />,
    blockchain: <BlockchainSection />,
    creative: <CreativeStudioSection />,
    experience: <ExperienceSection />,
    skills: <SkillTreeSection />,
    education: <EducationAchievementsSection />,
    achievements: <EducationAchievementsSection />,
    arcade: <ArcadeSection />,
    contact: <ContactSection />,
    secret: <SecretRoom />,
  };

  const activeSection = sections[currentSection] ?? <LandingSection />;

  return (
    <div className="relative min-h-screen pastel-universe-bg overflow-x-hidden">
      <KeyboardShortcuts />
      <StarField count={150} />

      {hasEntered && <TopBar />}
      {hasEntered && currentSection !== 'landing' && <WorldNav />}
      {hasEntered && <StarCounter />}

      <main
        id="main-content"
        className={hasEntered && currentSection !== 'landing' ? 'pt-16 pb-20 lg:pb-12 lg:pl-16' : ''}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28 }}
          >
            {activeSection}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Collapsible Role Filter Floating Pill (clean & unobtrusive on mobile and desktop) */}
      {hasEntered && currentSection !== 'landing' && (
        <div className="fixed bottom-14 right-2 sm:bottom-6 sm:right-24 z-40">
          {roleDrawerOpen ? (
            <div className="w-[88vw] max-w-xs">
              <div className="flex justify-end mb-1.5">
                <button
                  onClick={() => setRoleDrawerOpen(false)}
                  className="text-[11px] px-2.5 py-1 rounded-lg glass text-cream/80 border border-lavender/30"
                >
                  Minimize ✕
                </button>
              </div>
              <RoleSelector />
            </div>
          ) : (
            <button
              onClick={() => setRoleDrawerOpen(true)}
              className="glass rounded-2xl px-3.5 py-2 border border-lavender/35 flex items-center gap-2 text-xs text-cream hover:border-lavender transition-all shadow-lg"
              aria-label="Open career role filter"
            >
              <SlidersHorizontal size={13} className="text-lavender" />
              <span>{activeRole ? `${activeRole.icon} ${activeRole.label}` : 'Filter by Role'}</span>
            </button>
          )}
        </div>
      )}

      {/* Overlays */}
      <Terminal />
      <Arcade />
      <ProjectModal />
      <Notification />
    </div>
  );
}

export default function Home() {
  return (
    <UniverseProvider>
      <Universe />
    </UniverseProvider>
  );
}
