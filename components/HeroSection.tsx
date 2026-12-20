'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Download,
  Code2,
  Briefcase,
  Mail,
  Terminal,
  Database,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export default function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="no-print relative border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Hero Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start gap-6"
          >
            {/* Unboxed Availability Line */}
            <p className="font-mono text-xs text-cyan-accent tracking-wide">
              {PROFILE.availability}
              <span className="mx-2 text-border-strong" aria-hidden="true">
                ·
              </span>
              <span className="text-text-secondary">{PROFILE.location}</span>
            </p>

            <div className="flex flex-col gap-3">
              <p className="font-mono text-sm text-electric-blue">
                Hello, I&apos;m
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-tight text-text-primary text-balance">
                {PROFILE.name}
              </h1>
              <p className="font-headline text-lg sm:text-xl font-semibold text-cyan-accent text-balance">
                {PROFILE.roleLine}
              </p>
            </div>

            <p className="text-base sm:text-[17px] leading-relaxed text-text-secondary max-w-xl text-pretty">
              {PROFILE.heroLead}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-electric-blue text-on-electric-blue text-sm font-semibold hover:bg-cyan-accent hover:text-on-cyan-accent transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-surface-secondary border border-border-subtle text-text-primary text-sm font-semibold hover:bg-surface-elevated hover:border-electric-blue transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue cursor-pointer"
              >
                <Download className="w-4 h-4 text-cyan-accent" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-primary border border-border-subtle rounded-lg px-4 py-2 bg-surface-secondary hover:border-border-strong transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
              >
                <Code2 className="w-4 h-4 text-cyan-accent" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-primary border border-border-subtle rounded-lg px-4 py-2 bg-surface-secondary hover:border-border-strong transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
              >
                <Briefcase className="w-4 h-4 text-electric-blue" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href="#contact"
                aria-label="Email contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-primary border border-border-subtle rounded-lg px-4 py-2 bg-surface-secondary hover:border-border-strong transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
              >
                <Mail className="w-4 h-4 text-cyan-accent" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          {/* Hero Right Column: Portrait & Restrained Floating Stack Tags */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm">
              {/* Subtle geometric offset frame */}
              <div
                className="absolute -inset-3 rounded-2xl border border-border-subtle bg-surface-secondary/40 -z-10"
                aria-hidden="true"
              />

              <div className="relative rounded-xl overflow-hidden border border-border-strong bg-surface-secondary">
                <div className="relative w-full aspect-[3/4] bg-surface">
                  <Image
                    src={PROFILE.heroPortrait}
                    alt={`${PROFILE.name} — Software Engineer portrait`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 384px"
                    className="object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="px-4 py-3.5 bg-surface-secondary border-t border-border-subtle flex items-center justify-between gap-3">
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-semibold text-text-primary truncate">
                      {PROFILE.name}
                    </span>
                    <span className="font-mono text-xs text-text-secondary truncate">
                      {PROFILE.shortRole}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-cyan-accent whitespace-nowrap shrink-0 tabular-nums">
                    {PROFILE.experienceYears}
                  </span>
                </div>
              </div>

              {/* Subtle floating stack labels matching Stitch composition */}
              <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-elevated/95 backdrop-blur border border-border-strong absolute -left-7 top-8 shadow-lg shadow-black/30">
                <Terminal className="w-4 h-4 text-cyan-accent shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs text-text-primary whitespace-nowrap">
                  Python / FastAPI
                </span>
              </div>

              <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-elevated/95 backdrop-blur border border-border-strong absolute -right-5 bottom-24 shadow-lg shadow-black/30">
                <Database className="w-4 h-4 text-electric-blue shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs text-text-primary whitespace-nowrap">
                  PostgreSQL / Redis
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
