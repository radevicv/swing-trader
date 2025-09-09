import { useState, useEffect } from 'react';
import { Strategy } from '@/types/types';

export const useStrategies = () => {
  const [strategies, setStrategies] = useState<Strategy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStrategies = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/strategies');
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Unauthorized - please login again');
        }
        throw new Error('Failed to fetch strategies');
      }
      
      const data = await response.json();
      setStrategies(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching strategies:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStrategies();
  }, []);

  const refreshStrategies = () => {
    fetchStrategies();
  };

  return {
    strategies,
    loading,
    error,
    refreshStrategies,
  };
};
