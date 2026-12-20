import {
  Server,
  Layers,
  Webhook,
  Database,
  Bot,
  GraduationCap,
  Award,
} from 'lucide-react';
import {
  SERVICES,
  EDUCATION,
  STATS,
  TESTIMONIALS,
  type ServiceItem,
} from '@/data/portfolio';

function ServiceIcon({
  icon,
  accent,
}: {
  icon: ServiceItem['icon'];
  accent: ServiceItem['accent'];
}) {
  const wrapClass =
    accent === 'blue'
      ? 'bg-electric-blue-soft text-on-electric-blue-soft'
      : 'bg-cyan-soft text-on-cyan-soft';

  const IconComp =
    icon === 'dns'
      ? Server
      : icon === 'layers'
        ? Layers
        : icon === 'api'
          ? Webhook
          : icon === 'database'
            ? Database
            : Bot;

  return (
    <span className={`w-11 h-11 rounded-lg inline-flex items-center justify-center ${wrapClass}`}>
      <IconComp className="w-5 h-5" aria-hidden="true" />
    </span>
  );
}

export default function ServicesEducationTestimonials() {
  return (
    <>
      {/* SECTION 7: SERVICES */}
      <section
        id="services"
        className="no-print bg-surface-secondary border-b border-border-subtle"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="flex flex-col gap-2 mb-10">
            <h2 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              What I Can Help You Build
            </h2>
            <p className="text-[15px] sm:text-base text-text-secondary max-w-2xl">
              Engineering services tailored for startups, product teams, and independent ventures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className={`bg-surface border border-border-subtle rounded-xl p-6 flex flex-col gap-4 hover:border-electric-blue transition-colors h-full ${
                  service.wide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <ServiceIcon icon={service.icon} accent={service.accent} />
                <h3 className="text-lg font-semibold text-text-primary">
                  {service.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-text-secondary">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: EDUCATION & CERTIFICATIONS */}
      <section id="education" className="no-print border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="flex flex-col gap-2 mb-10">
            <h2 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Education &amp; Learning
            </h2>
            <p className="text-[15px] sm:text-base text-text-secondary max-w-2xl">
              Academic foundation, technical certifications, and ongoing engineering coursework.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Degree */}
            <article className="bg-surface-secondary border border-border-subtle rounded-xl p-6 flex flex-col gap-4 h-full">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <GraduationCap
                    className="w-6 h-6 text-electric-blue shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-semibold text-text-primary">
                    {EDUCATION.degree}
                  </h3>
                </div>
                <span className="font-mono text-xs text-cyan-accent shrink-0 tabular-nums pt-1">
                  {EDUCATION.year}
                </span>
              </div>
              <p className="text-[15px] font-medium text-text-primary">
                {EDUCATION.institution}
              </p>
              <p className="text-sm leading-relaxed text-text-secondary">
                Relevant coursework: {EDUCATION.coursework}
              </p>
            </article>

            {/* Certifications */}
            <article className="bg-surface-secondary border border-border-subtle rounded-xl p-6 flex flex-col gap-4 h-full">
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-cyan-accent shrink-0" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-text-primary">
                  Certifications &amp; Training
                </h3>
              </div>
              <ul className="flex flex-col gap-3">
                {EDUCATION.certifications.map((cert, idx) => (
                  <li
                    key={cert.title}
                    className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 ${
                      idx < EDUCATION.certifications.length - 1
                        ? 'border-b border-border-subtle pb-3'
                        : ''
                    }`}
                  >
                    <span className="text-sm sm:text-[15px] text-text-primary">
                      {cert.title}
                    </span>
                    <span className="font-mono text-xs text-text-secondary shrink-0 tabular-nums">
                      {cert.meta}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 9: ACHIEVEMENTS & STATISTICS */}
      <section
        id="stats"
        className="no-print bg-surface-secondary border-b border-border-subtle"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="flex flex-col gap-1.5 mb-10">
            <h2 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              By The Numbers
            </h2>
            <p className="text-sm text-text-secondary">
              Verified delivery across production backends, APIs, and full-stack platforms.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-surface border border-border-subtle rounded-xl p-6 flex flex-col gap-1.5"
              >
                <span
                  className={`font-display text-3xl sm:text-[44px] font-bold leading-none tabular-nums ${
                    stat.accent === 'blue' ? 'text-electric-blue' : 'text-cyan-accent'
                  }`}
                >
                  {stat.value}
                </span>
                <span className="text-sm sm:text-[15px] text-text-secondary pt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: TESTIMONIALS */}
      <section id="testimonials" className="no-print border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="flex flex-col gap-2 mb-10">
            <h2 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              What People Say
            </h2>
            <p className="text-[15px] sm:text-base text-text-secondary max-w-2xl">
              Feedback from engineering leaders and product partners on shipped systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {TESTIMONIALS.map((t) => (
              <article
                key={t.id}
                className="bg-surface-secondary border border-border-subtle rounded-xl p-6 flex flex-col justify-between gap-6 h-full"
              >
                <blockquote className="text-[15px] sm:text-base leading-relaxed text-text-primary text-pretty">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-4 pt-4 border-t border-border-subtle">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center font-headline text-sm font-bold shrink-0 border border-border-strong ${
                      t.accent === 'blue'
                        ? 'bg-electric-blue-soft text-on-electric-blue-soft'
                        : 'bg-cyan-soft text-on-cyan-soft'
                    }`}
                    aria-hidden="true"
                  >
                    {t.initials}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-text-primary">
                      {t.name}
                    </span>
                    <span className="text-sm text-text-secondary">
                      {t.role} · {t.company}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
