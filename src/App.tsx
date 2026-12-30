import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { JourneySection } from './components/JourneySection';
import { BeyondScreenSection } from './components/BeyondScreenSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { downloadResumePdf } from './utils/generateResumePdf';

export function App() {
  const [toast, setToast] = useState<string | null>(null);

  const handleDownloadResume = useCallback(() => {
    downloadResumePdf();
    setToast('Resume PDF downloaded — Rasika_Yadav_Borle_Resume.pdf');
    window.setTimeout(() => setToast(null), 3200);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-transparent text-[#0F172A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#0F172A] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#F8F5EF]"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <Navbar onDownloadResume={handleDownloadResume} />

        <main id="main-content">
          <HeroSection onDownloadResume={handleDownloadResume} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <JourneySection />
          <BeyondScreenSection />
        </main>

        <ContactSection onDownloadResume={handleDownloadResume} />

        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-md border border-[#DFC08B]/40 bg-[#0E1525] px-5 py-3 text-xs font-medium tracking-[0.02em] text-[#F8F5EF] shadow-xl"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#DFC08B]" aria-hidden="true" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
