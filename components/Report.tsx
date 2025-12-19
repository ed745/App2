
import React, { useState, useEffect } from 'react';
import { useFinance } from '../context/FinanceContext';
import { getFinancialAdvice } from '../services/geminiService';

const Report: React.FC = () => {
  const { transactions, settings } = useFinance();
  const [advice, setAdvice] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleGenerateReport = async () => {
    if (transactions.length === 0) return;
    setLoading(true);
    const result = await getFinancialAdvice(transactions, settings.currency);
    setAdvice(result || 'Ocurrió un error al generar el análisis.');
    setLoading(false);
  };

  useEffect(() => {
    // Optionally auto-generate or let the user click
  }, []);

  return (
    <div className="space-y-6 pb-20">
      <h1 className="text-2xl font-bold text-gray-900">Reportes AI</h1>
      
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-lg font-bold text-gray-800 mb-2">Resumen de Fin de Mes</h2>
          <p className="text-sm text-gray-500 mb-6">
            Nuestra inteligencia artificial analizará tus patrones de gasto y te dará consejos personalizados para optimizar tu presupuesto.
          </p>

          {!advice && !loading && (
            <button
              onClick={handleGenerateReport}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 hover:scale-[1.02] active:scale-95 transition-all"
            >
              Generar Análisis con IA
            </button>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sm font-medium text-blue-600 animate-pulse">Analizando tus transacciones...</p>
            </div>
          )}

          {advice && !loading && (
            <div className="prose prose-sm max-w-none text-gray-700 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100 whitespace-pre-wrap">
                {advice}
              </div>
              <button
                onClick={() => setAdvice('')}
                className="mt-6 text-sm text-blue-600 font-bold hover:underline"
              >
                Generar nuevo reporte
              </button>
            </div>
          )}
        </div>
        
        {/* Background blobs */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
           <h3 className="font-bold text-gray-800 mb-2">Meta de Ahorro</h3>
           <p className="text-xs text-gray-500 mb-4">Progreso del mes actual</p>
           <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
             <div className="bg-green-500 h-full w-[65%]" />
           </div>
           <p className="text-xs font-bold text-right mt-2 text-green-600">65% logrado</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
           <h3 className="font-bold text-gray-800 mb-2">Gasto Proyectado</h3>
           <p className="text-xs text-gray-500 mb-4">Basado en tendencias</p>
           <div className="flex items-end justify-between">
             <span className="text-2xl font-bold text-gray-900">Normal</span>
             <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full font-bold">Precaución</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
