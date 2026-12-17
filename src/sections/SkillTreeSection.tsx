'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { skillCategories, projects, experiences, roles, SkillNode } from '@/data/portfolio';
import { useUniverse } from '@/context/UniverseContext';
import { Sparkles } from 'lucide-react';

type SkillCategory = keyof typeof skillCategories;

export default function SkillTreeSection() {
  const { selectedRole, isSkillPrioritized, setProjectModal, playChime } = useUniverse();
  const categories = Object.entries(skillCategories) as [SkillCategory, (typeof skillCategories)[SkillCategory]][];
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('AI / Machine Learning');
  const [activeSkill, setActiveSkill] = useState<SkillNode>(skillCategories['AI / Machine Learning'].skills[0]);

  const activeRole = roles.find(r => r.id === selectedRole);

  const getRelatedProjects = (skillName: string) => {
    const q = skillName.toLowerCase();
    return projects.filter(p =>
      p.tech.some(techItem => {
        const t = techItem.toLowerCase();
        return t.includes(q) || q.includes(t) || (q === 'express.js' && t === 'express');
      })
    );
  };

  const getRelatedExperiences = (skill: SkillNode) => {
    if (skill.experienceIds?.length) {
      return experiences.filter(e => skill.experienceIds?.includes(e.id));
    }
    const q = skill.name.toLowerCase();
    return experiences.filter(e => e.tech.some(t => t.toLowerCase().includes(q) || q.includes(t.toLowerCase())));
  };

  const handleSelectCategory = (cat: SkillCategory) => {
    playChime(523.25);
    setActiveCategory(cat);
    setActiveSkill(skillCategories[cat].skills[0]);
  };

  const handleSelectSkill = (skill: SkillNode) => {
    playChime(659.25);
    setActiveSkill(skill);
  };

  const currentCatData = skillCategories[activeCategory];
  const relatedProjects = getRelatedProjects(activeSkill.name);
  const relatedExperiences = getRelatedExperiences(activeSkill);

  return (
    <section className="min-h-screen relative px-4 py-12 max-w-7xl mx-auto" aria-label="Area 7: RPG Skill Tree">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 55% 45% at 50% 25%, rgba(254,249,195,0.28) 0%, transparent 70%)' }}
      />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
        <p className="text-butter font-mono text-xs uppercase tracking-widest mb-2">Area 07 · Skill Constellation</p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-cream mb-3">
          ✨ Skill Tree
        </h2>
        <p className="text-cream/75 max-w-xl mx-auto text-sm sm:text-base">
          An interactive skill constellation — select any branch and node to inspect where it is used across projects and internships.
        </p>
      </motion.div>

      {/* Constellation Branch Selector */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-8" role="tablist" aria-label="Skill categories">
        {categories.map(([cat, data]) => {
          const isSelected = activeCategory === cat;
          const matchingCount = activeRole
            ? data.skills.filter(s => isSkillPrioritized(s.name)).length
            : 0;

          return (
            <button
              key={cat}
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectCategory(cat)}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-medium transition-all border flex items-center gap-2 ${
                isSelected
                  ? 'bg-lavender/25 text-cream border-lavender shadow-glow-purple'
                  : 'glass text-cream/70 border-white/10 hover:text-cream hover:border-lavender/40'
              }`}
            >
              <span>{data.icon}</span>
              <span>{cat}</span>
              {activeRole && matchingCount > 0 && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-butter/20 text-butter">
                  {matchingCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main RPG Skill Tree + Inspector Grid */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Constellation Nodes */}
        <div className="lg:col-span-7 glass rounded-3xl p-6 border border-lavender/25 relative overflow-hidden">
          {/* Decorative constellation lines */}
          <svg viewBox="0 0 400 80" className="w-full h-14 opacity-40 mb-2" aria-hidden="true">
            <line x1="20" y1="40" x2="380" y2="40" stroke={currentCatData.color} strokeWidth="1.2" strokeDasharray="4 4" />
            {[40, 130, 220, 310, 360].map((cx, i) => (
              <circle key={i} cx={cx} cy="40" r={i === 2 ? 7 : 4.5} fill={currentCatData.color} opacity="0.8" />
            ))}
          </svg>

          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-lg text-cream flex items-center gap-2">
              <span>{currentCatData.icon}</span>
              <span>{activeCategory}</span>
            </h3>
            <span className="text-xs font-mono text-cream/55">
              {currentCatData.skills.length} unlocked nodes
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {currentCatData.skills.map(skill => {
              const selected = activeSkill.name === skill.name;
              const prioritized = isSkillPrioritized(skill.name);

              return (
                <motion.button
                  key={skill.name}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleSelectSkill(skill)}
                  className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-mono transition-all border flex items-center gap-1.5 ${
                    selected
                      ? 'text-navy-deep font-semibold shadow-lg'
                      : prioritized
                      ? 'bg-white/10 text-cream border-white/25 hover:border-lavender/60'
                      : 'bg-white/[0.03] text-cream/50 border-white/10 hover:text-cream/85'
                  }`}
                  style={
                    selected
                      ? { background: currentCatData.color, borderColor: '#fef9f0' }
                      : undefined
                  }
                  aria-pressed={selected}
                >
                  <span>{skill.name}</span>
                  {activeRole && prioritized && !selected && (
                    <Sparkles size={11} className="text-butter" />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right: Skill Detail Inspector */}
        <motion.div
          key={activeSkill.name}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-5 glass-pastel rounded-3xl p-6 border border-lavender/35 space-y-5"
          role="region"
          aria-label={`${activeSkill.name} skill inspector`}
        >
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-lavender mb-1">
              Selected Node · {activeCategory}
            </p>
            <h3 className="font-display font-bold text-2xl text-cream">{activeSkill.name}</h3>
            <p className="text-cream/85 text-sm leading-relaxed mt-2">{activeSkill.summary}</p>
          </div>

          {/* Related Projects */}
          <div>
            <p className="text-xs font-semibold text-cream/60 uppercase tracking-wider mb-2">
              Related Projects
            </p>
            {relatedProjects.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {relatedProjects.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setProjectModal(p.id)}
                    className="text-xs px-3 py-1.5 rounded-xl border transition-all hover:scale-[1.03]"
                    style={{ background: `${p.color}22`, color: '#fef9f0', borderColor: `${p.color}65` }}
                  >
                    {p.title} →
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-cream/60 italic">
                Applied across coursework, problem solving, and foundational software engineering.
              </p>
            )}
          </div>

          {/* Related Technologies */}
          <div>
            <p className="text-xs font-semibold text-cream/60 uppercase tracking-wider mb-2">
              Related Technologies
            </p>
            <div className="flex flex-wrap gap-1.5">
              {activeSkill.relatedTech.map(rt => (
                <span key={rt} className="text-xs px-2.5 py-1 rounded-lg bg-navy-deep/70 text-sky-soft border border-white/15 font-mono">
                  {rt}
                </span>
              ))}
            </div>
          </div>

          {/* Relevant Experience */}
          <div>
            <p className="text-xs font-semibold text-cream/60 uppercase tracking-wider mb-2">
              Relevant Experience
            </p>
            {relatedExperiences.length > 0 ? (
              <div className="space-y-2">
                {relatedExperiences.map(exp => (
                  <div key={exp.id} className="rounded-xl p-3 bg-navy-deep/60 border border-white/10 text-xs">
                    <p className="font-semibold text-cream">{exp.role}</p>
                    <p className="text-lavender">{exp.company} · {exp.duration}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-cream/60 italic">
                Practiced across academic projects and full-stack / AI engineering builds.
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
