
import React, { useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import Dashboard from './components/Dashboard';
import History from './components/History';
import Analysis from './components/Analysis';
import Report from './components/Report';
import TransactionModal from './components/TransactionModal';
import { ICONS } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'HOME' | 'ANALYSIS' | 'HISTORY' | 'REPORT'>('HOME');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'HOME': return <Dashboard />;
      case 'ANALYSIS': return <Analysis />;
      case 'HISTORY': return <History />;
      case 'REPORT': return <Report />;
      default: return <Dashboard />;
    }
  };

  return (
    <FinanceProvider>
      <div className="min-h-screen pb-24 max-w-lg mx-auto bg-gray-50">
        <div className="p-6">
          {renderContent()}
        </div>

        {/* Central Action Button (Floating) */}
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40">
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl shadow-blue-400 flex items-center justify-center active:scale-90 transition-all hover:bg-blue-700"
          >
            <ICONS.Add className="w-8 h-8" />
          </button>
        </div>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white border-t border-gray-100 px-6 py-4 flex justify-between items-center z-30 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.05)]">
          <button
            onClick={() => setActiveTab('HOME')}
            className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'HOME' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <ICONS.Home className="w-6 h-6" />
            <span className="text-[10px] font-bold">Inicio</span>
          </button>

          <button
            onClick={() => setActiveTab('ANALYSIS')}
            className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'ANALYSIS' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <ICONS.Analysis className="w-6 h-6" />
            <span className="text-[10px] font-bold">Análisis</span>
          </button>

          <div className="w-12 h-6" /> {/* Placeholder for the fab */}

          <button
            onClick={() => setActiveTab('HISTORY')}
            className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'HISTORY' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <ICONS.History className="w-6 h-6" />
            <span className="text-[10px] font-bold">Historial</span>
          </button>

          <button
            onClick={() => setActiveTab('REPORT')}
            className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'REPORT' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <ICONS.Report className="w-6 h-6" />
            <span className="text-[10px] font-bold">Reportes</span>
          </button>
        </nav>

        <TransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </FinanceProvider>
  );
};

export default App;
