'use client';

import { useState } from 'react';
import { Strategy } from '@/types/types';
import StrategyRow from '@/components/ui/StrategyRow';
import NewStrategyModal from '@/components/ui/NewStrategyModal';
import { useStrategies } from '@/hooks/useStrategies';
import { useTasks } from '@/hooks/useTasks';
import AuthGuard from '@/components/ui/AuthGuard';

function StrategijePageContent() {
  const { strategies, loading, error, refreshStrategies } = useStrategies();
  const { tasks } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Funkcija za generisanje expression string-a iz API podataka
  const generateExpression = (strategy: Strategy): string => {
    if (!strategy.esRows || strategy.esRows.length === 0) {
      return 'N/A';
    }

    const expressions = strategy.esRows.flatMap(row => 
      row.esExpressions.map(expr => {
        const indicator1 = expr.indicator1ShortName.toLowerCase();
        const period1 = expr.timePeriod1;
        const operator = expr.esOperator.sign;
        const indicator2 = expr.indicator2ShortName.toLowerCase();
        const period2 = expr.timePeriod2;
        
        return `${indicator1}(${period1}) ${operator} ${indicator2}(${period2})`;
      })
    );

    return expressions.join(' AND ');
  };

  // Funkcija za generisanje broja taskova za strategiju
  const getTaskCount = (strategyId: number): number => {
    return tasks.filter(task => task.entryStratgyId === strategyId).length;
  };

  const handleNewStrategy = () => {
    setIsModalOpen(true);
  };

  const handleAddStrategy = (strategyName: string) => {
    console.log('Adding new strategy:', strategyName);
    // TODO: Implement API call to create new strategy
    // After successful creation, call refreshStrategies()
  };

  const handleEditStrategy = (strategyId: number) => {
    console.log('Edit strategy:', strategyId);
  };

  const handleDeleteStrategy = (strategyId: number) => {
    console.log('Delete strategy:', strategyId);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#07617D] mx-auto mb-4"></div>
          <p className="text-gray-600">Učitavanje strategija...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Greška pri učitavanju</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={refreshStrategies}
            className="bg-[#07617D] hover:bg-[#054a5f] text-white px-4 py-2 rounded-lg transition-colors duration-200"
          >
            Pokušaj ponovo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-4 md:p-6 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">Strategije</h2>
              <p className="text-gray-600 text-sm sm:text-base">Podaci o kreiranim ulaznim strategijama ({strategies.length})</p>
            </div>
            <button 
              onClick={handleNewStrategy}
              className="bg-[#07617D] hover:bg-[#054a5f] text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors duration-200"
            >
              <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-[#07617D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <span className="font-medium">Nova strategija</span>
            </button>
          </div>
        </div>

        {/* Grid Container */}
        <div className="flex-1 overflow-auto bg-white">
          {/* Grid Header - Desktop Only */}
          <div className="hidden lg:grid grid-cols-4 gap-4 px-4 bg-white border-b border-gray-200">
            <div className="text-gray-400 text-[10px] font-medium uppercase">IME STRATEGIJE</div>
            <div className="text-gray-400 text-[10px] font-medium uppercase text-center">TASKOVI</div>
            <div className="text-gray-400 text-[10px] font-medium uppercase flex items-center">
              IZRAZ
              <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </div>
            <div className="text-gray-400 text-[10px] font-medium uppercase"></div>
          </div>

          {/* Strategy Rows */}
          {strategies.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg mb-2">Nema strategija</div>
              <p className="text-gray-500">Kreirajte prvu strategiju da počnete</p>
            </div>
          ) : (
            strategies.map((strategy, index) => (
              <StrategyRow
                key={strategy.id}
                strategy={strategy}
                expression={generateExpression(strategy)}
                taskCount={getTaskCount(strategy.id)}
                onEdit={handleEditStrategy}
                onDelete={handleDeleteStrategy}
                isLast={index === strategies.length - 1}
              />
            ))
          )}
        </div>
      </div>

      {/* New Strategy Modal */}
      <NewStrategyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddStrategy}
      />
    </div>
  );
}

export default function StrategijePage() {
  return (
    <AuthGuard>
      <StrategijePageContent />
    </AuthGuard>
  );
}