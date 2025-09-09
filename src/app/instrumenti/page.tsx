'use client';

import { useState } from 'react';
import { Instrument } from '@/types/types';
import InstrumentRow from '@/components/ui/InstrumentRow';
import InstrumentCard from '@/components/ui/InstrumentCard';
import { useInstruments } from '@/hooks/useInstruments';

export default function InstrumentiPage() {
  const { instruments, loading, error, refreshInstruments } = useInstruments();

  const handleNewInstrument = () => {
    console.log('Novi instrument');
  };

  const handleDeleteInstrument = (instrumentId: number) => {
    console.log('Delete instrument:', instrumentId);
    // TODO: Implement delete API call
    // After successful delete, call refreshInstruments()
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#07617D] mx-auto mb-4"></div>
          <p className="text-gray-600">Učitavanje instrumenata...</p>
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
            onClick={refreshInstruments}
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
      <div className="p-4 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Instrumenti</h2>
            <p className="text-gray-600 mt-1">Podaci o kreiranim instrumentima</p>
          </div>
          <button 
            onClick={handleNewInstrument}
            className="bg-[#07617D] hover:bg-[#054a5f] text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="font-medium">Novi instrument</span>
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden lg:block">
            {/* Table Header */}
            <div className="grid grid-cols-3 gap-4 py-4 px-6 bg-gray-100 border-b border-gray-200">
              <div className="text-gray-700 text-sm font-semibold">IME INSTRUMENTA</div>
              <div className="text-gray-700 text-sm font-semibold">IB NAZIV</div>
              <div className="text-gray-700 text-sm font-semibold"></div>
            </div>

            {/* Table Rows */}
            {instruments.map((instrument, index) => (
              <InstrumentRow
                key={instrument.id}
                instrument={instrument}
                onDelete={handleDeleteInstrument}
                isLast={index === instruments.length - 1}
              />
            ))}
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden">
            {instruments.map((instrument, index) => (
              <InstrumentCard
                key={instrument.id}
                instrument={instrument}
                onDelete={handleDeleteInstrument}
                isLast={index === instruments.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
