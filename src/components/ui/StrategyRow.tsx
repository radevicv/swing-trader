'use client';

import { Strategy } from '@/types/types';

interface StrategyRowProps {
  strategy: Strategy;
  expression: string;
  taskCount: number;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  isLast?: boolean;
}

export default function StrategyRow({ 
  strategy, 
  expression,
  taskCount,
  onEdit, 
  onDelete, 
  isLast = false 
}: StrategyRowProps) {

  return (
    <div className={`grid grid-cols-4 gap-4 py-4 px-6 border-b border-gray-200 hover:bg-gray-100 transition-colors ${isLast ? 'border-b-0' : ''}`}>
      {/* IME STRATEGIJE */}
      <div className="flex items-center">
        <span className="text-gray-800 text-sm font-medium">{strategy.name}</span>
      </div>

      {/* TASKOVI */}
      <div className="flex items-center justify-center">
        <span className="text-gray-800 text-sm font-medium">{taskCount}</span>
      </div>

      {/* IZRAZ */}
      <div className="flex items-center">
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
          {expression}
        </span>
      </div>

      {/* AKCIJE */}
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => onEdit(strategy.id)}
            className="w-8 h-8 bg-gray-400 hover:bg-gray-500 rounded flex items-center justify-center transition-colors"
            title="Podešavanja"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
            </svg>
          </button>
          
          {strategy.id !== 1 && (
            <button 
              onClick={() => onDelete(strategy.id)}
              className="w-8 h-8 bg-gray-600 hover:bg-gray-700 rounded flex items-center justify-center transition-colors"
              title="Obriši"
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
