import SiteHeader from '@/components/SiteHeader';
import HeroWithResume from '@/components/HeroWithResume';
import AboutAndExperience from '@/components/AboutAndExperience';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ServicesEducationTestimonials from '@/components/ServicesEducationTestimonials';
import ContactSection from '@/components/ContactSection';
import SiteFooter from '@/components/SiteFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-text-primary">
      <SiteHeader />
      <main className="flex-1">
        <HeroWithResume />
        <AboutAndExperience />
        <SkillsSection />
        <ProjectsSection />
        <ServicesEducationTestimonials />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
