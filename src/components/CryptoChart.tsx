'use client';

import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useCryptoStore } from '@/store/cryptoStore';
import { createChartOption } from '@/utils/chartConfig';

const CryptoChart: React.FC = () => {
  const { chartData, selectedMetric, isLoading } = useCryptoStore();

  const chartOption = useMemo(() => {
    return createChartOption({ chartData, selectedMetric });
  }, [chartData, selectedMetric]);

  if (isLoading) {
    return (
      <div className='flex items-center justify-center h-96 bg-gray-50 rounded-lg'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4'></div>
          <p className='text-gray-600'>Loading cryptocurrency data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='w-full bg-white rounded-lg shadow-lg p-4'>
      <div className='h-96 w-full'>
        <ReactECharts
          option={chartOption}
          style={{ height: '100%', width: '100%' }}
          opts={{ renderer: 'canvas' }}
          notMerge={true}
          lazyUpdate={true}
        />
      </div>
    </div>
  );
};

export default React.memo(CryptoChart);
