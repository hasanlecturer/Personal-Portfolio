'use client';

import { useState } from 'react';
import HeroSection from '@/components/HeroSection';
import ResumeModal from '@/components/ResumeModal';

export default function HeroWithResume() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <HeroSection onOpenResume={() => setResumeOpen(true)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
