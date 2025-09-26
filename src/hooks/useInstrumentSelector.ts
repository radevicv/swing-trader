import { useState, useEffect, useCallback } from 'react';
import { Instrument } from '@/types/types';
import { useInstruments } from './useInstruments';
import { generateMockOHLCData, addNewOHLCData, OHLCData } from '@/lib/mockData';

export const useInstrumentSelector = (maxDataPoints: number = 100) => {
  const { instruments, loading, error } = useInstruments();
  const [selectedInstrument, setSelectedInstrument] = useState<Instrument | null>(null);
  const [ohlcData, setOHLCData] = useState<OHLCData[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  // Automatski selektuj prvi instrument kada se učitaju
  useEffect(() => {
    if (instruments.length > 0 && !selectedInstrument) {
      setSelectedInstrument(instruments[0]);
    }
  }, [instruments, selectedInstrument]);

  // Generiši mock podatke kada se promeni instrument
  useEffect(() => {
    if (selectedInstrument) {
      const mockData = generateMockOHLCData(selectedInstrument, maxDataPoints);
      setOHLCData(mockData);
      setLastUpdate(new Date());
    }
  }, [selectedInstrument, maxDataPoints]);

  // Real-time refresh funkcija
  const refreshData = useCallback(() => {
    if (selectedInstrument && ohlcData.length > 0) {
      setIsRefreshing(true);
      
      // Simuliši malu pauzu za realističnost
      setTimeout(() => {
        const newData = addNewOHLCData(ohlcData, selectedInstrument, maxDataPoints);
        setOHLCData(newData);
        setLastUpdate(new Date());
        setIsRefreshing(false);
      }, 100);
    }
  }, [selectedInstrument, ohlcData, maxDataPoints]);

  // Real-time refresh svakih 10 sekundi
  useEffect(() => {
    if (selectedInstrument && ohlcData.length > 0) {
      const interval = setInterval(refreshData, 10000); // 10 sekundi
      
      return () => clearInterval(interval);
    }
  }, [selectedInstrument, ohlcData, refreshData]);

  const handleInstrumentChange = (instrument: Instrument) => {
    setSelectedInstrument(instrument);
  };

  return {
    instruments,
    selectedInstrument,
    ohlcData,
    loading,
    error,
    isRefreshing,
    lastUpdate,
    handleInstrumentChange,
    refreshData
  };
};
