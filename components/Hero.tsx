'use client';

import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Hero: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);
  const paraRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const microItemRefs = useRef<(HTMLLIElement | null)[]>([]);

  // NCC Specific Copy
  // ... existing code ...
  const navigate = useNavigate();
  const titleLine1 = "MULTI-TRADE MASTERY.";
  const titleLine2 = "BUILDING THE UK.";

  const description = "The UK’s trusted multi-trade sourcing specialists.";
  const tagline = "Any trade. Any time. Anywhere.";

  useGSAP(() => {
    if (!headerRef.current) return;

    // Word split for clean animation
    const words = headerRef.current.querySelectorAll('.hero-word');

    gsap.set(words, {
      filter: 'blur(16px)',
      yPercent: 100,
      autoAlpha: 0,
    });

    if (badgeRef.current) gsap.set(badgeRef.current, { autoAlpha: 0, y: -20 });
    if (paraRef.current) gsap.set(paraRef.current, { autoAlpha: 0, y: 20 });
    if (ctaRef.current) gsap.set(ctaRef.current, { autoAlpha: 0, y: 20 });
    if (microItemRefs.current) {
      gsap.set(microItemRefs.current.filter(Boolean), { autoAlpha: 0, x: -10 });
    }

    const tl = gsap.timeline({
      defaults: { ease: 'power4.out' },
    });

    if (badgeRef.current) {
      tl.to(badgeRef.current, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.2);
    }

    tl.to(
      words,
      {
        filter: 'blur(0px)',
        yPercent: 0,
        autoAlpha: 1,
        duration: 1.2,
        stagger: 0.1,
      },
      0.4
    );

    if (paraRef.current) {
      tl.to(paraRef.current, { autoAlpha: 1, y: 0, duration: 1 }, '-=0.8');
    }
    if (ctaRef.current) {
      tl.to(ctaRef.current, { autoAlpha: 1, y: 0, duration: 1 }, '-=0.6');
    }
    if (microItemRefs.current) {
      tl.to(microItemRefs.current.filter(Boolean), { autoAlpha: 1, x: 0, duration: 0.8, stagger: 0.1 }, '-=0.4');
    }
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-transparent">
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center text-center gap-8 px-6 w-full">
        <div ref={badgeRef} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 backdrop-blur-md">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF0000]">National</span>
          <span className="h-1 w-1 rounded-full bg-white/40" />
          <span className="text-xs font-light tracking-widest text-white/90">Contracts Company</span>
        </div>

        <h1 ref={headerRef} className="flex flex-col items-center text-5xl md:text-8xl font-black tracking-tighter text-white leading-[0.9] uppercase">
          <div className="overflow-hidden">
            <span className="hero-word inline-block">{titleLine1}</span>
          </div>
          <div className="overflow-hidden">
            <span className="hero-word inline-block leading-[0.9] text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">{titleLine2}</span>
          </div>
        </h1>

        <div ref={paraRef} className="flex flex-col items-center gap-2">
          <p className="max-w-2xl text-base md:text-xl font-light leading-relaxed tracking-tight text-white/70">
            {description}
          </p>
          <p className="text-lg md:text-2xl font-medium tracking-wide text-white/90 drop-shadow-sm">
            {tagline}
          </p>
        </div>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center gap-4 pt-4">
          <button
            onClick={onCtaClick}
            className="group relative px-10 py-4 bg-[#0000EE] text-white font-bold text-xs uppercase tracking-widest rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,0,238,0.5)] cursor-pointer"
          >
            <span className="relative z-10">Book a FREE Estimate</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-20"></div>
          </button>
          <button
            onClick={() => navigate('/Join-NCC-Network')}
            className="px-10 py-4 border border-white/20 hover:border-white/40 text-white/90 text-xs font-bold uppercase tracking-widest rounded-full backdrop-blur-sm transition-all duration-300 hover:bg-white/5 cursor-pointer"
          >
            Join the NCC Network
          </button>
        </div>

        <ul className="mt-16 flex flex-wrap justify-center gap-x-12 gap-y-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
          {["Domestic", "Commercial", "UK Nationwide"].map((detail, index) => (
            <li
              key={index}
              ref={el => { microItemRefs.current[index] = el; }}
              className="flex items-center gap-3"
            >
              <div className="w-1 h-1 bg-[#FF0000] rotate-45" /> {detail}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom fade for smoother transition */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black via-transparent to-transparent z-5" />
    </section>
  );
};

export default Hero;
