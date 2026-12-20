import { Server, Globe, Database, Wrench, Network } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '@/data/portfolio';

function SkillIcon({
  icon,
  accent,
}: {
  icon: SkillGroup['icon'];
  accent: SkillGroup['accent'];
}) {
  const color = accent === 'blue' ? 'text-electric-blue' : 'text-cyan-accent';
  switch (icon) {
    case 'dns':
      return <Server className={`w-6 h-6 ${color}`} aria-hidden="true" />;
    case 'web':
      return <Globe className={`w-6 h-6 ${color}`} aria-hidden="true" />;
    case 'database':
      return <Database className={`w-6 h-6 ${color}`} aria-hidden="true" />;
    case 'build':
      return <Wrench className={`w-6 h-6 ${color}`} aria-hidden="true" />;
    case 'hub':
      return <Network className={`w-6 h-6 ${color}`} aria-hidden="true" />;
  }
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="no-print bg-surface-secondary border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="flex flex-col gap-2 mb-10">
          <h2 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
            My Technical Arsenal
          </h2>
          <p className="text-[15px] sm:text-base text-text-secondary max-w-2xl">
            Languages, frameworks, databases, and engineering tools organized by domain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SKILL_GROUPS.map((group) => (
            <article
              key={group.id}
              className={`bg-surface border border-border-subtle rounded-xl p-6 flex flex-col gap-5 h-full hover:border-border-strong transition-colors ${
                group.wide ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center gap-3 border-b border-border-subtle pb-4">
                <SkillIcon icon={group.icon} accent={group.accent} />
                <h3 className="text-lg font-semibold text-text-primary">
                  {group.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs sm:text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1.5 border-b border-border-subtle/40"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
