'use client';

import { Instrument } from '@/types/types';

interface InstrumentSelectorProps {
  instruments: Instrument[];
  selectedInstrument: Instrument | null;
  onInstrumentChange: (instrument: Instrument) => void;
  loading?: boolean;
}

export default function InstrumentSelector({
  instruments,
  selectedInstrument,
  onInstrumentChange,
  loading = false
}: InstrumentSelectorProps) {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const instrumentId = parseInt(event.target.value);
    const instrument = instruments.find(inst => inst.id === instrumentId);
    if (instrument) {
      onInstrumentChange(instrument);
    }
  };

  if (loading) {
    return (
      <div className="w-full max-w-xs">
        <div className="bg-gray-100 rounded-lg p-3 animate-pulse">
          <div className="h-4 bg-gray-300 rounded w-3/4"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xs">
      <label htmlFor="instrument-select" className="block text-sm font-medium text-gray-700 mb-2">
        Izaberite instrument
      </label>
      <select
        id="instrument-select"
        value={selectedInstrument?.id || ''}
        onChange={handleChange}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#07617D] focus:border-[#07617D] transition-colors duration-200 bg-white text-gray-900"
      >
        <option value="" disabled>
          {instruments.length === 0 ? 'Nema instrumenata' : 'Izaberite instrument'}
        </option>
        {instruments.map((instrument) => (
          <option key={instrument.id} value={instrument.id}>
            {instrument.name} ({instrument.ibName})
          </option>
        ))}
      </select>
    </div>
  );
}
