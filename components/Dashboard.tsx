
import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { TransactionType, Currency } from '../types';

const Dashboard: React.FC = () => {
  const { transactions, formatCurrency, settings, updateSettings } = useFinance();

  const totalIncome = transactions
    .filter(t => t.type === TransactionType.INCOME)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === TransactionType.EXPENSE)
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="space-y-6">
      {/* Header with Currency Switcher */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hola, de nuevo</h1>
          <p className="text-gray-500">Tu bitácora financiera hoy</p>
        </div>
        <div className="flex bg-white rounded-lg shadow-sm p-1 border border-gray-100">
          <button
            onClick={() => updateSettings({ currency: Currency.COP })}
            className={`px-3 py-1 text-xs font-bold rounded ${settings.currency === Currency.COP ? 'bg-blue-600 text-white' : 'text-gray-500'}`}
          >
            COP
          </button>
          <button
            onClick={() => updateSettings({ currency: Currency.USD })}
            className={`px-3 py-1 text-xs font-bold rounded ${settings.currency === Currency.USD ? 'bg-blue-600 text-white' : 'text-gray-500'}`}
          >
            USD
          </button>
        </div>
      </div>

      {/* Main Balance Card */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl shadow-blue-200 relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-blue-100 text-sm font-medium opacity-80">Saldo Total</span>
          <h2 className="text-4xl font-bold mt-1 tracking-tight">{formatCurrency(balance)}</h2>
          
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="flex items-center space-x-2 text-green-300 mb-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                <span className="text-xs font-semibold text-white/70">Ingresos</span>
              </div>
              <p className="text-lg font-bold">{formatCurrency(totalIncome)}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="flex items-center space-x-2 text-red-300 mb-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                <span className="text-xs font-semibold text-white/70">Gastos</span>
              </div>
              <p className="text-lg font-bold">{formatCurrency(totalExpense)}</p>
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-indigo-900/20 rounded-full blur-3xl"></div>
      </div>

      {/* Categories / Funds Mini Section */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-3">Tus Fondos</h3>
        <div className="flex space-x-3 overflow-x-auto no-scrollbar pb-2">
           {['Salario', 'Ahorro', 'Actividades', 'Emergencias'].map((fund) => {
             const fundAmount = transactions
               .filter(t => t.category === fund || (fund === 'Salario' && t.category === 'Salario'))
               .reduce((sum, t) => sum + (t.type === TransactionType.INCOME ? t.amount : -t.amount), 0);

             return (
               <div key={fund} className="flex-shrink-0 w-36 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                 <p className="text-xs text-gray-500 font-medium">{fund}</p>
                 <p className="text-sm font-bold text-gray-900 mt-1">{formatCurrency(fundAmount)}</p>
               </div>
             );
           })}
        </div>
      </div>

      {/* Recent Transactions List */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-4">Actividad Reciente</h3>
        <div className="space-y-3">
          {transactions.slice(0, 5).map((t) => (
            <div key={t.id} className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-50 transition-transform active:scale-95">
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-xl ${t.type === TransactionType.INCOME ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  {t.type === TransactionType.INCOME ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{t.category}</h4>
                  <p className="text-xs text-gray-500 line-clamp-1">{t.description || 'Sin descripción'}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold ${t.type === TransactionType.INCOME ? 'text-green-600' : 'text-gray-900'}`}>
                  {t.type === TransactionType.INCOME ? '+' : '-'}{formatCurrency(t.amount)}
                </p>
                <p className="text-[10px] text-gray-400 mt-1">{new Date(t.date).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
          {transactions.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200">
              <p className="text-gray-400">No hay registros aún.</p>
              <p className="text-sm text-gray-400">¡Comienza tu bitácora hoy!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
