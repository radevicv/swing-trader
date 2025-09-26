'use client';

import { useState } from 'react';
import AuthGuard from '@/components/ui/AuthGuard';

function ArhivaPageContent() {
  const [autoRefresh, setAutoRefresh] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Arhiva</h1>
          </div>
          
          {/* Auto-refresh toggle */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">Auto-refresh:</span>
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                autoRefresh ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  autoRefresh ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
        
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Timeline pozicija</h2>
            <p className="text-gray-600">Hronološki prikaz svih otvorenih i zatvorenih pozicija</p>
          </div>

         
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[400px] flex items-center justify-center">
            <div className="text-center">
              <div className="text-gray-400 text-lg mb-2">Nema pozicija za prikaz</div>
              <p className="text-gray-500 text-sm">Pozicije će se prikazati kada budu dostupne</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ArhivaPage() {
  return (
    <AuthGuard>
      <ArhivaPageContent />
    </AuthGuard>
  );
}
