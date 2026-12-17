'use client';

import { motion } from 'framer-motion';
import { useUniverse } from '@/context/UniverseContext';
import { personal, education, experiences, projects, skillCategories, achievements, roles } from '@/data/portfolio';
import { Mail, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/Icons';
import ResumeDownloads from '@/components/ResumeDownloads';

export default function RecruiterMode() {
  const {
    recruiterMode,
    setRecruiterMode,
    selectedRole,
    setSelectedRole,
    isProjectPrioritized,
    isSkillPrioritized,
    isExperiencePrioritized,
    setProjectModal,
  } = useUniverse();

  if (!recruiterMode) return null;

  const activeRole = roles.find(r => r.id === selectedRole);
  const sortedProjects = [...projects].sort(
    (a, b) => Number(isProjectPrioritized(b.id)) - Number(isProjectPrioritized(a.id))
  );
  const sortedExperiences = [...experiences].sort(
    (a, b) => Number(isExperiencePrioritized(b.id)) - Number(isExperiencePrioritized(a.id))
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-body">
      {/* Top sticky recruiter bar */}
      <header className="sticky top-0 bg-white/95 backdrop-blur border-b border-slate-200 z-50 px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span className="font-display font-bold text-slate-900 text-sm sm:text-base">
            <span className="text-purple-600">✦</span> Recruiter Quick View — {personal.name}
          </span>
          <button
            onClick={() => setRecruiterMode(false)}
            className="text-xs text-purple-700 hover:text-purple-900 font-semibold border border-purple-200 rounded-lg px-3.5 py-1.5 bg-purple-50 hover:bg-purple-100 transition-all"
          >
            ← Explore Interactive Universe
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        {/* Identity & Contact Header */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
          aria-label="Candidate overview"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-display font-bold text-3xl text-slate-900">{personal.name}</h1>
              <p className="text-purple-700 font-semibold text-sm sm:text-base mt-1">{personal.subtitle}</p>
              <p className="text-slate-500 text-sm mt-1">
                {personal.degree} · {personal.college} (Graduating {personal.graduation}) · CGPA: <strong className="text-slate-800">{personal.cgpa}</strong>
              </p>
              <p className="text-slate-500 text-xs mt-0.5">{personal.location}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition-colors"
              >
                <Mail size={14} /> Email
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
              >
                <LinkedinIcon size={14} /> LinkedIn
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
              >
                <GithubIcon size={14} /> GitHub
              </a>
            </div>
          </div>

          <p className="text-slate-600 text-sm leading-relaxed mt-4 pt-4 border-t border-slate-100">
            {personal.about}
          </p>
        </motion.section>

        {/* Role Selector */}
        <section className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200" aria-label="Filter by target role">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Tailor View by Target Role
            </p>
            {activeRole && <span className="text-xs text-purple-700 font-medium">{activeRole.summary}</span>}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedRole('all')}
              className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${
                selectedRole === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              All Roles
            </button>
            {roles.map(r => (
              <button
                key={r.id}
                onClick={() => setSelectedRole(r.id)}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${
                  selectedRole === r.id
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-purple-50'
                }`}
              >
                {r.icon} {r.label}
              </button>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200" aria-label="Education">
          <h2 className="font-display font-bold text-lg text-slate-900 mb-3">Education</h2>
          {education.map(edu => (
            <div key={edu.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-bold text-slate-900">{edu.institution} — {edu.location}</p>
                <p className="text-slate-600 text-sm">{edu.degree} in {edu.field} ({edu.year})</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-xl self-start">
                CGPA: {edu.cgpa}
              </span>
            </div>
          ))}
        </section>

        {/* Experience */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200" aria-label="Internships">
          <h2 className="font-display font-bold text-lg text-slate-900 mb-4">Internships</h2>
          <div className="space-y-4">
            {sortedExperiences.map(exp => {
              const prioritized = isExperiencePrioritized(exp.id);
              return (
                <div
                  key={exp.id}
                  className={`border-l-4 pl-4 py-1 ${prioritized ? 'border-purple-500' : 'border-slate-200 opacity-75'}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-bold text-slate-900 text-base flex items-center gap-2">
                        <span>{exp.role}</span>
                        {activeRole && prioritized && (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-medium">
                            Key Match
                          </span>
                        )}
                      </p>
                      <p className="text-purple-700 font-semibold text-sm">{exp.company}</p>
                    </div>
                    <span className="text-slate-500 text-xs font-mono">{exp.duration}</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-sm text-slate-600">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i}>• {r}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Projects */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200" aria-label="Projects">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-display font-bold text-lg text-slate-900">Projects</h2>
            <span className="text-xs text-slate-500">Click any project for architecture &amp; details</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {sortedProjects.map(project => {
              const prioritized = isProjectPrioritized(project.id);
              return (
                <button
                  key={project.id}
                  onClick={() => setProjectModal(project.id)}
                  className={`text-left rounded-xl p-4 border transition-all ${
                    prioritized
                      ? 'border-purple-200 bg-purple-50/40 hover:border-purple-400'
                      : 'border-slate-200 bg-slate-50/60 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-bold text-slate-900 text-sm">{project.title}</h3>
                    {activeRole && prioritized && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-600 text-white flex items-center gap-1">
                        <Sparkles size={9} /> Match
                      </span>
                    )}
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed mb-2">{project.shortDesc}</p>
                  <div className="flex flex-wrap gap-1">
                    {project.tech.slice(0, 5).map(t => (
                      <span key={t} className="text-[11px] px-1.5 py-0.5 rounded bg-white text-slate-600 font-mono border border-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Skills */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200" aria-label="Technical skills">
          <h2 className="font-display font-bold text-lg text-slate-900 mb-4">Technical Skills</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(skillCategories).map(([cat, data]) => (
              <div key={cat}>
                <p className="font-semibold text-slate-800 text-sm mb-2 flex items-center gap-1.5">
                  <span>{data.icon}</span> {cat}
                </p>
                <div className="flex flex-wrap gap-1">
                  {data.skills.map(s => {
                    const prioritized = isSkillPrioritized(s.name);
                    return (
                      <span
                        key={s.name}
                        className={`text-xs px-2 py-0.5 rounded font-mono border ${
                          activeRole && prioritized
                            ? 'bg-purple-100 text-purple-900 border-purple-300 font-semibold'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {s.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200" aria-label="Achievements">
          <h2 className="font-display font-bold text-lg text-slate-900 mb-3">Achievements &amp; Certifications</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {achievements.map(ach => (
              <div key={ach.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                <p className="text-xl mb-1">{ach.icon}</p>
                <p className="font-semibold text-slate-900 text-sm">{ach.title}</p>
                <p className="text-slate-600 text-xs mt-1">{ach.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Resumes */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200" aria-label="Resume downloads">
          <h2 className="font-display font-bold text-lg text-slate-900 mb-3">Role-Specific Resumes</h2>
          <ResumeDownloads lightMode />
        </section>
      </main>
    </div>
  );
}
