import { useState, useCallback } from 'react';
import { Routes, Route } from 'react-router-dom';

import IntroScreen   from './components/intro/IntroScreen';
import Navbar        from './components/layout/Navbar';
import Footer        from './components/layout/footer';

import HomePage      from './pages/HomePage';
import AboutPage     from './pages/AboutPage';
import CoursePage    from './pages/CoursePage';
import MentorshipPage from './pages/MentorshipPage';
import ContactPage   from './pages/ContactPage';
import GalleryPage   from './pages/GalleryPage';
import TeamPage      from './pages/TeamPage';
import ApplyPage     from './pages/ApplyPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import NotFound      from './pages/NotFound';
import WhatsAppButton from './components/shared/WhatsAppButton';


const App = () => {
  
  const alreadySeen = typeof sessionStorage !== 'undefined' &&
    sessionStorage.getItem('scicom_intro_done');

  const [showIntro, setShowIntro] = useState(!alreadySeen);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      {showIntro && <IntroScreen onComplete={handleIntroComplete} />}

      <div style={{ visibility: showIntro ? 'hidden' : 'visible' }}>
        <Navbar />
        <Routes>
          <Route path="/"            element={<HomePage />} />
          <Route path="/about"       element={<AboutPage />} />
          <Route path="/programmes"  element={<CoursePage />} />
          <Route path="/mentorship"  element={<MentorshipPage />} />
          <Route path="/contact"     element={<ContactPage />} />
          <Route path="/gallery"     element={<GalleryPage />} />
          <Route path="/team"        element={<TeamPage />} />
          <Route path="/apply"       element={<ApplyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="*"            element={<NotFound />} />
        </Routes>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default App;