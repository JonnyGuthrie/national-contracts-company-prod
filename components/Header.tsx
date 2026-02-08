import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface HeaderProps {
  onLoginClick: () => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

import { ENQUIRY_TYPEFORM_URL } from '../constants';

const Header: React.FC<HeaderProps> = ({ onLoginClick, isLoggedIn, onLogout }) => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  }

  return (
    <nav className={`fixed top-4 left-4 right-4 z-50 flex items-center px-6 py-4 md:px-12 glass transition-all duration-300 animate-slide-down ${scrolled ? 'shadow-lg border-white/20 bg-black/60' : 'shadow-md'
      }`}
      style={{ borderRadius: 'var(--radius-lg)' }}
    >
      <div onClick={handleLogoClick} className="flex flex-1 items-center space-x-3 cursor-pointer group">
        <div className="flex flex-col leading-none">
          <span className="text-sm font-black tracking-tighter uppercase" style={{ color: 'var(--color-text)' }}>National</span>
          <span className="text-[10px] font-light tracking-widest uppercase opacity-70" style={{ color: 'var(--color-text)' }}>Contracts Company</span>
        </div>
      </div>

      {location.pathname === '/' && (
        <div className="hidden md:flex flex-1 items-center justify-center space-x-8 text-xs font-bold uppercase tracking-widest text-white/90">
          <a href="#features" className="relative hover:text-[#0000EE] transition-colors duration-200 cursor-pointer group">
            Features
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0000EE] transition-all duration-200 group-hover:w-full"></span>
          </a>
          <a href="#testimonials" className="relative hover:text-[#0000EE] transition-colors duration-200 cursor-pointer group">
            Testimonials
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0000EE] transition-all duration-200 group-hover:w-full"></span>
          </a>
          <a href="#faq" className="relative hover:text-[#0000EE] transition-colors duration-200 cursor-pointer group">
            Solutions
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0000EE] transition-all duration-200 group-hover:w-full"></span>
          </a>
          <a href="#" className="relative hover:text-[#0000EE] transition-colors duration-200 cursor-pointer group">
            Docs
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0000EE] transition-all duration-200 group-hover:w-full"></span>
          </a>
        </div>
      )}

      <div className="flex flex-1 items-center justify-end space-x-4">
        {isLoggedIn ? (
          <button
            onClick={onLogout}
            className="px-4 py-2 text-xs font-bold text-white uppercase tracking-wider rounded-lg hover:opacity-90 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            style={{
              backgroundColor: 'var(--color-primary)',
              borderRadius: 'var(--radius-default)'
            }}
          >
            Dashboard
          </button>
        ) : (
          <>
            <button
              onClick={onLoginClick}
              className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors duration-200 cursor-pointer"
            >
              SIGN IN
            </button>
            <button
              onClick={() => window.open(ENQUIRY_TYPEFORM_URL, '_blank', 'noreferrer')}
              className="px-6 py-2.5 text-xs font-bold text-white uppercase tracking-widest rounded-full bg-[#0000EE] hover:bg-[#0000CC] hover:shadow-[0_0_20px_rgba(0,0,238,0.4)] transition-all duration-300 cursor-pointer"
            >
              GET STARTED
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Header;
