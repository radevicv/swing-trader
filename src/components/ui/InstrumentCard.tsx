'use client';

import { Instrument } from '@/types/types';

interface InstrumentCardProps {
  instrument: Instrument;
  onDelete: (id: number) => void;
  isLast?: boolean;
}

export default function InstrumentCard({ 
  instrument, 
  onDelete, 
  isLast = false 
}: InstrumentCardProps) {
  return (
    <div className={`p-4 border-b border-gray-200 ${isLast ? 'border-b-0' : ''}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-gray-800 font-semibold text-sm">{instrument.name}</h3>
          <p className="text-gray-500 text-xs mt-1">{instrument.ibName}</p>
        </div>
        <button 
          onClick={() => onDelete(instrument.id)}
          className="w-8 h-8 bg-gray-600 hover:bg-gray-700 rounded flex items-center justify-center transition-colors"
          title="Obriši"
        >
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
