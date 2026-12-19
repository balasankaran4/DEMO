import { Suspense, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import ReadingProgress from '../components/ReadingProgress';
import SourceDrawerModal from '../components/SourceDrawerModal';

export default function MainLayout() {
  const location = useLocation();
  const { lang } = useLanguage();
  const [sourceModal, setSourceModal] = useState({
    isOpen: false,
    sourceIds: [],
    contextTitle: '',
  });

  const openSources = (sourceIds = [], contextTitle = '') => {
    setSourceModal({
      isOpen: true,
      sourceIds,
      contextTitle,
    });
  };

  const closeSources = () => {
    setSourceModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F0E5] text-[#51473D]">
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[70] border border-[#B9954B] bg-[#F5F0E5] px-4 py-2 text-sm font-semibold text-[#382820] focus:not-sr-only"
      >
        {lang === 'ta' ? 'உள்ளடக்கத்திற்குச் செல்க' : 'Skip to content'}
      </a>
      <ReadingProgress />
      <Navbar />

      <main id="main-content" tabIndex="-1" className="flex-1">
        <Suspense
          fallback={
            <div
              role="status"
              className="flex min-h-[50vh] items-center justify-center bg-[#F5F0E5] px-4 text-center text-base text-[#382820]"
            >
              {lang === 'ta' ? 'பக்கம் ஏற்றப்படுகிறது…' : 'Loading this section…'}
            </div>
          }
        >
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <Outlet context={{ openSources }} />
          </motion.div>
        </Suspense>
      </main>

      <Footer />
      <ScrollToTop />

      <SourceDrawerModal
        isOpen={sourceModal.isOpen}
        onClose={closeSources}
        sourceIds={sourceModal.sourceIds}
        contextTitle={sourceModal.contextTitle}
      />
    </div>
  );
}
