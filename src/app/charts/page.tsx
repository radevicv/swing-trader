'use client';

import InstrumentSelector from '@/components/ui/InstrumentSelector';
import CandlestickChart from '@/components/ui/CandlestickChart';
import { useInstrumentSelector } from '@/hooks/useInstrumentSelector';
import AuthGuard from '@/components/ui/AuthGuard';

function ChartsPageContent() {
  const { 
    instruments, 
    selectedInstrument, 
    ohlcData,
    loading, 
    error, 
    isRefreshing,
    lastUpdate,
    handleInstrumentChange 
  } = useInstrumentSelector(60); // Ograniči na 60 podataka za bolju performansu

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
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">Charts</h2>
              <p className="text-gray-600 text-sm sm:text-base">Analiza i grafikoni</p>
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className="flex-1 overflow-auto bg-white">
          {/* Instrument Selector */}
          <div className="p-4">
            <InstrumentSelector
              instruments={instruments}
              selectedInstrument={selectedInstrument}
              onInstrumentChange={handleInstrumentChange}
              loading={loading}
            />
          </div>

          {/* Chart Content */}
          <div className="p-4">
            {selectedInstrument ? (
              <CandlestickChart 
                data={ohlcData}
                instrument={selectedInstrument}
                height={500}
                isRefreshing={isRefreshing}
                lastUpdate={lastUpdate}
              />
            ) : (
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="text-center py-12">
                  <div className="text-gray-400 text-lg mb-2">Izaberite instrument</div>
                  <p className="text-gray-500">Da biste videli chart</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChartsPage() {
  return (
    <AuthGuard>
      <ChartsPageContent />
    </AuthGuard>
  );
}
