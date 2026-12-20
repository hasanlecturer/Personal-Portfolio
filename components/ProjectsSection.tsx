'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Code2, ExternalLink } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/portfolio';
import ProjectLightboxModal from '@/components/ProjectLightboxModal';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<ProjectItem['id'] | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="no-print border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Selected Projects
            </h2>
            <p className="text-[15px] sm:text-base text-text-secondary max-w-2xl">
              Some things I&apos;ve designed, developed, and brought to life. Click any project to inspect its architecture.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent cursor-pointer ${
                    isActive
                      ? 'bg-electric-blue text-on-electric-blue'
                      : 'bg-surface-secondary border border-border-subtle text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-surface-secondary border border-border-subtle rounded-xl overflow-hidden flex flex-col hover:border-border-strong transition-colors h-full"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  aria-label={`Inspect ${project.title} details`}
                  className="relative aspect-video w-full overflow-hidden border-b border-border-subtle bg-surface block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electric-blue"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} interface preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </button>

                <div className="p-5 sm:p-6 flex flex-col gap-4 flex-1">
                  {/* Unboxed static metadata */}
                  <p className="font-mono text-xs text-text-secondary flex items-center gap-2">
                    <span className="text-cyan-accent">{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </p>

                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg font-semibold text-text-primary group-hover:text-cyan-accent transition-colors">
                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
                      >
                        {project.title}
                      </button>
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {project.cardSummary}
                    </p>
                  </div>

                  {/* Clean unboxed monospace stack line */}
                  <p className="font-mono text-xs text-text-muted pt-0.5">
                    {project.stack.join(' · ')}
                  </p>

                  <footer className="mt-auto pt-4 border-t border-border-subtle flex items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-[13px] font-medium text-text-secondary hover:text-text-primary inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Repo</span>
                      </a>
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-[13px] font-medium text-text-secondary hover:text-text-primary inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="text-xs sm:text-[13px] font-semibold text-electric-blue hover:text-cyan-accent inline-flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded-sm"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </footer>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectLightboxModal
        activeProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}
