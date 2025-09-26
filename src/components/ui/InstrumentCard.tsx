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
      <div className="space-y-3">
        <div>
          <div className="text-gray-500 text-xs uppercase font-medium mb-1">IME INSTRUMENTA</div>
          <div className="text-gray-800 font-semibold text-sm">{instrument.name}</div>
        </div>
        <div>
          <div className="text-gray-500 text-xs uppercase font-medium mb-1">IB NAZIV</div>
          <div className="text-gray-800 font-semibold text-sm">{instrument.ibName}</div>
        </div>
        <div>
          <div className="text-gray-500 text-xs uppercase font-medium mb-1">BERZA</div>
          <div className="text-gray-800 font-semibold text-sm">{instrument.exchangeName}</div>
        </div>
        <div className="flex justify-end gap-2">
          <button 
            className="w-6 h-6 text-[#5fb3c9] hover:text-[#4a9fb8] transition-colors"
            title="Kloniraj instrument"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button 
            onClick={() => onDelete(instrument.id)}
            className="w-6 h-6 text-gray-600 hover:text-gray-800 transition-colors"
            title="Obriši instrument"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
