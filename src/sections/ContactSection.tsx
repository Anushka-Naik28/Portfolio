'use client';

import { motion } from 'framer-motion';
import { personal } from '@/data/portfolio';
import { Mail, ExternalLink, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/Icons';
import ResumeDownloads from '@/components/ResumeDownloads';
import { useState } from 'react';

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [openedMail, setOpenedMail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setOpenedMail(true);
  };

  return (
    <section className="min-h-screen relative px-4 py-12 max-w-7xl mx-auto" aria-label="Area 10: Contact Portal and Resumes">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 45%, rgba(252,231,243,0.35) 0%, transparent 70%)' }}
      />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
        <p className="text-pale-pink font-mono text-xs uppercase tracking-widest mb-2">Area 10 · Space Post Portal</p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-cream mb-3">
          📮 Contact &amp; Resumes
        </h2>
        <p className="text-cream/75 max-w-xl mx-auto text-sm sm:text-base">
          Open to internships, placements, full-time roles, and creative collaborations.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Direct Links + Resumes */}
        <div className="space-y-4">
          <a
            href={`mailto:${personal.email}`}
            className="flex items-center gap-4 glass rounded-2xl p-4 border border-lavender/25 hover:border-pale-pink/60 transition-all group"
            aria-label={`Send email to ${personal.email}`}
          >
            <div className="w-11 h-11 rounded-xl bg-pale-pink/20 flex items-center justify-center">
              <Mail size={19} className="text-pale-pink" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-cream/55 text-xs">Email</p>
              <p className="text-cream font-medium text-sm truncate">{personal.email}</p>
            </div>
            <ExternalLink size={14} className="text-cream/45 group-hover:text-pale-pink" />
          </a>

          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 glass rounded-2xl p-4 border border-lavender/25 hover:border-sky-soft/60 transition-all group"
            aria-label="Visit LinkedIn profile"
          >
            <div className="w-11 h-11 rounded-xl bg-sky-soft/20 flex items-center justify-center">
              <LinkedinIcon size={19} className="text-sky-soft" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-cream/55 text-xs">LinkedIn</p>
              <p className="text-cream font-medium text-sm truncate">linkedin.com/in/anushka-d-naik</p>
            </div>
            <ExternalLink size={14} className="text-cream/45 group-hover:text-sky-soft" />
          </a>

          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 glass rounded-2xl p-4 border border-lavender/25 hover:border-lavender/60 transition-all group"
            aria-label="Visit GitHub profile"
          >
            <div className="w-11 h-11 rounded-xl bg-lavender/20 flex items-center justify-center">
              <GithubIcon size={19} className="text-lavender" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-cream/55 text-xs">GitHub</p>
              <p className="text-cream font-medium text-sm truncate">github.com/Anushka-Naik28</p>
            </div>
            <ExternalLink size={14} className="text-cream/45 group-hover:text-lavender" />
          </a>

          {/* Role-Specific Resumes */}
          <div className="glass rounded-2xl p-5 border border-lavender/25">
            <p className="text-cream/70 text-xs uppercase tracking-wider font-semibold mb-3">
              📄 Role-Specific Resume Downloads
            </p>
            <ResumeDownloads />
          </div>
        </div>

        {/* Mailto Message Station */}
        <div className="glass rounded-3xl p-6 border border-lavender/25">
          <h3 className="font-display font-bold text-cream text-xl mb-1">Compose Message</h3>
          <p className="text-cream/60 text-xs mb-5">
            Fills your default email client directly addressed to {personal.email}.
          </p>

          {openedMail ? (
            <div className="text-center py-8 space-y-3">
              <span className="text-4xl block">✉️</span>
              <p className="text-cream font-semibold">Email draft opened in your mail client.</p>
              <p className="text-cream/65 text-xs">
                If your browser didn&apos;t launch a mail app, email directly at{' '}
                <a href={`mailto:${personal.email}`} className="text-lavender underline">{personal.email}</a>.
              </p>
              <button
                onClick={() => setOpenedMail(false)}
                className="text-xs px-4 py-2 rounded-xl bg-lavender/20 text-cream border border-lavender/40"
              >
                Write Another Draft
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="text-cream/60 text-xs uppercase tracking-wider font-semibold block mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={e => setFormState(p => ({ ...p, name: e.target.value }))}
                  className="w-full bg-navy-deep/70 border border-white/15 rounded-xl px-4 py-2.5 text-cream text-sm focus:outline-none focus:border-lavender placeholder-cream/30"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="text-cream/60 text-xs uppercase tracking-wider font-semibold block mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={e => setFormState(p => ({ ...p, email: e.target.value }))}
                  className="w-full bg-navy-deep/70 border border-white/15 rounded-xl px-4 py-2.5 text-cream text-sm focus:outline-none focus:border-lavender placeholder-cream/30"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="contact-msg" className="text-cream/60 text-xs uppercase tracking-wider font-semibold block mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={e => setFormState(p => ({ ...p, message: e.target.value }))}
                  className="w-full bg-navy-deep/70 border border-white/15 rounded-xl px-4 py-2.5 text-cream text-sm focus:outline-none focus:border-lavender placeholder-cream/30 resize-none"
                  placeholder="Tell me about the role, project, or collaboration..."
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-navy-deep"
                style={{ background: 'linear-gradient(135deg, #ede9fe, #bae6fd)' }}
              >
                <Send size={15} /> Open in Email App
              </motion.button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
