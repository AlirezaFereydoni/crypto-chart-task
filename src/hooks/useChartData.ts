import { useMemo } from 'react';
import { useCryptoStore } from '@/store/cryptoStore';
import { cryptoService } from '@/services/cryptoService';

export const useChartData = () => {
  const { allData, selectedMetric, topN } = useCryptoStore();

  const chartData = useMemo(() => {
    if (allData.length === 0) return [];

    const topData = cryptoService.getTopPerformers(allData, selectedMetric, topN);
    const chartData = topData.map(item => ({
      name: item.cryptocurrency,
      value: item[selectedMetric],
    }));

    if (allData.length > topN) {
      const aggregatedData = cryptoService.aggregateRemainingData(allData, topN, selectedMetric);
      if (aggregatedData.name) {
        chartData.push(aggregatedData);
      }
    }

    return chartData;
  }, [allData, selectedMetric, topN]);

  const stats = useMemo(() => {
    if (allData.length === 0) return null;

    const values = allData.map(item => item[selectedMetric]);
    const sortedValues = [...values].sort((a, b) => b - a);

    const topValue = sortedValues[0];
    const bottomValue = sortedValues[sortedValues.length - 1];
    const averageValue = values.reduce((sum, val) => sum + val, 0) / values.length;

    return {
      top: topValue,
      bottom: bottomValue,
      average: averageValue,
      total: allData.length,
    };
  }, [allData, selectedMetric]);

  return {
    chartData,
    stats,
    totalCount: allData.length,
  };
};
