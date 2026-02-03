
import React, { useState } from 'react';
import { analyzeLead } from '../services/geminiService';

const LeadAnalysisTool: React.FC = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!jobDescription) return;
    setLoading(true);
    const result = await analyzeLead(jobDescription);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <div className="glass rounded-3xl p-8 md:p-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#0000EE]/5 blur-[100px] pointer-events-none"></div>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>Try Our Intelligent Distribution</h2>
          <p style={{ color: 'var(--color-muted)' }}>Describe a job and see how our AI analyzes and distributes it.</p>
        </div>

        <div className="flex flex-col space-y-4">
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="E.g., Complete bathroom renovation in a high-end apartment. Need plumbing, tiling, and lighting..."
            className="w-full h-32 bg-white/5 border-2 border-white/10 rounded-xl p-4 text-white placeholder-white/30 focus:outline-none focus:border-[#0000EE] transition-all duration-200"
          />
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="bg-[#0000EE] hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all duration-200 cursor-pointer"
          >
            {loading ? 'Analyzing with NCC AI...' : 'ANALYZE LEAD'}
          </button>
        </div>

        {analysis && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="p-6 bg-white/5 rounded-xl border border-white/10">
              <span className="text-xs font-bold text-[#0000EE] uppercase tracking-widest mb-2 block">Optimal Trade</span>
              <p className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>{analysis.tradeCategory}</p>
            </div>
            <div className="p-6 bg-white/5 rounded-xl border border-white/10">
              <span className="text-xs font-bold text-[#0000EE] uppercase tracking-widest mb-2 block">Estimated Value</span>
              <p className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>{analysis.estimatedValueRange}</p>
            </div>
            <div className="p-6 bg-white/5 rounded-xl border border-white/10 md:col-span-2">
              <span className="text-xs font-bold text-[#0000EE] uppercase tracking-widest mb-2 block">Key Requirements</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {analysis.keyRequirements.map((req: string, i: number) => (
                  <span key={i} className="px-3 py-1 bg-[#0000EE]/20 text-white rounded-full text-sm">
                    {req}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LeadAnalysisTool;
