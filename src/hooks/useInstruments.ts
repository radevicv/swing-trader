import { useState, useEffect } from 'react';
import { Instrument } from '@/types/types';

export const useInstruments = () => {
  const [instruments, setInstruments] = useState<Instrument[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInstruments = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/instruments');
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Unauthorized - please login again');
        }
        throw new Error('Failed to fetch instruments');
      }
      
      const data = await response.json();
      setInstruments(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching instruments:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInstruments();
  }, []);

  const refreshInstruments = () => {
    fetchInstruments();
  };

  return {
    instruments,
    loading,
    error,
    refreshInstruments,
  };
};
