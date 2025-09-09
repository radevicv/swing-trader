'use client';

import { Strategy } from '@/types/types';

interface StrategyCardProps {
  strategy: Strategy;
  expression: string;
  taskCount: number;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  isLast?: boolean;
}

export default function StrategyCard({ 
  strategy, 
  expression,
  taskCount,
  onEdit, 
  onDelete, 
  isLast = false 
}: StrategyCardProps) {

  return (
    <div className={`p-4 border-b border-gray-200 ${isLast ? 'border-b-0' : ''}`}>
      {/* Header sa imenom i akcijama */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-gray-800 font-semibold text-sm">{strategy.name}</h3>
        </div>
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

      {/* Grid sa podacima */}
      <div className="grid grid-cols-2 gap-4">
        {/* Taskovi */}
        <div>
          <span className="text-gray-500 text-xs uppercase font-medium">TASKOVI</span>
          <div className="text-gray-800 font-semibold text-sm mt-1">{taskCount}</div>
        </div>

        {/* Izraz */}
        <div>
          <span className="text-gray-500 text-xs uppercase font-medium">IZRAZ</span>
          <div className="mt-1">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
              {expression}
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
