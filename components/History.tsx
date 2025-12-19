
import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
// Fix: TransactionType is exported from '../types', not '../constants'
import { ICONS } from '../constants';
import { TransactionType } from '../types';

const History: React.FC = () => {
  const { transactions, formatCurrency, deleteTransaction } = useFinance();
  const [filter, setFilter] = useState<'ALL' | 'INCOME' | 'EXPENSE'>('ALL');

  const filtered = transactions.filter(t => {
    if (filter === 'ALL') return true;
    return t.type === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Historial</h1>
        <div className="flex bg-gray-100 rounded-lg p-1">
          {(['ALL', 'INCOME', 'EXPENSE'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${filter === f ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}
            >
              {f === 'ALL' ? 'Todos' : f === 'INCOME' ? 'Ingresos' : 'Gastos'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map(t => (
          <div key={t.id} className="group bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between hover:border-blue-200 transition-all">
            <div className="flex items-center space-x-4">
               <div className={`p-2 rounded-lg ${t.type === TransactionType.INCOME ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {t.type === TransactionType.INCOME ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
                )}
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium mb-0.5">{new Date(t.date).toLocaleDateString()}</p>
                <h4 className="font-bold text-gray-900">{t.category}</h4>
                <p className="text-xs text-gray-500 italic">{t.description}</p>
                {t.sourceIncomeId && (
                  <span className="inline-block mt-1 px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] rounded-full font-bold">Deducido de fondo</span>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <p className={`font-bold ${t.type === TransactionType.INCOME ? 'text-green-600' : 'text-gray-900'}`}>
                {t.type === TransactionType.INCOME ? '+' : '-'}{formatCurrency(t.amount)}
              </p>
              <button
                onClick={() => {
                   if(confirm('¿Estás seguro de eliminar este registro? El saldo se recalculará automáticamente.')) {
                     deleteTransaction(t.id);
                   }
                }}
                className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
              >
                <ICONS.Trash className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
            <p className="text-gray-400">No hay registros que coincidan con el filtro.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
