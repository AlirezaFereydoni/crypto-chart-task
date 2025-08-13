'use client';

import { useEffect, useCallback } from 'react';
import { useCryptoStore } from '@/store/cryptoStore';
import { cryptoService } from '@/services/cryptoService';
import { CRYPTO_CONSTANTS } from '@/constants';

export const useCryptoData = () => {
  const { allData, isLoading, error, setAllData, setLoading, setError, updateChartData } =
    useCryptoStore();

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('Starting to fetch cryptocurrency data...');

      const data = await cryptoService.fetchAllData(
        CRYPTO_CONSTANTS.DEFAULT_CONCURRENCY,
        CRYPTO_CONSTANTS.DEFAULT_DELAY_BETWEEN_BATCHES
      );

      console.log(`Successfully fetched ${data.length} cryptocurrency records`);

      setAllData(data);
      updateChartData();
    } catch (err) {
      console.error('Error fetching cryptocurrency data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch cryptocurrency data');
    } finally {
      setLoading(false);
    }
  }, [setAllData, setLoading, setError, updateChartData]);

  useEffect(() => {
    if (allData.length === 0 && !isLoading && !error) {
      fetchData();
    }
  }, [allData.length, isLoading, error, fetchData]);

  const refetch = useCallback(() => {
    setAllData([]);
    fetchData();
  }, [setAllData, fetchData]);

  return {
    data: allData,
    isLoading,
    error,
    refetch,
    totalCount: allData.length,
  };
};
