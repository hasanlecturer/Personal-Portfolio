'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  CheckCircle2,
  Code2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';

interface ProjectLightboxModalProps {
  activeProjectId: ProjectItem['id'] | null;
  onSelectProject: (id: ProjectItem['id']) => void;
  onClose: () => void;
}

export default function ProjectLightboxModal({
  activeProjectId,
  onSelectProject,
  onClose,
}: ProjectLightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const activeIndex = activeProjectId
    ? PROJECTS.findIndex((p) => p.id === activeProjectId)
    : -1;
  const project = activeIndex >= 0 ? PROJECTS[activeIndex] : null;

  useEffect(() => {
    if (!activeProjectId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && activeIndex >= 0) {
        const next = PROJECTS[(activeIndex + 1) % PROJECTS.length];
        onSelectProject(next.id);
      } else if (e.key === 'ArrowLeft' && activeIndex >= 0) {
        const prev = PROJECTS[(activeIndex - 1 + PROJECTS.length) % PROJECTS.length];
        onSelectProject(prev.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProjectId, activeIndex, onClose, onSelectProject]);

  const handlePrev = () => {
    if (activeIndex < 0) return;
    const prev = PROJECTS[(activeIndex - 1 + PROJECTS.length) % PROJECTS.length];
    onSelectProject(prev.id);
  };

  const handleNext = () => {
    if (activeIndex < 0) return;
    const next = PROJECTS[(activeIndex + 1) % PROJECTS.length];
    onSelectProject(next.id);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lb-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-surface/85 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-secondary border border-border-strong rounded-2xl max-w-5xl w-full overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Lightbox Header & Project Switcher */}
            <div className="p-5 sm:p-6 border-b border-border-subtle flex flex-col gap-4 shrink-0">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1.5 min-w-0">
                  <p className="font-mono text-xs text-cyan-accent flex flex-wrap items-center gap-2">
                    <span>{project.categoryLabel}</span>
                    <span className="text-border-strong" aria-hidden="true">·</span>
                    <span className="text-text-secondary">Case Study</span>
                    <span className="text-border-strong" aria-hidden="true">·</span>
                    <span className="text-text-secondary tabular-nums">{project.year}</span>
                  </p>
                  <h2
                    id="lb-title"
                    className="font-headline text-2xl sm:text-3xl font-bold tracking-tight text-text-primary truncate"
                  >
                    {project.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Close lightbox"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface border border-border-subtle text-text-primary hover:bg-surface-elevated hover:border-border-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Interactive Switcher across all 5 projects */}
              <div
                role="tablist"
                aria-label="Switch project preview"
                className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
              >
                {PROJECTS.map((item) => {
                  const isActive = item.id === project.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectProject(item.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent cursor-pointer ${
                        isActive
                          ? 'bg-electric-blue text-on-electric-blue'
                          : 'bg-surface border border-border-subtle text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Lightbox Body */}
            <div className="overflow-y-auto flex-1">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left: 16:9 Screenshot + Architecture Notes + Metrics */}
                <div className="lg:col-span-7 bg-surface border-b lg:border-b-0 lg:border-r border-border-subtle flex flex-col">
                  <div className="relative aspect-video w-full overflow-hidden bg-surface-secondary">
                    <Image
                      key={project.id}
                      src={project.image}
                      alt={`${project.title} interface preview`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Measured Project Metrics */}
                  <div className="grid grid-cols-3 border-t border-border-subtle divide-x divide-border-subtle bg-surface-secondary/50">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="px-4 py-3.5 flex flex-col gap-0.5">
                        <span className="font-mono text-sm sm:text-base font-normal text-cyan-accent tabular-nums">
                          {metric.value}
                        </span>
                        <span className="text-xs text-text-secondary truncate">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="p-5 sm:p-6 border-t border-border-subtle flex flex-col gap-2">
                    <h3 className="text-sm font-semibold text-text-primary">
                      Architecture &amp; Engineering Notes
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary text-pretty">
                      {project.architecture}
                    </p>
                  </div>
                </div>

                {/* Right: Overview, Capabilities, Stack & Actions */}
                <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-sm font-semibold text-text-primary">
                        Overview
                      </h3>
                      <p className="text-[15px] leading-relaxed text-text-secondary text-pretty">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <h3 className="text-sm font-semibold text-text-primary">
                        Key Capabilities
                      </h3>
                      <ul className="flex flex-col gap-2 text-sm text-text-secondary">
                        {project.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-4 h-4 text-cyan-accent shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-sm font-semibold text-text-primary">
                        Technology Stack
                      </h3>
                      <p className="font-mono text-xs text-text-primary leading-relaxed">
                        {project.stack.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center gap-3">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface border border-border-subtle text-sm font-semibold text-text-primary hover:border-border-strong transition-colors whitespace-nowrap"
                    >
                      <Code2 className="w-4 h-4 text-cyan-accent" aria-hidden="true" />
                      <span>GitHub Repo</span>
                    </a>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-electric-blue text-sm font-semibold text-on-electric-blue hover:bg-cyan-accent hover:text-on-cyan-accent transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
