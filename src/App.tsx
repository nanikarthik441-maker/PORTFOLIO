import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ServicesSection } from './components/ServicesSection';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA]" style={{ overflowX: 'clip' }}>
        <HeroSection />
        <HighlightsSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection onOpenResume={() => setResumeOpen(true)} />
        <ServicesSection />
        <ProjectsSection />
        <ContactFooterSection onOpenResume={() => setResumeOpen(true)} />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
