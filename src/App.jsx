import { useState, useCallback, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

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

const SEO_BY_PATH = {
  '/': {
    title: 'Sci-Com Academy | SCO & Rock Mechanics Exam Preparation',
    description: 'Prepare for South African Strata Control (SCO) and Rock Mechanics Paper 1 exams with online classes, mentorship and practical mining expertise.',
  },
  '/about': {
    title: 'About Sci-Com Academy | Mining Education in South Africa',
    description: 'Learn how Sci-Com Academy supports South African mining professionals with practical learning in Strata Control and Rock Mechanics.',
  },
  '/programmes': {
    title: 'SCO & Rock Mechanics Courses | Sci-Com Academy',
    description: 'Explore online Strata Control Officer (SCO) and Rock Mechanics Paper 1 exam preparation programmes from Sci-Com Academy.',
  },
  '/mentorship': {
    title: 'Rock Engineering Mentorship | Sci-Com Academy',
    description: 'Get guidance from experienced mining professionals through Sci-Com Academy’s rock engineering mentorship programme.',
  },
  '/contact': {
    title: 'Contact Sci-Com Academy | Course Enquiries',
    description: 'Ask Sci-Com Academy about SCO training, Rock Mechanics Paper 1 preparation, mentorship, course dates and fees.',
  },
  '/gallery': {
    title: 'Training Gallery | Sci-Com Academy',
    description: 'See learning sessions, workshops and mentorship activities at Sci-Com Academy.',
  },
  '/team': {
    title: 'Mining Educators & Tutors | Sci-Com Academy',
    description: 'Meet the mining professionals supporting Sci-Com Academy learners in Strata Control and Rock Mechanics.',
  },
  '/apply': {
    title: 'Apply for SCO or Rock Mechanics Training | Sci-Com Academy',
    description: 'Enquire about enrolling in Sci-Com Academy’s online Strata Control, Rock Mechanics Paper 1 or mentorship programmes.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Sci-Com Academy',
    description: 'Read how Sci-Com Academy handles personal information for course enquiries and learner applications.',
  },
};

const SEO_ORIGIN = 'https://www.sci-com-academy.co.za';

const App = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const metadata = SEO_BY_PATH[pathname];
    document.title = metadata?.title ?? 'Page Not Found | Sci-Com Academy';
    const description = metadata?.description ?? 'The page you requested could not be found on Sci-Com Academy.';
    const setMeta = (selector, attribute, value, content) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, value);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', document.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', `${SEO_ORIGIN}${pathname}`);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${SEO_ORIGIN}${pathname}`;
    let robots = document.head.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = metadata ? 'index, follow' : 'noindex, follow';
  }, [pathname]);
  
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
