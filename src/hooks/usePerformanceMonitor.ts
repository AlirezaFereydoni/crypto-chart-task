import { useEffect, useRef } from 'react';

// Performance metrics interface for future use
// interface PerformanceMetrics {
//   renderTime: number;
//   dataLoadTime: number;
//   chartUpdateTime: number;
// }

export const usePerformanceMonitor = (componentName: string) => {
  const renderStartTime = useRef<number>(0);
  const dataLoadStartTime = useRef<number>(0);
  const chartUpdateStartTime = useRef<number>(0);

  useEffect(() => {
    renderStartTime.current = performance.now();

    return () => {
      const renderTime = performance.now() - renderStartTime.current;
      if (renderTime > 16) {
        console.warn(`${componentName} render took ${renderTime.toFixed(2)}ms`);
      }
    };
  });

  const startDataLoad = () => {
    dataLoadStartTime.current = performance.now();
  };

  const endDataLoad = () => {
    const dataLoadTime = performance.now() - dataLoadStartTime.current;
    console.log(`${componentName} data load took ${dataLoadTime.toFixed(2)}ms`);
  };

  const startChartUpdate = () => {
    chartUpdateStartTime.current = performance.now();
  };

  const endChartUpdate = () => {
    const chartUpdateTime = performance.now() - chartUpdateStartTime.current;
    if (chartUpdateTime > 50) {
      console.warn(`${componentName} chart update took ${chartUpdateTime.toFixed(2)}ms`);
    }
  };

  return {
    startDataLoad,
    endDataLoad,
    startChartUpdate,
    endChartUpdate,
  };
};
