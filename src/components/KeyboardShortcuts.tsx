'use client';

import { useEffect } from 'react';
import { useUniverse } from '@/context/UniverseContext';

export default function KeyboardShortcuts() {
  const { setTerminalOpen, setArcadeOpen, setRecruiterMode, recruiterMode } = useUniverse();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Don't fire when typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 't' || e.key === 'T') setTerminalOpen(true);
      if (e.key === 'g' || e.key === 'G') setArcadeOpen(true);
      if (e.key === 'r' || e.key === 'R') setRecruiterMode(!recruiterMode);
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [setTerminalOpen, setArcadeOpen, setRecruiterMode, recruiterMode]);

  return null;
}
