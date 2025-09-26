'use client';

import { useState } from 'react';

interface NewInstrumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (instrumentData: any) => void;
}

export default function NewInstrumentModal({ isOpen, onClose, onAdd }: NewInstrumentModalProps) {
  const [formData, setFormData] = useState({
    instrumentName: '',
    ibSearch: ''
  });
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Adding new instrument:', formData);
    onAdd(formData);
    onClose();
  };

  const handleClose = () => {
    setFormData({
      instrumentName: '',
      ibSearch: ''
    });
    setIsExpanded(false);
    setSearchResults([]);
    setIsSearching(false);
    onClose();
  };

  const handleSearch = async () => {
    console.log('Search clicked, ibSearch:', formData.ibSearch);
    if (!formData.ibSearch.trim()) {
      console.log('No search term provided');
      return;
    }
    
    console.log('Starting search...');
    setIsSearching(true);
    try {
      // TODO: Zameniti sa pravim API endpoint-om
      // const response = await fetch('/api/ib-instruments', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ search: formData.ibSearch })
      // });
      // const results = await response.json();
      
      // Mock podaci za sada
      const mockResults = [
        { id: 1, name: 'Apple Inc.', symbol: 'AAPL', exchange: 'NASDAQ', conid: 265598 },
        { id: 2, name: 'Microsoft Corporation', symbol: 'MSFT', exchange: 'NASDAQ', conid: 272093 },
        { id: 3, name: 'Google (Alphabet Inc.)', symbol: 'GOOGL', exchange: 'NASDAQ', conid: 151248 }
      ];
      
      setSearchResults(mockResults);
      setIsExpanded(true);
      console.log('Search completed, results:', mockResults);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-opacity-50 backdrop-blur-md flex items-center justify-center z-[9999]"
    >
      <div className={`bg-white rounded-lg shadow-xl w-full mx-4 transition-all duration-300 ${
        isExpanded ? 'max-w-4xl' : 'max-w-xl'
      }`}>
        {/* Header */}
        <div className="bg-gradient-to-r from-[#07617D] to-[#5fb3c9] p-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">Novi instrument</h2>
              <p className="text-white text-sm">Dodaj novi instrument u sistem</p>
            </div>
            <button
              onClick={handleClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Ime instrumenta */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">
              Ime instrumenta
            </label>
            <div className="relative">
              <input
                type="text"
                value={formData.instrumentName}
                onChange={(e) => handleInputChange('instrumentName', e.target.value)}
                placeholder="Unesite ime instrumenta"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent placeholder-gray-400"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Interactive Brokers pretraga */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">
              <div className="flex items-center gap-2">
                <svg className="w-3 h-3 text-[#07617D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Interactive Brokers pretraga
              </div>
            </label>
            <div className="relative">
              <input
                type="text"
                value={formData.ibSearch}
                onChange={(e) => handleInputChange('ibSearch', e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch();
                  }
                }}
                placeholder="Unesite ključnu reč za pretragu"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent placeholder-gray-400"
              />
              <button
                onClick={handleSearch}
                disabled={isSearching || !formData.ibSearch.trim()}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 disabled:opacity-50 disabled:cursor-not-allowed p-1 hover:bg-gray-100 rounded"
                type="button"
              >
                {isSearching ? (
                  <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg className="w-4 h-4 text-gray-400 hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search Results */}
        {isExpanded && searchResults.length > 0 && (
          <div className="px-6 pb-4">
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Rezultati pretrage:</h3>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {searchResults.map((result) => (
                  <div
                    key={result.id}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => {
                      // TODO: Implementiraj selektovanje rezultata
                      console.log('Selected instrument:', result);
                    }}
                  >
                    <div>
                      <div className="font-medium text-sm text-gray-900">{result.name}</div>
                      <div className="text-xs text-gray-500">{result.symbol} • {result.exchange}</div>
                    </div>
                    <div className="text-xs text-gray-400">
                      ID: {result.conid}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Futures Search Section */}
        {isExpanded && searchResults.length > 0 && (
          <div className="px-6 pb-4">
            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <h3 className="text-sm font-medium text-gray-700">Futures pretraga</h3>
              </div>
              
              <button className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition-colors opacity-80">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="font-medium">Pretraži futurse za odabrani instrument</span>
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 rounded-b-lg sticky bottom-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-gray-600 text-xs">Odaberite instrument da nastavite</span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleClose}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Otkaži
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-[#07617D] text-white rounded-lg hover:bg-[#054a5f] transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Dodaj instrument
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
