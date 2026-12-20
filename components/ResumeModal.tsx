'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Printer, Download } from 'lucide-react';
import { PROFILE, EXPERIENCES, EDUCATION, SKILL_GROUPS } from '@/data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function buildPlainTextResume(): string {
  const lines: string[] = [
    PROFILE.name.toUpperCase(),
    PROFILE.roleLine,
    `${PROFILE.location} | ${PROFILE.email} | ${PROFILE.githubLabel} | ${PROFILE.linkedinLabel}`,
    '',
    'SUMMARY',
    PROFILE.heroLead,
    '',
    'EXPERIENCE',
  ];

  for (const exp of EXPERIENCES) {
    lines.push(`${exp.role} — ${exp.company} (${exp.period} · ${exp.location})`);
    for (const b of exp.bullets) {
      lines.push(`  - ${b}`);
    }
    lines.push(`  Stack: ${exp.stack.join(', ')}`);
    lines.push('');
  }

  lines.push('TECHNICAL SKILLS');
  for (const g of SKILL_GROUPS) {
    lines.push(`  ${g.title}: ${g.items.join(', ')}`);
  }

  lines.push('');
  lines.push('EDUCATION');
  lines.push(`  ${EDUCATION.degree} — ${EDUCATION.institution} (${EDUCATION.year})`);
  for (const c of EDUCATION.certifications) {
    lines.push(`  Certification: ${c.title} (${c.meta})`);
  }

  return lines.join('\n');
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handleDownloadTxt = () => {
    const content = buildPlainTextResume();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Marcus-Vance-Resume.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-surface/85 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="print-resume-sheet bg-surface-secondary border border-border-strong rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden"
          >
            {/* Header Actions */}
            <div className="no-print px-6 py-4 border-b border-border-subtle flex items-center justify-between gap-4 shrink-0">
              <h2
                id="resume-modal-title"
                className="font-headline text-lg font-bold text-text-primary"
              >
                Resume Preview
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface border border-border-subtle text-xs sm:text-sm font-medium text-text-primary hover:border-border-strong transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-cyan-accent" />
                  <span className="hidden sm:inline">Download .txt</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-electric-blue text-xs sm:text-sm font-semibold text-on-electric-blue hover:bg-cyan-accent hover:text-on-cyan-accent transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface border border-border-subtle text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Formatted Resume Body */}
            <div className="p-6 sm:p-8 overflow-y-auto flex flex-col gap-6 text-sm leading-relaxed">
              <div className="border-b border-border-subtle pb-4">
                <h3 className="font-display text-2xl font-bold text-text-primary">
                  {PROFILE.name}
                </h3>
                <p className="text-cyan-accent font-medium mt-0.5">{PROFILE.roleLine}</p>
                <p className="font-mono text-xs text-text-secondary mt-2">
                  {PROFILE.location} · {PROFILE.email} · {PROFILE.githubLabel}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs text-electric-blue mb-2">Experience</h4>
                <div className="flex flex-col gap-5">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id} className="flex flex-col gap-1.5">
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5">
                        <span className="font-semibold text-text-primary">
                          {exp.role} · {exp.company}
                        </span>
                        <span className="font-mono text-xs text-text-secondary tabular-nums">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="list-disc list-inside text-text-secondary space-y-1 text-[13px]">
                        {exp.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border-subtle pt-4">
                <h4 className="font-mono text-xs text-electric-blue mb-2">Technical Skills</h4>
                <div className="flex flex-col gap-1.5 text-[13px]">
                  {SKILL_GROUPS.map((g) => (
                    <p key={g.id} className="text-text-secondary">
                      <span className="text-text-primary font-medium">{g.title}: </span>
                      {g.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div className="border-t border-border-subtle pt-4">
                <h4 className="font-mono text-xs text-electric-blue mb-2">Education</h4>
                <p className="text-text-primary font-medium">
                  {EDUCATION.degree} — {EDUCATION.institution} ({EDUCATION.year})
                </p>
                <p className="text-text-secondary text-[13px] mt-1">
                  {EDUCATION.certifications.map((c) => `${c.title} (${c.meta})`).join(' · ')}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
