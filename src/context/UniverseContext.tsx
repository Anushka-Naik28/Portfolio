'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { roles } from '@/data/portfolio';

interface UniverseContextType {
  currentSection: string;
  setCurrentSection: (s: string) => void;
  recruiterMode: boolean;
  setRecruiterMode: (v: boolean) => void;
  selectedRole: string;
  setSelectedRole: (r: string) => void;
  isProjectPrioritized: (projectId: string) => boolean;
  isSkillPrioritized: (skillName: string) => boolean;
  isExperiencePrioritized: (expId: string) => boolean;
  collectedStars: string[];
  collectStar: (id: string) => void;
  secretUnlocked: boolean;
  terminalOpen: boolean;
  setTerminalOpen: (v: boolean) => void;
  arcadeOpen: boolean;
  setArcadeOpen: (v: boolean) => void;
  projectModal: string | null;
  setProjectModal: (id: string | null) => void;
  notification: string | null;
  showNotification: (msg: string) => void;
  hasEntered: boolean;
  setHasEntered: (v: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  playChime: (freq?: number) => void;
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
}

const UniverseContext = createContext<UniverseContextType | null>(null);

export function UniverseProvider({ children }: { children: React.ReactNode }) {
  const [currentSection, setCurrentSectionState] = useState('landing');
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [selectedRole, setSelectedRole] = useState('all');
  const [collectedStars, setCollectedStars] = useState<string[]>([]);
  const [secretUnlocked, setSecretUnlocked] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [arcadeOpen, setArcadeOpen] = useState(false);
  const [projectModal, setProjectModal] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('anushka-stars');
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        setCollectedStars(parsed);
        if (parsed.length >= 5) setSecretUnlocked(true);
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setReducedMotion(true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      document.body.classList.add('reduce-motion');
    } else {
      document.body.classList.remove('reduce-motion');
    }
  }, [reducedMotion]);

  const playChime = useCallback((freq = 587.33) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    } catch {}
  }, [soundEnabled]);

  const showNotification = useCallback((msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(prev => (prev === msg ? null : prev)), 4200);
  }, []);

  const setCurrentSection = useCallback((s: string) => {
    setCurrentSectionState(s);
    if (s !== 'landing') {
      setHasEntered(true);
    }
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [reducedMotion]);

  const collectStar = useCallback((id: string) => {
    setCollectedStars(prev => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem('anushka-stars', JSON.stringify(next));
      } catch {}
      playChime(783.99);
      if (next.length >= 5) {
        setSecretUnlocked(true);
        setTimeout(() => showNotification('All 5 stars collected! Secret Room unlocked — click the star badge!'), 600);
      } else {
        showNotification(`Star ${next.length} of 5 collected! Keep exploring.`);
      }
      return next;
    });
  }, [playChime, showNotification]);

  const activeRoleObj = roles.find(r => r.id === selectedRole);

  const isProjectPrioritized = useCallback((projectId: string) => {
    if (!activeRoleObj) return true;
    return activeRoleObj.projects.includes(projectId);
  }, [activeRoleObj]);

  const isSkillPrioritized = useCallback((skillName: string) => {
    if (!activeRoleObj) return true;
    return activeRoleObj.skills.some(s => s.toLowerCase() === skillName.toLowerCase());
  }, [activeRoleObj]);

  const isExperiencePrioritized = useCallback((expId: string) => {
    if (!activeRoleObj) return true;
    return activeRoleObj.experiences.includes(expId);
  }, [activeRoleObj]);

  return (
    <UniverseContext.Provider value={{
      currentSection,
      setCurrentSection,
      recruiterMode,
      setRecruiterMode,
      selectedRole,
      setSelectedRole,
      isProjectPrioritized,
      isSkillPrioritized,
      isExperiencePrioritized,
      collectedStars,
      collectStar,
      secretUnlocked,
      terminalOpen,
      setTerminalOpen,
      arcadeOpen,
      setArcadeOpen,
      projectModal,
      setProjectModal,
      notification,
      showNotification,
      hasEntered,
      setHasEntered,
      soundEnabled,
      setSoundEnabled,
      playChime,
      reducedMotion,
      setReducedMotion,
    }}>
      {children}
    </UniverseContext.Provider>
  );
}

export function useUniverse() {
  const ctx = useContext(UniverseContext);
  if (!ctx) throw new Error('useUniverse must be used inside UniverseProvider');
  return ctx;
}
