import { useState, useEffect } from 'react';
import { AccountBalance } from '@/types/types';

export const useAccountBalance = () => {
  const [accountBalance, setAccountBalance] = useState<AccountBalance | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAccountBalance = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/account-balance');
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Unauthorized - please login again');
        }
        throw new Error('Failed to fetch account balance');
      }
      
      const data = await response.json();
      setAccountBalance(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching account balance:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountBalance();
  }, []);

  const refreshAccountBalance = () => {
    fetchAccountBalance();
  };

  return {
    accountBalance,
    loading,
    error,
    refreshAccountBalance,
  };
};
