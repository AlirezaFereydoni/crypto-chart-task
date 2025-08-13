import { create } from 'zustand';
import { IDataDTO, PerformanceMetric, ChartDataPoint } from '@/types/crypto';
import { cryptoService } from '@/services/cryptoService';
import { CRYPTO_CONSTANTS, PERFORMANCE_METRICS } from '@/constants';

interface CryptoState {
  allData: IDataDTO[];
  chartData: ChartDataPoint[];
  isLoading: boolean;
  error: string | null;

  selectedMetric: PerformanceMetric;
  topN: number;

  setAllData: (data: IDataDTO[]) => void;
  setSelectedMetric: (metric: PerformanceMetric) => void;
  setTopN: (n: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  updateChartData: () => void;
}

export const useCryptoStore = create<CryptoState>((set, get) => ({
  allData: [],
  chartData: [],
  isLoading: false,
  error: null,
  selectedMetric: PERFORMANCE_METRICS.PERF_24H,
  topN: CRYPTO_CONSTANTS.DEFAULT_TOP_N,

  setAllData: data => set({ allData: data }),
  setSelectedMetric: metric => {
    set({ selectedMetric: metric });
    get().updateChartData();
  },
  setTopN: n => {
    set({ topN: n });
    get().updateChartData();
  },
  setLoading: loading => set({ isLoading: loading }),
  setError: error => set({ error }),

  updateChartData: () => {
    const { allData, selectedMetric, topN } = get();

    if (allData.length === 0) {
      set({ chartData: [] });
      return;
    }

    const topData = cryptoService.getTopPerformers(allData, selectedMetric, topN);
    const chartData: ChartDataPoint[] = topData.map(item => ({
      name: item.cryptocurrency,
      value: item[selectedMetric],
    }));

    if (allData.length > topN) {
      const aggregatedData = cryptoService.aggregateRemainingData(allData, topN, selectedMetric);
      if (aggregatedData.name) {
        chartData.push(aggregatedData);
      }
    }

    set({ chartData });
  },
}));
