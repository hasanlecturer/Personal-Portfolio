'use client';

import { ArrowUp } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

const FOOTER_NAV = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-border-subtle pb-6">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-lg font-bold text-text-primary">
              {PROFILE.name}
            </span>
            <p className="text-sm text-text-secondary">
              Building reliable digital systems through clean engineering.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            {FOOTER_NAV.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-secondary">
            © 2026 {PROFILE.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="#contact"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              Email
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-surface-secondary border border-border-subtle text-xs font-medium text-text-primary hover:border-electric-blue transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-cyan-accent" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
