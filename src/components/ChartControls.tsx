'use client';

import React from 'react';
import { useCryptoStore } from '@/store/cryptoStore';
import { PerformanceMetric } from '@/types/crypto';
import { CRYPTO_CONSTANTS, PERFORMANCE_METRICS } from '@/constants';
import { getMetricShortLabel } from '@/utils/chartConfig';

const ChartControls: React.FC = () => {
  const { selectedMetric, topN, setSelectedMetric, setTopN } = useCryptoStore();

  const metrics: { value: PerformanceMetric; label: string; description: string }[] = [
    { value: PERFORMANCE_METRICS.PERF_24H, label: '24h', description: '24 Hour Performance' },
    { value: PERFORMANCE_METRICS.PERF_7D, label: '7d', description: '7 Day Performance' },
    { value: PERFORMANCE_METRICS.PERF_30D, label: '30d', description: '30 Day Performance' },
    { value: PERFORMANCE_METRICS.PERF_90D, label: '90d', description: '90 Day Performance' },
  ];

  const topNOptions = CRYPTO_CONSTANTS.TOP_N_OPTIONS;

  return (
    <div className='bg-white rounded-lg shadow-lg p-6 mb-6'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        <div>
          <h3 className='text-lg font-semibold text-gray-800 mb-4'>Performance Metric</h3>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-2'>
            {metrics.map(metric => (
              <button
                key={metric.value}
                onClick={() => setSelectedMetric(metric.value)}
                className={`
                  px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                  ${
                    selectedMetric === metric.value
                      ? 'bg-blue-600 text-white shadow-md transform scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
                  }
                `}
                title={metric.description}
              >
                {metric.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className='text-lg font-semibold text-gray-800 mb-4'>Display Top</h3>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-2'>
            {topNOptions.map(n => (
              <button
                key={n}
                onClick={() => setTopN(n)}
                className={`
                  px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                  ${
                    topN === n
                      ? 'bg-green-600 text-white shadow-md transform scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
                  }
                `}
              >
                {n} Coins
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className='mt-6 pt-4 border-t border-gray-200'>
        <div className='flex items-center text-sm text-gray-600'>
          <svg className='w-5 h-5 mr-2 text-blue-500' fill='currentColor' viewBox='0 0 20 20'>
            <path
              fillRule='evenodd'
              d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z'
              clipRule='evenodd'
            />
          </svg>
          <span>
            Currently showing top {topN} cryptocurrencies by {getMetricShortLabel(selectedMetric)}{' '}
            performance.
            {topN < CRYPTO_CONSTANTS.TOTAL_RECORDS &&
              ' Remaining cryptocurrencies are grouped into "Others" category.'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ChartControls);
