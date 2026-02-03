'use client';

import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import GlobalBackground from './GlobalBackground';
import { sendToWebhook, type FormSubmissionData } from '../services/webhookService';

interface QuoteFormProps {
    onClose: () => void;
}

const QuoteForm: React.FC<QuoteFormProps> = ({ onClose }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLDivElement>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form data state
    const [formData, setFormData] = useState<FormSubmissionData>({
        fullName: '',
        email: '',
        phone: '',
        enquiry: '',
    });

    useGSAP(() => {
        if (!containerRef.current || !formRef.current) return;

        // Entrance animation
        gsap.fromTo(containerRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.5, ease: 'power2.out' }
        );

        gsap.fromTo(formRef.current,
            { scale: 0.9, y: 20, opacity: 0, filter: 'blur(10px)' },
            { scale: 1, y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power4.out', delay: 0.1 }
        );
    }, { scope: containerRef });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        // Send data to webhook
        const result = await sendToWebhook(formData);

        setIsLoading(false);

        if (result.success) {
            // Animate out and show success message
            gsap.to(formRef.current, {
                opacity: 0,
                scale: 0.9,
                y: -20,
                duration: 0.5,
                ease: 'power4.in',
                onComplete: () => {
                    setIsSubmitted(true);
                    gsap.fromTo(formRef.current,
                        { opacity: 0, scale: 1.1 },
                        { opacity: 1, scale: 1, duration: 0.5, ease: 'power4.out' }
                    );
                }
            });
        } else {
            // Show error message
            setError(result.error || 'Failed to submit form. Please try again.');
        }
    };

    const handleInputChange = (field: keyof FormSubmissionData) => (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData(prev => ({
            ...prev,
            [field]: e.target.value
        }));
        // Clear error when user starts typing
        if (error) setError(null);
    };

    if (isSubmitted) {
        return (
            <div ref={containerRef} className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                <GlobalBackground />
                <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
                <div ref={formRef} className="glass max-w-md w-full p-12 rounded-3xl text-center border border-white/10 shadow-2xl relative z-10">
                    <div className="w-20 h-20 bg-[#0000EE] rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(0,0,238,0.5)]">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-black uppercase tracking-tighter text-white mb-4">Request Sent</h2>
                    <p className="text-white/60 mb-10 leading-relaxed">
                        Our team will review your information and get back to you shortly. Thank you for choosing NCC.
                    </p>
                    <button
                        onClick={onClose}
                        className="w-full py-4 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-full hover:bg-white/90 transition-all duration-300 cursor-pointer"
                    >
                        Return Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div ref={containerRef} className="fixed inset-0 z-[100] flex items-center justify-center p-6 overflow-y-auto pt-24 pb-12">
            <GlobalBackground />
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

            <div ref={formRef} className="glass max-w-2xl w-full p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-2xl relative overflow-hidden bg-black/40 z-10">
                {/* Dynamic Background Element */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#0000EE]/20 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#FF0000]/10 rounded-full blur-[100px] pointer-events-none" />

                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors p-2 cursor-pointer z-20"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="mb-10 text-center relative z-10">
                    <div className="inline-block px-4 py-1.5 rounded-full border border-[#FF0000]/30 bg-[#FF0000]/5 text-[#FF0000] text-[10px] font-bold uppercase tracking-widest mb-6">
                        Get Started
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white leading-none">
                        Request <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">Information</span>
                    </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl px-6 py-4 text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">What is Your Full Name?</label>
                        <input
                            required
                            type="text"
                            placeholder="John Doe"
                            value={formData.fullName}
                            onChange={handleInputChange('fullName')}
                            disabled={isLoading}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#0000EE]/50 focus:bg-white/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">What is Your Email Address?</label>
                        <input
                            required
                            type="email"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={handleInputChange('email')}
                            disabled={isLoading}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#0000EE]/50 focus:bg-white/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">What is Your Phone Number?</label>
                        <input
                            required
                            type="tel"
                            placeholder="+44 7000 000000"
                            value={formData.phone}
                            onChange={handleInputChange('phone')}
                            disabled={isLoading}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#0000EE]/50 focus:bg-white/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">What is Your Enquiry?</label>
                        <textarea
                            required
                            rows={5}
                            placeholder="Tell us about your project..."
                            value={formData.enquiry}
                            onChange={handleInputChange('enquiry')}
                            disabled={isLoading}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#0000EE]/50 focus:bg-white/10 transition-all duration-300 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-5 bg-[#0000EE] text-white font-bold text-xs uppercase tracking-widest rounded-full hover:bg-[#0000CC] hover:shadow-[0_0_30px_rgba(0,0,238,0.5)] transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer mt-8 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                        {isLoading ? 'Sending...' : 'Submit'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default QuoteForm;
