'use client';

import React from 'react';
import { useCryptoStore } from '@/store/cryptoStore';
import { PerformanceMetric } from '@/types/crypto';
import { getMetricShortLabel } from '@/utils/chartConfig';

const StatsSummary: React.FC = () => {
  const { allData, selectedMetric } = useCryptoStore();

  const getMetricStats = () => {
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
  };

  const stats = getMetricStats();

  if (!stats) {
    return null;
  }

  const getMetricLabel = (metric: PerformanceMetric): string => {
    return getMetricShortLabel(metric);
  };

  return (
    <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-6'>
      {/* Total Cryptocurrencies */}
      <div className='bg-white rounded-lg shadow-lg p-6 text-center'>
        <div className='text-2xl font-bold text-blue-600 mb-2'>{stats.total.toLocaleString()}</div>
        <div className='text-sm text-gray-600'>Total Cryptocurrencies</div>
      </div>

      {/* Top Performer */}
      <div className='bg-white rounded-lg shadow-lg p-6 text-center'>
        <div className='text-2xl font-bold text-green-600 mb-2'>+{stats.top.toFixed(2)}%</div>
        <div className='text-sm text-gray-600'>
          Best {getMetricLabel(selectedMetric)} Performance
        </div>
      </div>

      {/* Worst Performer */}
      <div className='bg-white rounded-lg shadow-lg p-6 text-center'>
        <div className='text-2xl font-bold text-red-600 mb-2'>{stats.bottom.toFixed(2)}%</div>
        <div className='text-sm text-gray-600'>
          Worst {getMetricLabel(selectedMetric)} Performance
        </div>
      </div>

      {/* Average Performance */}
      <div className='bg-white rounded-lg shadow-lg p-6 text-center'>
        <div
          className={`text-2xl font-bold mb-2 ${
            stats.average >= 0 ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {stats.average >= 0 ? '+' : ''}
          {stats.average.toFixed(2)}%
        </div>
        <div className='text-sm text-gray-600'>
          Average {getMetricLabel(selectedMetric)} Performance
        </div>
      </div>
    </div>
  );
};

export default React.memo(StatsSummary);
