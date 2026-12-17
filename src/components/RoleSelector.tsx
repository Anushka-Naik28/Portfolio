'use client';

import { motion } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { roles } from '@/data/portfolio';

export default function RoleSelector({ compact = false }: { compact?: boolean }) {
  const { selectedRole, setSelectedRole, playChime } = useUniverse();
  const activeRole = roles.find(r => r.id === selectedRole);

  const select = (id: string) => {
    playChime(659.25);
    setSelectedRole(id);
  };

  return (
    <div
      className={compact ? 'space-y-2' : 'glass rounded-2xl p-3.5 border border-lavender/25 shadow-xl'}
      role="group"
      aria-label="Filter portfolio by career role"
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <p className="text-cream/70 text-[11px] uppercase tracking-wider font-semibold">
          Role Filter
        </p>
        {activeRole && (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-lavender/20 text-lavender">
            {activeRole.label}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => select('all')}
          className={`text-xs px-2.5 py-1 rounded-xl font-medium transition-all border ${
            selectedRole === 'all'
              ? 'bg-cream/20 text-cream border-cream/50'
              : 'text-cream/60 border-white/10 hover:border-white/30 hover:text-cream'
          }`}
          aria-pressed={selectedRole === 'all'}
        >
          ✦ All
        </button>

        {roles.map(role => (
          <motion.button
            key={role.id}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => select(role.id)}
            className="text-xs px-2.5 py-1 rounded-xl font-medium transition-all border"
            style={
              selectedRole === role.id
                ? { background: `${role.color}30`, color: '#fef9f0', borderColor: role.color }
                : { color: 'rgba(254,249,240,0.65)', borderColor: 'rgba(255,255,255,0.12)' }
            }
            aria-pressed={selectedRole === role.id}
          >
            {role.icon} {role.label}
          </motion.button>
        ))}
      </div>

      {activeRole && (
        <p className="text-[11px] text-cream/60 mt-2 leading-snug">
          {activeRole.summary}
        </p>
      )}
    </div>
  );
}
