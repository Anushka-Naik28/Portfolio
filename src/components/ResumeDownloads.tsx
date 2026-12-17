'use client';

import { useEffect, useState } from 'react';
import { resumes } from '@/data/portfolio';
import { Download, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ResumeDownloads({ lightMode = false }: { lightMode?: boolean }) {
  const [availability, setAvailability] = useState<Record<string, boolean>>({});
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all(
      resumes.map(async r => {
        try {
          const res = await fetch(r.file, { method: 'HEAD' });
          return [r.id, res.ok] as const;
        } catch {
          return [r.id, false] as const;
        }
      })
    ).then(entries => {
      if (active) setAvailability(Object.fromEntries(entries));
    });
    return () => {
      active = false;
    };
  }, []);

  const handleClick = (r: typeof resumes[0], e: React.MouseEvent) => {
    const exists = availability[r.id];
    if (!exists) {
      e.preventDefault();
      setNotice(
        `The PDF for "${r.label}" has not been added yet. Place your file at public${r.file} to enable downloading.`
      );
    } else {
      setNotice(null);
    }
  };

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-2.5">
        {resumes.map(r => {
          const ready = availability[r.id] === true;
          return (
            <a
              key={r.id}
              href={ready ? r.file : '#'}
              download={ready ? true : undefined}
              onClick={e => handleClick(r, e)}
              className={`flex items-center gap-2.5 text-xs px-3.5 py-2.5 rounded-xl border transition-all ${
                lightMode
                  ? 'bg-slate-50 border-slate-200 text-slate-800 hover:border-purple-400 hover:bg-purple-50'
                  : 'glass-pastel border-white/15 text-cream hover:border-lavender/50'
              }`}
              aria-label={`Download ${r.label}`}
            >
              <span className="text-base">{r.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{r.label}</p>
                <p className={`text-[10px] font-mono ${lightMode ? 'text-slate-500' : 'text-cream/50'}`}>
                  {ready ? 'PDF ready' : `Add to public${r.file}`}
                </p>
              </div>
              {ready ? (
                <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0" />
              ) : (
                <Download size={14} className={lightMode ? 'text-slate-400 flex-shrink-0' : 'text-cream/50 flex-shrink-0'} />
              )}
            </a>
          );
        })}
      </div>

      {notice && (
        <div
          className={`mt-3 rounded-xl p-3 text-xs flex items-start gap-2 border ${
            lightMode
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-butter/10 border-butter/30 text-butter'
          }`}
          role="alert"
        >
          <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
          <span>{notice}</span>
        </div>
      )}
    </div>
  );
}
