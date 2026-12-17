'use client';

import { useUniverse } from '@/context/UniverseContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { X, ChevronRight, Terminal as TerminalIcon } from 'lucide-react';
import { terminalCommands, personal } from '@/data/portfolio';

interface HistoryEntry {
  type: 'input' | 'output';
  text: string;
}

const quickChips = ['help', 'about', 'projects', 'skills', 'experience', 'ai', 'blockchain', 'fullstack', 'resume', 'contact', 'clear'];

export default function Terminal() {
  const { terminalOpen, setTerminalOpen, setCurrentSection, setArcadeOpen } = useUniverse();
  const [history, setHistory] = useState<HistoryEntry[]>([
    { type: 'output', text: `Anushka's Universe Terminal v1.0` },
    { type: 'output', text: `Type 'help' or tap a quick command below.\n` },
  ]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdIndex, setCmdIndex] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (terminalOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [terminalOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const execute = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    setCmdHistory(prev => [cmd, ...prev]);
    setCmdIndex(-1);

    if (trimmed === 'clear') {
      setHistory([{ type: 'output', text: 'Terminal cleared. Type "help" for commands.\n' }]);
      setInput('');
      return;
    }

    const nextEntries: HistoryEntry[] = [...history, { type: 'input', text: `$ ${cmd}` }];
    const response = terminalCommands[trimmed];

    if (response) {
      if (response.includes('[ACTION: open_github]')) {
        window.open(personal.github, '_blank', 'noopener,noreferrer');
      }
      if (response.includes('[ACTION: open_linkedin]')) {
        window.open(personal.linkedin, '_blank', 'noopener,noreferrer');
      }
      if (response.includes('[ACTION: open_arcade]')) {
        setTerminalOpen(false);
        setArcadeOpen(true);
      }
      if (response.includes('[ACTION: open_world]')) {
        setTerminalOpen(false);
        setCurrentSection('world');
      }
      nextEntries.push({ type: 'output', text: response.replace(/\[ACTION:[^\]]+\]/g, '').trim() });
    } else {
      nextEntries.push({
        type: 'output',
        text: `Command not found: '${trimmed}'. Type 'help' to list supported commands.`,
      });
    }

    setHistory(nextEntries);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      execute(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(cmdIndex + 1, cmdHistory.length - 1);
      setCmdIndex(next);
      setInput(cmdHistory[next] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.max(cmdIndex - 1, -1);
      setCmdIndex(next);
      setInput(next === -1 ? '' : (cmdHistory[next] ?? ''));
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const matches = Object.keys(terminalCommands).filter(k => k.startsWith(input.toLowerCase()));
      if (matches.length === 1) setInput(matches[0]);
    }
  };

  return (
    <AnimatePresence>
      {terminalOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-deep/75 z-[998] backdrop-blur-sm"
            onClick={() => setTerminalOpen(false)}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999] w-[94vw] max-w-2xl h-[75vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-lavender/35"
            role="dialog"
            aria-modal="true"
            aria-label="Interactive developer terminal"
          >
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#1c193f] border-b border-white/10">
              <button
                onClick={() => setTerminalOpen(false)}
                className="w-3 h-3 rounded-full bg-rose-300"
                aria-label="Close terminal"
              />
              <span className="w-3 h-3 rounded-full bg-amber-200" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-emerald-300" aria-hidden="true" />
              <span className="ml-2 text-xs text-cream/75 font-mono flex items-center gap-1.5">
                <TerminalIcon size={12} /> anushka@universe:~
              </span>
              <button
                className="ml-auto text-cream/60 hover:text-cream p-1"
                onClick={() => setTerminalOpen(false)}
                aria-label="Close terminal"
              >
                <X size={15} />
              </button>
            </div>

            {/* Mobile-friendly quick command chips */}
            <div className="px-3 py-2 bg-[#161336] border-b border-white/10 flex gap-1.5 overflow-x-auto">
              {quickChips.map(cmd => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => execute(cmd)}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 hover:bg-lavender/20 text-lavender border border-white/10 whitespace-nowrap"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Output */}
            <div
              className="flex-1 overflow-y-auto p-4 font-mono text-xs sm:text-sm bg-[#100e29] text-emerald-200"
              onClick={() => inputRef.current?.focus()}
              role="log"
              aria-live="polite"
            >
              {history.map((entry, i) => (
                <div
                  key={i}
                  className={`whitespace-pre-wrap mb-1.5 leading-relaxed ${
                    entry.type === 'input' ? 'text-lavender font-semibold' : 'text-emerald-200/95'
                  }`}
                >
                  {entry.text}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={e => {
                e.preventDefault();
                execute(input);
              }}
              className="flex items-center gap-2 px-4 py-3 bg-[#100e29] border-t border-white/10"
            >
              <ChevronRight size={14} className="text-lavender flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-emerald-200 font-mono text-sm outline-none placeholder-cream/30"
                placeholder="Type a command (e.g. help, projects, skills)..."
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-label="Terminal command input"
              />
              <button
                type="submit"
                className="sm:hidden text-xs font-mono px-2.5 py-1 rounded-lg bg-lavender/25 text-cream border border-lavender/40"
              >
                Run
              </button>
              <span className="terminal-cursor hidden sm:inline-block" aria-hidden="true" />
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
