import { PerformanceMetric, ChartDataPoint } from '@/types/crypto';
import { CHART_COLORS } from '@/constants';

export interface ChartConfigOptions {
  chartData: ChartDataPoint[];
  selectedMetric: PerformanceMetric;
}

export const getMetricLabel = (metric: PerformanceMetric): string => {
  switch (metric) {
    case 'perf_24h':
      return '24h Performance (%)';
    case 'perf_7d':
      return '7d Performance (%)';
    case 'perf_30d':
      return '30d Performance (%)';
    case 'perf_90d':
      return '90d Performance (%)';
    default:
      return 'Performance (%)';
  }
};

export const getMetricShortLabel = (metric: PerformanceMetric): string => {
  switch (metric) {
    case 'perf_24h':
      return '24h';
    case 'perf_7d':
      return '7d';
    case 'perf_30d':
      return '30d';
    case 'perf_90d':
      return '90d';
    default:
      return '';
  }
};

export const createChartOption = ({ chartData, selectedMetric }: ChartConfigOptions) => {
  if (chartData.length === 0) {
    return {
      title: {
        text: 'No data available',
        left: 'center',
        top: 'center',
        textStyle: {
          color: '#666',
          fontSize: 16,
        },
      },
    };
  }

  return {
    title: {
      text: `Top Cryptocurrencies by ${getMetricLabel(selectedMetric).split(' ')[0]} Performance`,
      left: 'center',
      top: 10,
      textStyle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
      },
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
      formatter: (
        params: Array<{ name: string; value: number; itemStyle?: { color: string } }>
      ) => {
        const data = params[0];
        return `
          <div class="tooltip-content">
            <div><strong>${data.name}</strong></div>
            <div>${getMetricLabel(selectedMetric)}: <span style="color: ${
          data.value >= 0 ? CHART_COLORS.SUCCESS : CHART_COLORS.ERROR
        }">${data.value}%</span></div>
          </div>
        `;
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '15%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: chartData.map(item => item.name),
      axisLabel: {
        rotate: 45,
        fontSize: 10,
        interval: 0,
        formatter: (value: string) => {
          if (value.length > 15) {
            return value.substring(0, 12) + '...';
          }
          return value;
        },
      },
      axisTick: {
        alignWithLabel: true,
      },
    },
    yAxis: {
      type: 'value',
      name: getMetricLabel(selectedMetric),
      nameLocation: 'middle',
      nameGap: 40,
      axisLabel: {
        formatter: '{value}%',
      },
    },
    series: [
      {
        name: 'Performance',
        type: 'bar',
        data: chartData.map(item => ({
          value: item.value,
          itemStyle: {
            color: item.value >= 0 ? CHART_COLORS.SUCCESS : CHART_COLORS.ERROR,
          },
        })),
        barWidth: '60%',
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
    dataZoom: [
      {
        type: 'slider',
        show: true,
        xAxisIndex: [0],
        start: 0,
        end: 100,
        bottom: 10,
      },
      {
        type: 'inside',
        xAxisIndex: [0],
        start: 0,
        end: 100,
      },
    ],
  };
};
