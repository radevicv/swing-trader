'use client';

import { useState } from 'react';

interface NewStrategyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (strategyName: string) => void;
}

export default function NewStrategyModal({ isOpen, onClose, onAdd }: NewStrategyModalProps) {
  const [strategyName, setStrategyName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (strategyName.trim()) {
      onAdd(strategyName.trim());
      setStrategyName('');
      onClose();
    }
  };

  const handleClose = () => {
    setStrategyName('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Blur Background */}
      <div 
        className="absolute inset-0 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-5xl h-[90vh] mx-4 flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Nova strategija</h2>
              <p className="text-gray-600 text-sm mt-1">Kreiraj novu strategiju</p>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="px-6 py-4 flex flex-col flex-grow">
          {/* Strategy Name Input */}
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-medium mb-2 uppercase">
              IME STRATEGIJE
            </label>
            <input
              type="text"
              value={strategyName}
              onChange={(e) => setStrategyName(e.target.value)}
              placeholder="Unesi ime strategije"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent"
              autoFocus
            />
          </div>

          {/* Novi red button */}
          <div className="mb-6">
            <button
              type="button"
              className="px-4 py-2 border border-[#07617D] text-[#07617D] rounded-lg hover:bg-[#07617D] hover:text-white transition-colors"
            >
              Novi red
            </button>
          </div>

          {/* Empty space to push buttons to bottom */}
          <div className="flex-grow" />

          {/* Dodaj button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2 bg-[#07617D] text-white rounded-lg hover:bg-[#054a5f] transition-colors"
            >
              Dodaj
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
