
import React, { useState } from 'react';
import { MOCK_CONTRACTS } from '../constants';
import { Contract } from '../types';

const ContractDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [contracts] = useState<Contract[]>(MOCK_CONTRACTS);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);

  return (
    <div className="min-h-screen bg-transparent pt-24 pb-12 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>Partner Dashboard</h1>
            <p style={{ color: 'var(--color-muted)' }}>Welcome back. You have {contracts.filter(c => c.status === 'new').length} new contracts waiting.</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onLogout}
              className="px-4 py-2 text-sm font-semibold border-2 border-white/20 rounded hover:bg-white/10 transition-colors duration-200 cursor-pointer text-white"
            >
              LOGOUT
            </button>
            <div className="flex items-center space-x-3 glass px-4 py-2 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>Status: Receiving Leads</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contracts List */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--color-text)' }}>
              <svg className="w-5 h-5 text-[#0000EE]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
              Assigned Contracts
            </h2>
            {contracts.map(contract => (
              <div
                key={contract.id}
                onClick={() => setSelectedContract(contract)}
                className={`p-5 rounded-xl border cursor-pointer transition-all duration-200 ${selectedContract?.id === contract.id
                  ? 'border-[#0000EE] bg-[#0000EE]/10'
                  : 'border-white/10 glass hover:border-[#0000EE]/50 hover:shadow-md'
                  }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${contract.status === 'new' ? 'bg-[#0000EE] text-white' :
                    contract.status === 'active' ? 'bg-green-600/20 text-green-400' : 'bg-white/10 text-white/70'
                    }`}>
                    {contract.status}
                  </span>
                  <span className="text-white/40 text-xs">{contract.date}</span>
                </div>
                <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--color-text)' }}>{contract.title}</h3>
                <p className="text-white/60 text-sm mb-4">{contract.location}</p>
                <div className="flex justify-between items-center text-sm">
                  <span className="font-mono text-[#0000EE] font-semibold">{contract.value}</span>
                  <span className="text-white/40 underline">Details &rarr;</span>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed View */}
          <div className="lg:col-span-2">
            {selectedContract ? (
              <div className="glass rounded-2xl p-8 sticky top-28">
                <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8 border-b border-white/10 pb-8">
                  <div>
                    <h2 className="text-3xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>{selectedContract.title}</h2>
                    <p className="text-[#0000EE] font-semibold">{selectedContract.trade}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/40 text-sm">Estimated Contract Value</p>
                    <p className="text-3xl font-mono font-bold" style={{ color: 'var(--color-text)' }}>{selectedContract.value}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="text-sm font-bold text-white/40 uppercase tracking-widest mb-4">Client Info</h4>
                    <p className="text-xl font-semibold mb-1" style={{ color: 'var(--color-text)' }}>{selectedContract.client}</p>
                    <p style={{ color: 'var(--color-muted)' }}>{selectedContract.location}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white/40 uppercase tracking-widest mb-4">Status</h4>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-[#0000EE] shadow-[0_0_10px_rgba(0,0,238,0.5)]"></div>
                      <span className="text-lg font-medium capitalize" style={{ color: 'var(--color-text)' }}>{selectedContract.status}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-sm font-bold text-white/40 uppercase tracking-widest mb-4">Description</h4>
                  <p className="leading-relaxed text-lg" style={{ color: 'var(--color-secondary)' }}>
                    {selectedContract.description}
                  </p>
                </div>

                <div className="flex gap-4">
                  <button className="flex-1 bg-[#0000EE] text-white font-bold py-4 rounded-lg hover:opacity-90 transition-all duration-200 cursor-pointer">
                    ACCEPT CONTRACT
                  </button>
                  <button className="px-6 border-2 border-white/20 py-4 rounded-lg hover:bg-white/10 transition-all duration-200 cursor-pointer text-white">
                    DECLINE
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-[600px] glass rounded-2xl flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                </div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>Select a contract</h3>
                <p style={{ color: 'var(--color-muted)' }} className="max-w-sm">Click on a contract from the list to view full details, client requirements, and to accept the project.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContractDashboard;
