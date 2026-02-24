import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from '@/components/LoadingScreen';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import TeaserSection from '@/components/TeaserSection';
import TimelineSection from '@/components/TimelineSection';
import SponsorsSection from '@/components/SponsorsSection';
import FAQSection from '@/components/FAQSection';
import FooterSection from '@/components/FooterSection';
import MouseFireTrail from '@/components/MouseFireTrail';
import MainHeader from '@/components/MainHeader';

const Index = () => {
  const [loading, setLoading] = useState(() => {
    const navigationEntry = window.performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    return navigationEntry?.type === 'reload';
  });

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <AnimatePresence mode="wait">
        {loading && (
          <LoadingScreen key="loader" onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {!loading && (
        <>
          <MainHeader />
          <MouseFireTrail />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <HeroSection />
            <AboutSection />
            <TeaserSection />
            <TimelineSection />
            <SponsorsSection />
            <FAQSection />
            <FooterSection />
          </motion.div>
        </>
      )}
    </div>
  );
};

export default Index;
