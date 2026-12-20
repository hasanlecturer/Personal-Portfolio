import { BrainCircuit, Code2, BookOpen, Users } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, EXPERIENCES, PROFILE } from '@/data/portfolio';

function HighlightIcon({
  type,
  accent,
}: {
  type: 'brain' | 'code' | 'book' | 'users';
  accent: 'blue' | 'cyan';
}) {
  const colorClass = accent === 'blue' ? 'text-electric-blue' : 'text-cyan-accent';
  switch (type) {
    case 'brain':
      return <BrainCircuit className={`w-6 h-6 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'code':
      return <Code2 className={`w-6 h-6 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={`w-6 h-6 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'users':
      return <Users className={`w-6 h-6 shrink-0 ${colorClass}`} aria-hidden="true" />;
  }
}

export default function AboutAndExperience() {
  return (
    <>
      {/* SECTION 3: ABOUT ME */}
      <section
        id="about"
        className="no-print bg-surface-secondary border-b border-border-subtle"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="flex flex-col gap-2 mb-10">
            <h2 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              About Me
            </h2>
            <p className="text-base sm:text-lg text-cyan-accent">
              Engineering solutions with purpose and precision.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Story & 4 Highlights */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div className="flex flex-col gap-4 max-w-2xl">
                {PROFILE.aboutParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-base leading-relaxed text-text-secondary text-pretty"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <article
                    key={item.id}
                    className="bg-surface border border-border-subtle rounded-xl p-5 flex items-start gap-4 hover:border-border-strong transition-colors"
                  >
                    <HighlightIcon type={item.icon} accent={item.accent} />
                    <div className="flex flex-col gap-1">
                      <h3 className="text-base font-semibold text-text-primary">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Right: Personal Details Panel */}
            <div className="lg:col-span-5">
              <div className="bg-surface border border-border-subtle rounded-xl p-6 flex flex-col gap-5">
                <div className="border-b border-border-subtle pb-4">
                  <h3 className="font-headline text-xl font-semibold text-text-primary">
                    Personal Details
                  </h3>
                </div>

                <dl className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-border-subtle pb-3.5">
                    <dt className="font-mono text-xs text-text-secondary">Name</dt>
                    <dd className="text-sm font-semibold text-text-primary">
                      {PROFILE.name}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-border-subtle pb-3.5">
                    <dt className="font-mono text-xs text-text-secondary">Location</dt>
                    <dd className="text-sm font-semibold text-text-primary">
                      {PROFILE.location}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-border-subtle pb-3.5">
                    <dt className="font-mono text-xs text-text-secondary">Email</dt>
                    <dd className="text-sm font-semibold text-electric-blue">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="hover:text-cyan-accent transition-colors"
                      >
                        {PROFILE.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-border-subtle pb-3.5">
                    <dt className="font-mono text-xs text-text-secondary">Current Role</dt>
                    <dd className="text-sm font-semibold text-text-primary">
                      {PROFILE.currentRole}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-mono text-xs text-text-secondary">Experience</dt>
                    <dd className="text-sm font-semibold text-text-primary tabular-nums">
                      {PROFILE.experienceYears}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PROFESSIONAL EXPERIENCE */}
      <section id="experience" className="no-print border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="flex flex-col gap-2 mb-10">
            <h2 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              My Professional Journey
            </h2>
            <p className="text-[15px] sm:text-base text-text-secondary max-w-2xl">
              Six years designing backend services, financial APIs, and full-stack web applications.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-9 border-l border-border-subtle flex flex-col gap-7">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="relative bg-surface-secondary border border-border-subtle rounded-xl p-6 flex flex-col gap-5 hover:border-border-strong transition-colors"
              >
                <span
                  className={`absolute -left-[31px] sm:-left-[43px] top-7 w-3.5 h-3.5 rounded-full border-4 border-surface ${
                    exp.isCurrent ? 'bg-electric-blue' : 'bg-surface-elevated ring-1 ring-cyan-accent'
                  }`}
                  aria-hidden="true"
                />

                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-xl font-semibold text-text-primary">
                      {exp.role}
                    </h3>
                    <p
                      className={`text-base font-medium ${
                        exp.isCurrent ? 'text-cyan-accent' : 'text-text-secondary'
                      }`}
                    >
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col md:items-end gap-1">
                    <span className="font-mono text-xs text-text-primary tabular-nums">
                      {exp.period}
                    </span>
                    <span className="text-sm text-text-secondary">{exp.location}</span>
                  </div>
                </div>

                <ul className="flex flex-col gap-2 list-disc list-inside text-sm sm:text-[15px] leading-relaxed text-text-secondary">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="font-mono text-xs text-text-primary leading-relaxed">
                    <span className="text-text-secondary mr-2">Stack:</span>
                    {exp.stack.join(' · ')}
                  </p>
                  <p className="text-sm text-cyan-accent shrink-0">
                    {exp.achievement}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
