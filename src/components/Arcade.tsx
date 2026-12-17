'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { X, RefreshCw, Play } from 'lucide-react';

interface Bug {
  id: number;
  x: number;
  y: number;
  speed: number;
  type: '🐛' | '🦟' | '🕷️' | '🐞';
}

function BugHunter({ onHighScore }: { onHighScore: (s: number) => void }) {
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'over'>('idle');
  const [missed, setMissed] = useState(0);
  const bugIdRef = useRef(0);
  const areaRef = useRef<HTMLDivElement>(null);
  const scoreRef = useRef(0);
  const { playChime } = useUniverse();

  const level = score >= 120 ? 3 : score >= 50 ? 2 : 1;
  const spawnMs = level === 3 ? 450 : level === 2 ? 580 : 750;
  const escapeMs = level === 3 ? 1350 : level === 2 ? 1750 : 2200;

  const bugTypes: Bug['type'][] = ['🐛', '🦟', '🕷️', '🐞'];

  const spawnBug = useCallback(() => {
    if (!areaRef.current) return;
    const { width, height } = areaRef.current.getBoundingClientRect();
    const maxW = Math.max(60, width - 54);
    const maxH = Math.max(60, height - 54);
    const id = bugIdRef.current++;
    const bug: Bug = {
      id,
      x: 10 + Math.random() * (maxW - 10),
      y: 10 + Math.random() * (maxH - 10),
      speed: level === 3 ? 0.9 : level === 2 ? 1.3 : 1.8,
      type: bugTypes[Math.floor(Math.random() * bugTypes.length)],
    };
    setBugs(prev => [...prev.slice(-12), bug]);

    setTimeout(() => {
      setBugs(prev => {
        const stillHere = prev.some(b => b.id === id);
        if (stillHere) setMissed(m => m + 1);
        return prev.filter(b => b.id !== id);
      });
    }, escapeMs);
  }, [escapeMs, level]);

  const startGame = () => {
    setBugs([]);
    setScore(0);
    scoreRef.current = 0;
    setMissed(0);
    setTimeLeft(30);
    setGameState('playing');
    bugIdRef.current = 0;
    playChime(587.33);
  };

  useEffect(() => {
    if (gameState !== 'playing') return;
    const spawner = setInterval(spawnBug, spawnMs);
    return () => clearInterval(spawner);
  }, [gameState, spawnBug, spawnMs]);

  useEffect(() => {
    if (gameState !== 'playing') return;
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          setGameState('over');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState]);

  useEffect(() => {
    if (gameState === 'over') {
      onHighScore(scoreRef.current);
    }
  }, [gameState, onHighScore]);

  const catchBug = (id: number) => {
    setBugs(prev => prev.filter(b => b.id !== id));
    setScore(s => {
      const next = s + 10;
      scoreRef.current = next;
      return next;
    });
    playChime(783.99);
  };

  return (
    <div className="flex flex-col h-full min-h-[340px]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-navy-deep/70 border-b border-white/10 text-xs sm:text-sm font-mono">
        <span className="text-emerald-300">Score: {score}</span>
        <span className="text-lavender">Lvl {level}</span>
        <span className="text-butter">⏱ {timeLeft}s</span>
        <span className="text-pale-pink">Escaped: {missed}</span>
      </div>

      <div
        ref={areaRef}
        className="relative flex-1 overflow-hidden cursor-crosshair bg-navy-deep/90 rounded-b-2xl select-none touch-manipulation"
      >
        {gameState === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <span className="text-5xl">🐛</span>
            <p className="text-cream font-display font-bold text-xl">Bug Hunter</p>
            <p className="text-cream/70 text-xs sm:text-sm max-w-xs">
              Tap or click bugs before they escape! Speed scales up as your score rises.
            </p>
            <button
              onClick={startGame}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-lavender text-navy-deep font-semibold text-sm hover:opacity-95 transition-opacity"
            >
              <Play size={15} /> Start Game
            </button>
          </div>
        )}

        {gameState === 'over' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-navy-deep/85 backdrop-blur-sm z-10 p-6 text-center">
            <span className="text-5xl">{score >= 60 ? '🏆' : '🐛'}</span>
            <p className="text-cream font-display font-bold text-2xl">Time&apos;s Up!</p>
            <p className="text-butter font-mono text-3xl font-bold">{score} pts</p>
            <p className="text-cream/65 text-xs">Bugs escaped: {missed} · Reached Level {level}</p>
            <button
              onClick={startGame}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-lavender text-navy-deep font-semibold text-sm"
            >
              <RefreshCw size={15} /> Restart
            </button>
          </div>
        )}

        {gameState === 'playing' &&
          bugs.map(bug => (
            <motion.button
              key={bug.id}
              type="button"
              className="absolute w-11 h-11 flex items-center justify-center text-2xl sm:text-3xl cursor-pointer select-none rounded-full hover:bg-white/10"
              style={{ left: bug.x, top: bug.y }}
              animate={{
                x: [0, Math.sin(bug.id) * 16, 0],
                y: [0, Math.cos(bug.id) * 12, 0],
              }}
              transition={{ duration: bug.speed, repeat: Infinity }}
              onClick={() => catchBug(bug.id)}
              whileTap={{ scale: 0.7 }}
              aria-label="Catch bug"
            >
              {bug.type}
            </motion.button>
          ))}
      </div>
    </div>
  );
}

const memoryDeck = [
  { key: 'ai', icon: '🧠', label: 'AI' },
  { key: 'python', icon: '🐍', label: 'Py' },
  { key: 'web3', icon: '⛓️', label: 'Web3' },
  { key: 'code', icon: '💻', label: 'Code' },
  { key: 'design', icon: '🎨', label: 'Design' },
  { key: 'web', icon: '🌐', label: 'Web' },
  { key: 'db', icon: '🗄️', label: 'Data' },
  { key: 'cloud', icon: '☁️', label: 'Cloud' },
];

interface Card {
  id: number;
  key: string;
  icon: string;
  label: string;
  flipped: boolean;
  matched: boolean;
}

function MemoryMatch({ onHighScore }: { onHighScore: (s: number) => void }) {
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'won'>('idle');
  const [time, setTime] = useState(0);
  const [canFlip, setCanFlip] = useState(true);
  const { playChime } = useUniverse();

  const initCards = () => {
    const pairs = [...memoryDeck, ...memoryDeck]
      .sort(() => Math.random() - 0.5)
      .map((item, i) => ({
        id: i,
        key: item.key,
        icon: item.icon,
        label: item.label,
        flipped: false,
        matched: false,
      }));
    setCards(pairs);
    setFlipped([]);
    setMoves(0);
    setMatches(0);
    setScore(0);
    setTime(0);
    setGameState('playing');
    setCanFlip(true);
    playChime(587.33);
  };

  useEffect(() => {
    if (gameState !== 'playing') return;
    const timer = setInterval(() => setTime(t => t + 1), 1000);
    return () => clearInterval(timer);
  }, [gameState]);

  useEffect(() => {
    if (gameState === 'playing' && matches === memoryDeck.length) {
      setGameState('won');
      const finalScore = Math.max(100, 600 - moves * 12 - time * 2);
      setScore(finalScore);
      onHighScore(finalScore);
      playChime(880);
    }
  }, [matches, moves, time, gameState, onHighScore, playChime]);

  const handleFlip = (id: number) => {
    if (!canFlip || gameState !== 'playing') return;
    const card = cards.find(c => c.id === id);
    if (!card || card.flipped || card.matched || flipped.includes(id)) return;

    const newFlipped = [...flipped, id];
    setCards(prev => prev.map(c => (c.id === id ? { ...c, flipped: true } : c)));
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      setCanFlip(false);
      const [first, second] = newFlipped.map(fid => cards.find(c => c.id === fid)!);
      if (first.key === second.key) {
        setCards(prev => prev.map(c => (newFlipped.includes(c.id) ? { ...c, matched: true } : c)));
        setMatches(m => m + 1);
        setScore(s => s + 50);
        setFlipped([]);
        setCanFlip(true);
        playChime(783.99);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(c => (newFlipped.includes(c.id) ? { ...c, flipped: false } : c)));
          setFlipped([]);
          setCanFlip(true);
        }, 800);
      }
    }
  };

  return (
    <div className="flex flex-col h-full min-h-[340px]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-navy-deep/70 border-b border-white/10 text-xs sm:text-sm font-mono">
        <span className="text-lavender">Score: {score}</span>
        <span className="text-sky-soft">Moves: {moves}</span>
        <span className="text-emerald-300">Pairs: {matches}/{memoryDeck.length}</span>
        <span className="text-butter">⏱ {time}s</span>
      </div>

      <div className="flex-1 flex items-center justify-center p-4 bg-navy-deep/90 rounded-b-2xl">
        {gameState === 'idle' && (
          <div className="text-center space-y-3">
            <span className="text-5xl block">🃏</span>
            <p className="text-cream font-display font-bold text-xl">Tech Memory Match</p>
            <p className="text-cream/70 text-xs sm:text-sm max-w-xs mx-auto">
              Match pairs across AI, Python, Blockchain, Coding, Design &amp; Web Dev!
            </p>
            <button
              onClick={initCards}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-sky-soft text-navy-deep font-semibold text-sm mx-auto"
            >
              <Play size={15} /> Start Game
            </button>
          </div>
        )}

        {gameState === 'won' && (
          <div className="text-center space-y-3">
            <span className="text-5xl block">🎉</span>
            <p className="text-cream font-display font-bold text-2xl">All Pairs Matched!</p>
            <p className="text-butter font-mono text-2xl font-bold">{score} pts</p>
            <p className="text-cream/70 text-xs">{moves} moves · {time} seconds</p>
            <button
              onClick={initCards}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-sky-soft text-navy-deep font-semibold text-sm mx-auto"
            >
              <RefreshCw size={15} /> Play Again
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="w-full max-w-xs space-y-3">
            <div className="grid grid-cols-4 gap-2">
              {cards.map(card => {
                const open = card.flipped || card.matched;
                return (
                  <motion.button
                    key={card.id}
                    type="button"
                    onClick={() => handleFlip(card.id)}
                    className="aspect-square rounded-xl flex flex-col items-center justify-center transition-all border touch-manipulation"
                    style={
                      open
                        ? {
                            background: card.matched ? 'rgba(167,243,208,0.22)' : 'rgba(196,181,253,0.22)',
                            borderColor: card.matched ? '#a7f3d0' : '#c4b5fd',
                          }
                        : {
                            background: 'rgba(255,255,255,0.06)',
                            borderColor: 'rgba(255,255,255,0.16)',
                          }
                    }
                    whileTap={!open ? { scale: 0.92 } : undefined}
                    aria-label={open ? `${card.label} card` : 'Face-down card'}
                    disabled={card.matched || !canFlip}
                  >
                    {open ? (
                      <>
                        <span className="text-xl sm:text-2xl leading-none">{card.icon}</span>
                        <span className="text-[9px] font-mono text-cream/85 mt-1">{card.label}</span>
                      </>
                    ) : (
                      <span className="text-lavender/60 text-base font-mono">✦</span>
                    )}
                  </motion.button>
                );
              })}
            </div>
            <div className="text-center">
              <button
                onClick={initCards}
                className="text-xs text-cream/65 hover:text-cream font-mono inline-flex items-center gap-1"
              >
                <RefreshCw size={12} /> Restart Deck
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ArcadeConsole({ onClose }: { onClose?: () => void }) {
  const { showNotification, collectStar, collectedStars } = useUniverse();
  const [activeGame, setActiveGame] = useState<'bug' | 'memory'>('bug');
  const [highScores, setHighScores] = useState({ bug: 0, memory: 0 });

  const handleBugScore = useCallback(
    (s: number) => {
      setHighScores(p => ({ ...p, bug: Math.max(p.bug, s) }));
      if (s >= 60 && !collectedStars.includes('star-5')) {
        collectStar('star-5');
        showNotification('Star 5 collected! You scored 60+ in Bug Hunter!');
      }
    },
    [collectStar, collectedStars, showNotification]
  );

  const handleMemoryScore = useCallback((s: number) => {
    setHighScores(p => ({ ...p, memory: Math.max(p.memory, s) }));
  }, []);

  return (
    <div
      className="w-full h-full flex flex-col rounded-3xl overflow-hidden glass border border-lavender/35 shadow-2xl"
      style={{ background: '#161336' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/10">
        <span className="font-display font-bold text-cream flex items-center gap-2 text-sm sm:text-base">
          🕹️ Universe Arcade
        </span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveGame('bug')}
            className={`text-xs px-3 py-1.5 rounded-xl border font-medium transition-all ${
              activeGame === 'bug'
                ? 'bg-lavender/30 text-cream border-lavender/60'
                : 'text-cream/60 border-white/10 hover:text-cream'
            }`}
            aria-pressed={activeGame === 'bug'}
          >
            🐛 Bug Hunter
          </button>
          <button
            onClick={() => setActiveGame('memory')}
            className={`text-xs px-3 py-1.5 rounded-xl border font-medium transition-all ${
              activeGame === 'memory'
                ? 'bg-sky-soft/30 text-cream border-sky-soft/60'
                : 'text-cream/60 border-white/10 hover:text-cream'
            }`}
            aria-pressed={activeGame === 'memory'}
          >
            🃏 Memory Match
          </button>
          {onClose && (
            <button onClick={onClose} className="text-cream/60 hover:text-cream p-1.5 ml-1" aria-label="Close arcade">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="px-4 py-1.5 border-b border-white/5 flex flex-wrap justify-between gap-2 text-[11px] font-mono text-cream/55">
        <span>Bug Hunter Best: <strong className="text-emerald-300">{highScores.bug}</strong></span>
        <span>Memory Best: <strong className="text-sky-soft">{highScores.memory}</strong></span>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        {activeGame === 'bug' ? (
          <BugHunter onHighScore={handleBugScore} />
        ) : (
          <MemoryMatch onHighScore={handleMemoryScore} />
        )}
      </div>

      <div className="px-4 py-2 border-t border-white/5 text-center">
        <p className="text-butter/75 text-[11px]">
          ★ Score 60+ in Bug Hunter to earn the Arcade Champion Star!
        </p>
      </div>
    </div>
  );
}

export default function Arcade() {
  const { arcadeOpen, setArcadeOpen } = useUniverse();

  return (
    <AnimatePresence>
      {arcadeOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-deep/80 z-[998] backdrop-blur-sm"
            onClick={() => setArcadeOpen(false)}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999]
              w-[94vw] max-w-lg h-[78vh] max-h-[600px]"
            role="dialog"
            aria-modal="true"
            aria-label="Universe Arcade"
          >
            <ArcadeConsole onClose={() => setArcadeOpen(false)} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
