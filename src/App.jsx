import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import PageMetadata from './components/PageMetadata';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EmailButton from './components/EmailButton';


function App({ pages, RouterComponent = Router, routerProps = {} }) {
  const { Home, Services, ServiceInquiry, Trading, Academy, About, OurProjects, Contact, PrivacyPolicy, TermsAndConditions, CookiePolicy, Careers } = pages;
  return (
    <ThemeProvider>
      <RouterComponent {...routerProps}>
        <PageMetadata />
        <div className="app-surface relative flex min-h-screen flex-col overflow-x-hidden">
          <div
            className="pointer-events-none fixed inset-0 -z-10"
            aria-hidden
          >
            <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-cyan-500/25 blur-[100px] dark:bg-cyan-500/15" />
            <div className="absolute -right-24 top-1/3 h-[380px] w-[380px] rounded-full bg-violet-600/20 blur-[100px] dark:bg-violet-500/12" />
            <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-blue-600/15 blur-[90px] dark:bg-blue-500/10" />
          </div>
          <a href="#main-content" className="skip-link">Skip to main content</a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="relative flex-grow">
            <Suspense fallback={<p role="status" className="p-8 text-center">Loading page…</p>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceInquiry />} />
              <Route path="/trading" element={<Trading />} />
              <Route path="/academy" element={<Academy />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<OurProjects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/cookie-policy" element={<CookiePolicy />} />
              <Route path="/careers" element={<Careers />} />
            </Routes>
            </Suspense>
          </main>
          <aside aria-label="Quick contact"><EmailButton /></aside>
          <Footer />
        </div>
      </RouterComponent>
    </ThemeProvider>
  );
}

export default App;
