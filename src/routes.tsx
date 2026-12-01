import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Split each public page into its own lazy-loaded chunk. This keeps the initial
// bundle small and prevents the production build's 500 kB chunk warning.
const Home = lazy(() => import('./pages/Home.js').then((m) => ({ default: m.Home })));
const About = lazy(() => import('./pages/About.js').then((m) => ({ default: m.About })));
const Programs = lazy(() => import('./pages/Programs.js').then((m) => ({ default: m.Programs })));
const ProgramDetail = lazy(() => import('./pages/ProgramDetail.js').then((m) => ({ default: m.ProgramDetail })));
const Updates = lazy(() => import('./pages/Updates.js').then((m) => ({ default: m.Updates })));
const UpdateDetail = lazy(() => import('./pages/UpdateDetail.js').then((m) => ({ default: m.UpdateDetail })));
const Membership = lazy(() => import('./pages/Membership.js').then((m) => ({ default: m.Membership })));
const Register = lazy(() => import('./pages/Register.js').then((m) => ({ default: m.Register })));
const Contact = lazy(() => import('./pages/Contact.js').then((m) => ({ default: m.Contact })));
const Privacy = lazy(() => import('./pages/Privacy.js').then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import('./pages/Terms.js').then((m) => ({ default: m.Terms })));
const NotFound = lazy(() => import('./pages/NotFound.js').then((m) => ({ default: m.NotFound })));

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export const AppRoutes: React.FC = () => (
  <>
    <ScrollToTop />
    <Suspense fallback={<div className="min-h-[45vh] grid place-items-center text-sm text-ink/60" role="status" aria-live="polite"></div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/programs/:slug" element={<ProgramDetail />} />
        <Route path="/updates" element={<Updates />} />
        <Route path="/updates/:slug" element={<UpdateDetail />} />
        <Route path="/news/:slug" element={<UpdateDetail />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </>
);
