'use client';

import React from 'react';
import { useCryptoData } from '@/hooks/useCryptoData';
import { useCryptoStore } from '@/store/cryptoStore';
import { CRYPTO_CONSTANTS } from '@/constants';
import ErrorBoundary from '@/components/ErrorBoundary';
import StatsSummary from '@/components/StatsSummary';
import ChartControls from '@/components/ChartControls';
import CryptoChart from '@/components/CryptoChart';

export default function Home() {
  const { data, isLoading, error, refetch, totalCount } = useCryptoData();
  const { chartData } = useCryptoStore();

  return (
    <ErrorBoundary>
      <div className='min-h-screen bg-gray-50'>
        <header className='bg-white shadow-sm border-b border-gray-200'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='flex justify-between items-center py-6'>
              <div>
                <h1 className='text-3xl font-bold text-gray-900'>
                  Cryptocurrency Performance Dashboard
                </h1>
                <p className='mt-2 text-sm text-gray-600'>
                  Real-time performance analysis of {totalCount.toLocaleString()} cryptocurrencies
                </p>
              </div>
              <div className='flex items-center space-x-4'>
                <div className='text-sm text-gray-500'>
                  {isLoading ? 'Loading...' : `${totalCount.toLocaleString()} coins loaded`}
                </div>
                {error && (
                  <button
                    onClick={refetch}
                    className='inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500'
                  >
                    Retry
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
          {error && (
            <div className='mb-6 bg-red-50 border border-red-200 rounded-lg p-4'>
              <div className='flex'>
                <div className='flex-shrink-0'>
                  <svg className='h-5 w-5 text-red-400' viewBox='0 0 20 20' fill='currentColor'>
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z'
                      clipRule='evenodd'
                    />
                  </svg>
                </div>
                <div className='ml-3'>
                  <h3 className='text-sm font-medium text-red-800'>Error loading data</h3>
                  <div className='mt-2 text-sm text-red-700'>
                    <p>{error}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!isLoading && !error && data.length > 0 && <StatsSummary />}

          {!isLoading && !error && data.length > 0 && <ChartControls />}

          <div className='mb-8'>
            <CryptoChart />
          </div>

          {!isLoading && !error && data.length > 0 && (
            <div className='bg-white rounded-lg shadow-lg p-6'>
              <h3 className='text-lg font-semibold text-gray-800 mb-4'>Data Information</h3>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600'>
                <div>
                  <span className='font-medium'>Total Records:</span> {totalCount.toLocaleString()}
                </div>
                <div>
                  <span className='font-medium'>Chart Data Points:</span> {chartData.length}
                </div>
                <div>
                  <span className='font-medium'>Data Source:</span> Simulated API (
                  {CRYPTO_CONSTANTS.TOTAL_RECORDS}
                  cryptocurrencies)
                </div>
              </div>
              <div className='mt-4 p-4 bg-blue-50 rounded-lg'>
                <div className='flex items-start'>
                  <div className='flex-shrink-0'>
                    <svg className='h-5 w-5 text-blue-400' viewBox='0 0 20 20' fill='currentColor'>
                      <path
                        fillRule='evenodd'
                        d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z'
                        clipRule='evenodd'
                      />
                    </svg>
                  </div>
                  <div className='ml-3'>
                    <h4 className='text-sm font-medium text-blue-800'>Performance Notes</h4>
                    <div className='mt-2 text-sm text-blue-700'>
                      <p>
                        This dashboard efficiently fetches and processes{' '}
                        {CRYPTO_CONSTANTS.TOTAL_RECORDS} cryptocurrency records using controlled
                        concurrency. The chart displays top performers with remaining data
                        aggregated into an &quot;Others&quot; category for optimal visualization.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </ErrorBoundary>
  );
}
