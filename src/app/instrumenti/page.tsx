'use client';

import { useState } from 'react';
import { Instrument } from '@/types/types';
import InstrumentRow from '@/components/ui/InstrumentRow';
import InstrumentCard from '@/components/ui/InstrumentCard';
import NewInstrumentModal from '@/components/ui/NewInstrumentModal';
import { useInstruments } from '@/hooks/useInstruments';
import AuthGuard from '@/components/ui/AuthGuard';

function InstrumentiPageContent() {
  const { instruments, loading, error, refreshInstruments } = useInstruments();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNewInstrument = () => {
    setIsModalOpen(true);
  };

  const handleAddInstrument = (instrumentData: any) => {
    console.log('Adding new instrument:', instrumentData);
    // TODO: Implement API call to create new instrument
    // After successful creation, call refreshInstruments()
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
      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-4 md:p-6 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-medium text-gray-700">Instrumenti</h2>
              <p className="text-gray-600 text-xs">Podaci o kreiranim instrumentima</p>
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
        </div>

        {/* Grid Container */}
        <div className="flex-1 overflow-auto bg-white">
          {/* Grid Header - Desktop Only */}
          <div className="hidden lg:grid grid-cols-4 gap-4 px-4 bg-white border-b border-gray-200" style={{ gap: '1rem 2rem' }}>
            <div className="text-gray-400 text-[10px] font-medium uppercase">IME INSTRUMENTA</div>
            <div className="text-gray-400 text-[10px] font-medium uppercase">IB NAZIV</div>
            <div className="text-gray-400 text-[10px] font-medium uppercase text-right">BERZA</div>
            <div className="text-gray-400 text-[10px] font-medium uppercase text-right">AKCIJE</div>
          </div>

          {/* Instrument Rows */}
          {instruments.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg mb-2">Nema instrumenata</div>
              <p className="text-gray-500">Kreirajte prvi instrument da počnete</p>
            </div>
          ) : (
            instruments.map((instrument, index) => (
              <InstrumentRow
                key={instrument.id}
                instrument={instrument}
                onDelete={handleDeleteInstrument}
                isLast={index === instruments.length - 1}
              />
            ))
          )}
        </div>
      </div>

      {/* New Instrument Modal */}
      <NewInstrumentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddInstrument}
      />
    </div>
  );
}

export default function InstrumentiPage() {
  return (
    <AuthGuard>
      <InstrumentiPageContent />
    </AuthGuard>
  );
}