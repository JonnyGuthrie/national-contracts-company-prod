
import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';
import AnimatedSection from './AnimatedSection';

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const next = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  const prev = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(next, 5000);
      return () => clearInterval(interval);
    }
  }, [isHovered, activeIndex]);

  return (
    <section id="testimonials" className="py-24 overflow-hidden bg-transparent">
      <AnimatedSection animation="fade">
        <div className="max-w-4xl mx-auto px-6">
          <div
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className={`flex flex-col items-center text-center transition-all duration-500 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
              <img
                src={TESTIMONIALS[activeIndex].avatar}
                alt={TESTIMONIALS[activeIndex].name}
                className="w-20 h-20 border-4 mb-8 transition-transform duration-300 hover:scale-110"
                style={{
                  borderRadius: 'var(--radius-full)',
                  borderColor: '#0000EE30'
                }}
              />
              <p className="text-xl md:text-2xl font-normal mb-8 leading-relaxed" style={{ color: 'var(--color-text)' }}>
                "{TESTIMONIALS[activeIndex].content}"
              </p>
              <h4 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                {TESTIMONIALS[activeIndex].name}
              </h4>
              <p className="font-medium text-sm" style={{ color: 'var(--color-accent)' }}>
                {TESTIMONIALS[activeIndex].role} • {TESTIMONIALS[activeIndex].company}
              </p>
            </div>

            <div className="flex justify-center mt-12 space-x-4">
              <button
                onClick={prev}
                className="p-3 glass hover:shadow-lg hover:-translate-x-1 transition-all duration-200 cursor-pointer group"
                style={{ borderRadius: 'var(--radius-full)' }}
                aria-label="Previous testimonial"
              >
                <svg className="w-6 h-6 transition-transform duration-200 group-hover:-translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={next}
                className="p-3 glass hover:shadow-lg hover:translate-x-1 transition-all duration-200 cursor-pointer group"
                style={{ borderRadius: 'var(--radius-full)' }}
                aria-label="Next testimonial"
              >
                <svg className="w-6 h-6 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Progress dots */}
            <div className="flex justify-center mt-8 space-x-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isTransitioning) {
                      setIsTransitioning(true);
                      setActiveIndex(index);
                      setTimeout(() => setIsTransitioning(false), 500);
                    }
                  }}
                  className={`h-2 transition-all duration-300 cursor-pointer ${index === activeIndex ? 'w-8' : 'w-2 hover:opacity-70'
                    }`}
                  style={{
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: index === activeIndex ? 'var(--color-primary)' : 'var(--color-border)'
                  }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};

export default Testimonials;
