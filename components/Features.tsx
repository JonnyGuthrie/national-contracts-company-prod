
import React from 'react';
import AnimatedSection from './AnimatedSection';

const FeatureCard: React.FC<{ title: string; description: string; icon: React.ReactNode; delay: number }> = ({ title, description, icon, delay }) => (
  <AnimatedSection animation="slide" delay={delay}>
    <div
      className="p-8 hover:shadow-xl transition-all duration-300 group cursor-pointer"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-default)',
        border: '1px solid var(--color-border)'
      }}
    >
      <div
        className="w-12 h-12 flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300"
        style={{
          backgroundColor: '#0000EE15',
          borderRadius: 'var(--radius-default)',
          color: 'var(--color-primary)'
        }}
      >
        {icon}
      </div>
      <h3
        className="text-xl font-bold mb-4 transition-colors duration-200"
        style={{ color: 'var(--color-text)' }}
      >
        {title}
      </h3>
      <p className="leading-relaxed" style={{ color: 'var(--color-muted)' }}>
        {description}
      </p>
    </div>
  </AnimatedSection>
);

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
      <AnimatedSection animation="fade" className="text-center mb-20">
        <h2
          className="font-bold tracking-widest uppercase text-xs mb-4"
          style={{ color: 'var(--color-accent)' }}
        >
          Core Ecosystem
        </h2>
        <p className="text-3xl md:text-5xl font-bold tracking-tight" style={{ color: 'var(--color-text)' }}>
          Built for Distribution Scale
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard
          delay={0}
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
          title="Instant Lead Routing"
          description="Proprietary algorithms match incoming inquiries to the nearest, best-qualified contractor in milliseconds. Zero manual sorting."
        />
        <FeatureCard
          delay={100}
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04M12 21.355r-.015.015V21a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14l5.33-5.33" /></svg>}
          title="Vetted Only Access"
          description="We only allow qualified professionals onto the platform, ensuring customers get quality and you get high-converting projects."
        />
        <FeatureCard
          delay={200}
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
          title="Performance Tracking"
          description="A comprehensive dashboard for both agency and contractors to monitor conversion rates, job status, and revenue flow."
        />
      </div>
    </section>
  );
};

export default Features;
