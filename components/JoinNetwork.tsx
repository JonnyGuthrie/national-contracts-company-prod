'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ENQUIRY_TYPEFORM_URL, SQUARE_JOIN_URL } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const JoinNetwork: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const heroRef = useRef<HTMLDivElement>(null);
    const benefitsRef = useRef<HTMLDivElement>(null);
    const stepsRef = useRef<HTMLDivElement>(null);
    const pricingRef = useRef<HTMLDivElement>(null);
    const footerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        // Hero Animation
        if (heroRef.current) {
            const title = heroRef.current.querySelector('.hero-title');
            const sub = heroRef.current.querySelector('.hero-sub');
            const desc = heroRef.current.querySelector('.hero-desc');
            const cta = heroRef.current.querySelector('.hero-cta-container');

            if (title) tl.from(title, { y: 50, opacity: 0, duration: 1 });
            if (sub) tl.from(sub, { y: 30, opacity: 0, duration: 1 }, '-=0.8');
            if (desc) tl.from(desc, { y: 20, opacity: 0, duration: 0.8 }, '-=0.6');
            if (cta) tl.from(cta, { y: 20, opacity: 0, duration: 0.8 }, '-=0.6');
        }

        // Section Entry Animations
        const sections = [benefitsRef, pricingRef, footerRef];

        sections.forEach((ref) => {
            if (ref.current) {
                gsap.from(ref.current.children, {
                    scrollTrigger: {
                        trigger: ref.current,
                        start: 'top 80%',
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.2
                });
            }
        });

        // Vertical Timeline Animation
        if (stepsRef.current) {
            const items = stepsRef.current.querySelectorAll('.step-item');
            const line = stepsRef.current.querySelector('.timeline-line-fill');

            // Animate line filling up
            if (line) {
                gsap.to(line, {
                    height: '100%',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: stepsRef.current,
                        start: 'top 60%',
                        end: 'bottom 80%',
                        scrub: 1
                    }
                });
            }

            // Animate items interacting with the line
            items.forEach((item, i) => {
                const content = item.querySelector('.step-content');
                const number = item.querySelector('.step-number');
                const dot = item.querySelector('.step-dot');

                // Content fade in
                gsap.from(content, {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 85%',
                    }
                });

                // Dot pulse when active
                if (dot) {
                    gsap.to(dot, {
                        boxShadow: '0 0 20px #0000EE',
                        scale: 1.2,
                        duration: 0.5,
                        scrollTrigger: {
                            trigger: item,
                            start: 'top 60%',
                            end: 'bottom 40%',
                            toggleActions: 'play reverse play reverse'
                        }
                    })
                }
            });
        }

    }, { scope: sectionRef });

    return (
        <div ref={sectionRef} className="w-full text-white pt-24 pb-12">
            {/* Hero Section */}
            <section ref={heroRef} className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#0000EE]/20 to-transparent pointer-events-none" />
                <h1 className="hero-title text-5xl md:text-8xl font-black tracking-tighter uppercase mb-6 leading-tight">
                    Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">NCC Network</span>
                </h1>
                <p className="hero-sub text-xl md:text-3xl font-light tracking-wide text-white/80 max-w-4xl mb-8">
                    £9.99 per week. No Contract. No Commission.
                </p>
                <p className="hero-desc text-base md:text-lg text-white/50 max-w-2xl mb-12">
                    We handle the admin and customer enquiries, you quote and invoice directly.
                </p>
                <div onClick={() => window.open(SQUARE_JOIN_URL, '_blank', 'noreferrer')} className="hero-cta-container relative group cursor-pointer mb-10">
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#0000EE] to-[#3b82f6] rounded-full blur opacity-20 group-hover:opacity-75 transition duration-500"></div>
                    <button
                        className="relative px-16 py-6 bg-[#0000EE] text-white font-black text-lg uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(0,0,238,0.3)] hover:shadow-[0_0_50px_rgba(0,0,238,0.6)] hover:scale-105 transition-all duration-300 transform"
                    >
                        Join Now
                    </button>
                </div>
            </section>

            {/* How it works - Vertical Power Flow */}
            <section ref={stepsRef} className="py-32 px-6 max-w-5xl mx-auto relative">
                <div className="text-center mb-20">
                    <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0000EE] mb-4">The Process</h2>
                    <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tight">How It Works</h3>
                </div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-white/10 md:-translate-x-1/2">
                        <div className="timeline-line-fill w-full h-0 bg-[#0000EE] shadow-[0_0_15px_#0000EE]"></div>
                    </div>

                    <div className="space-y-4 md:space-y-0 text-white">
                        {[
                            { title: "Enquiries", desc: "Customers contact NCC via our marketing channels for domestic or commercial work." },
                            { title: "Processing", desc: "Our admin team handles all initial enquiries, ensuring details are correct." },
                            { title: "Distribution", desc: "We send the fully vetted job details directly to you." },
                            { title: "Quoting", desc: "You contact the customer, quote the job, and invoice them directly." },
                            { title: "Subcontracting", desc: "NCC may also offer exclusive subcontract work with full job specifications." }
                        ].map((step, i) => (
                            <div key={i} className={`step-item flex flex-col md:flex-row gap-8 md:gap-0 relative ${i % 2 === 0 ? 'md:flex-row-reverse' : ''} mb-2`}>

                                {/* Content Side */}
                                <div className="md:w-1/2 px-4 md:px-12 py-8 step-content">
                                    <div className={`p-8 rounded-3xl border border-white/5 bg-black/40 backdrop-blur-xl hover:border-[#0000EE]/30 transition-all duration-500 hover:bg-white/5 group h-full shadow-2xl`}>
                                        <div className="text-[#0000EE] font-black text-6xl mb-4 opacity-30 group-hover:opacity-100 transition-opacity duration-500">{`0${i + 1}`}</div>
                                        <h4 className="text-2xl font-bold uppercase mb-3 tracking-wide">{step.title}</h4>
                                        <p className="text-white/60 leading-relaxed font-light">{step.desc}</p>
                                    </div>
                                </div>

                                {/* Center Dot */}
                                <div className="absolute left-4 md:left-1/2 top-12 md:top-1/2 w-4 h-4 -ml-2 md:-mt-2 rounded-full border-2 border-[#0000EE] bg-black step-dot z-10 transition-transform duration-300">
                                    <div className="absolute inset-0 rounded-full bg-[#0000EE] opacity-0 group-hover:opacity-100"></div>
                                </div>

                                {/* Empty Side for Balance */}
                                <div className="md:w-1/2 hidden md:block"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Membership Cost */}
            <section ref={pricingRef} className="py-20 px-6">
                <div className="max-w-4xl mx-auto relative rounded-3xl border border-white/20 bg-gradient-to-b from-white/10 to-black/40 backdrop-blur-xl p-12 text-center overflow-hidden group hover:border-[#0000EE]/30 transition-colors">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#0000EE] to-transparent opacity-50" />
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#0000EE]/0 via-[#0000EE]/10 to-[#0000EE]/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                    <h2 className="text-4xl md:text-6xl font-black mb-4 relative z-10">£9.99 <span className="text-2xl font-light text-white/50">/ week</span></h2>

                    <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16 my-12 text-left relative z-10">
                        <ul className="space-y-4">
                            {["Administration and enquiry handling", "Customer communication and job coordination"].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-white/80">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#0000EE]" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <ul className="space-y-4">
                            {["Sending job details directly to your business", "Ongoing customer support and contact from NCC"].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-white/80">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#0000EE]" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-bold uppercase tracking-widest text-[#0000EE] relative z-10">
                        <div>No Commission</div>
                        <div>No Charge per Job</div>
                        <div>No Contract</div>
                        <div>Cancel Anytime</div>
                    </div>
                </div>
            </section>

            {/* Who can join */}
            <section ref={benefitsRef} className="py-20 px-6 max-w-5xl mx-auto text-center">
                <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight mb-16">Who Can Join</h2>
                <div className="flex flex-wrap justify-center gap-4">
                    {[
                        "UK Based Tradesmen",
                        "Trade Companies",
                        "Domestic Trades",
                        "Commercial Trades",
                        "Subcontractors",
                        "Businesses looking for work"
                    ].map((item, i) => (
                        <div key={i} className="px-6 py-3 rounded-full border border-white/20 bg-white/5 text-sm uppercase tracking-wider hover:border-[#0000EE]/50 hover:bg-[#0000EE]/10 transition-colors cursor-default">
                            {item}
                        </div>
                    ))}
                </div>
                <div className="mt-16">
                    <button
                        onClick={() => window.open(SQUARE_JOIN_URL, '_blank', 'noreferrer')}
                        className="px-10 py-4 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-full hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                    >
                        Apply Now
                    </button>
                </div>
            </section>

            {/* Footer Disclaimer */}
            <section ref={footerRef} className="py-12 px-6 text-center border-t border-white/5">
                <p className="text-xs text-white/30 max-w-3xl mx-auto leading-relaxed uppercase tracking-wider">
                    NCC provides administrative support and job coordination services. Trades and companies operate independently and invoice customers directly. Membership fees cover administrative and communication services only.
                </p>
            </section>
        </div>
    );
};

export default JoinNetwork;
