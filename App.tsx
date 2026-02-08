
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import ContractDashboard from './components/ContractDashboard';
import GlobalBackground from './components/GlobalBackground';
import QuoteForm from './components/QuoteForm';
import JoinNetwork from './components/JoinNetwork';
import { ENQUIRY_TYPEFORM_URL } from './constants';

const Footer: React.FC = () => (
  <footer className="py-20 px-6 border-t text-center backdrop-blur-sm" style={{ borderColor: 'var(--color-border)', backgroundColor: 'transparent' }}>
    <div className="flex items-center justify-center space-x-2 mb-8">
      <div className="w-6 h-6 rounded flex items-center justify-center font-bold text-white text-xs" style={{ backgroundColor: 'var(--color-primary)', borderRadius: 'var(--radius-sm)' }}>NCC</div>
      <span className="text-lg font-bold tracking-tight uppercase" style={{ color: 'var(--color-text)' }}>National Contracts Company</span>
    </div>
    <p className="text-sm max-w-sm mx-auto mb-8" style={{ color: 'var(--color-muted)' }}>
      The world's premier trade lead distribution network. Precision matching for professional contractors.
    </p>
    <div className="flex justify-center space-x-6 text-sm">
      <a href="#" className="group relative transition-colors duration-200 cursor-pointer" style={{ color: 'var(--color-muted)' }}>
        Privacy Policy
        <span className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full" style={{ backgroundColor: 'var(--color-accent)' }}></span>
      </a>
      <a href="#" className="group relative transition-colors duration-200 cursor-pointer" style={{ color: 'var(--color-muted)' }}>
        Terms of Service
        <span className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full" style={{ backgroundColor: 'var(--color-accent)' }}></span>
      </a>
      {/* <a href="#" className="group relative transition-colors duration-200 cursor-pointer" style={{ color: 'var(--color-muted)' }}>
        API Docs
        <span className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full" style={{ backgroundColor: 'var(--color-accent)' }}></span>
      </a> */}
      <a href="#" className="group relative transition-colors duration-200 cursor-pointer" style={{ color: 'var(--color-muted)' }}>
        Contact
        <span className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-200 group-hover:w-full" style={{ backgroundColor: 'var(--color-accent)' }}></span>
      </a>
    </div>
    <div className="mt-12 text-xs" style={{ color: 'var(--color-muted)' }}>
      &copy; {new Date().getFullYear()} National Contracts Company. All rights reserved.
    </div>
  </footer>
);

const LandingPage: React.FC<{ handleEnquiryClick: () => void }> = ({ handleEnquiryClick }) => {
  return (
    <main>
      <Hero onCtaClick={handleEnquiryClick} />
      <div id="features-anchor">
        <Features />
      </div>
      <Testimonials />
      {/* Closing CTA */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to scale?</h2>
          <p className="text-lg mb-12" style={{ color: 'var(--color-muted)' }}>
            Join 5,000+ top-tier contractors receiving quality work every day.
            Automate your revenue stream now.
          </p>
          <button
            onClick={handleEnquiryClick}
            className="px-12 py-5 text-white font-bold text-sm uppercase tracking-wider hover:opacity-90 hover:shadow-2xl hover:-translate-y-1 transition-all duration-200 shadow-lg cursor-pointer"
            style={{ backgroundColor: 'var(--color-primary)', borderRadius: 'var(--radius-default)' }}
          >
            CLAIM YOUR ACCESS
          </button>
        </div>
      </section>
    </main>
  );
}

const AppContent: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyCta(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);


  const toggleAuth = () => {
    setIsLoggedIn(!isLoggedIn);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleQuoteForm = () => {
    setShowQuoteForm(!showQuoteForm);
  };

  const handleEnquiryClick = () => {
    window.open(ENQUIRY_TYPEFORM_URL, '_blank', 'noreferrer');
  };

  if (isLoggedIn) {
    return (
      <div style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-text)' }}>
        <Header
          isLoggedIn={isLoggedIn}
          onLoginClick={toggleAuth}
          onLogout={toggleAuth}
        />
        <ContractDashboard onLogout={toggleAuth} />
        <Footer />
      </div>
    );
  }

  return (
    <div className="overflow-x-hidden min-h-screen relative" style={{ color: 'var(--color-text)' }}>
      <GlobalBackground />
      {showQuoteForm && <QuoteForm onClose={() => setShowQuoteForm(false)} />}
      <Header
        isLoggedIn={isLoggedIn}
        onLoginClick={toggleQuoteForm}
        onLogout={toggleAuth}
      />

      <Routes>
        <Route path="/" element={<LandingPage handleEnquiryClick={handleEnquiryClick} />} />
        <Route path="/Join-NCC-Network" element={<JoinNetwork />} />
      </Routes>

      {/* Conditionally render footer if not handled within page components - simplified here by always showing it at bottom, 
          but actually JoinNetwork needs its own or shared footer. 
          The previous structure had Footer outside main. 
          JoinNetwork has its own footer inside currently. 
          LandingPage uses the shared footer below.
          Let's conditonally render the shared Footer only for Landing Page, OR make JoinNetwork use the shared footer.
          The requirement for JoinNetwork footer was specific: "Footer Disclaimer: NCC provide...".
          So we keep the shared footer for Landing Page only? Or just let it be.
          
          Actually, let's look at the requirement again. Join page has specific footer text.
          The main app has a shared footer.
          I will render the shared Footer only if path is NOT /Join-NCC-Network to avoid double footers or wrong footers.
       */}
      {location.pathname !== '/Join-NCC-Network' && <Footer />}


      {/* Sticky CTA - Shows up after scroll - Only on home page */}
      {location.pathname === '/' && (
        <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${showStickyCta ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
          <button
            onClick={handleEnquiryClick}
            className="group flex items-center gap-3 px-8 py-4 font-bold text-sm uppercase tracking-wider shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-200 cursor-pointer text-white"
            style={{ backgroundColor: 'var(--color-primary)', borderRadius: 'var(--radius-full)' }}
          >
            <span>GET STARTED</span>
            <span className="w-6 h-6 bg-white/20 flex items-center justify-center text-xs group-hover:scale-110 transition-transform duration-200" style={{ borderRadius: 'var(--radius-full)' }}>→</span>
          </button>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
