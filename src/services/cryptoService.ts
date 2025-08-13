import { IDataDTO, IPaginatedData } from '@/types/crypto';
import { CRYPTO_CONSTANTS, CRYPTO_NAMES } from '@/constants';

export interface ICryptoService {
  fetchPaginatedData(page: number, size: number, delayMs?: number): Promise<IPaginatedData>;
  fetchAllData(concurrency?: number, delayBetweenBatches?: number): Promise<IDataDTO[]>;
  getTopPerformers(data: IDataDTO[], metric: string, topN: number): IDataDTO[];
  aggregateRemainingData(
    data: IDataDTO[],
    topN: number,
    metric: string
  ): { name: string; value: number };
}

class CryptoService implements ICryptoService {
  private allData: IDataDTO[] = [];

  constructor() {
    this.initializeData();
  }

  private initializeData(): void {
    this.allData = this.generateAllData();
  }

  private generateAllData(): IDataDTO[] {
    const data: IDataDTO[] = [];

    for (let i = 0; i < CRYPTO_CONSTANTS.TOTAL_RECORDS; i++) {
      const performance = this.generatePerformanceData(i);
      data.push({
        ...performance,
        cryptocurrency: this.generateCryptoName(i),
      });
    }

    return data;
  }

  private generateCryptoName(index: number): string {
    if (index < CRYPTO_CONSTANTS.TOP_NAMES_COUNT) {
      return CRYPTO_NAMES.TOP_NAMES[index] || `Crypto${index + 1}`;
    }

    const prefix = CRYPTO_NAMES.PREFIXES[index % CRYPTO_NAMES.PREFIXES.length];
    const suffix =
      CRYPTO_NAMES.SUFFIXES[
        Math.floor(index / CRYPTO_NAMES.PREFIXES.length) % CRYPTO_NAMES.SUFFIXES.length
      ];
    return `${prefix}${suffix}${index + 1}`;
  }

  private generatePerformanceData(index: number): {
    perf_24h: number;
    perf_7d: number;
    perf_30d: number;
    perf_90d: number;
  } {
    const rankFactor = Math.max(
      CRYPTO_CONSTANTS.RANK_FACTOR_MIN,
      1 - index / CRYPTO_CONSTANTS.TOTAL_RECORDS
    );

    const perf_24h =
      (Math.random() - 0.5) * CRYPTO_CONSTANTS.PERFORMANCE_RANGES.PERF_24H * rankFactor;
    const perf_7d =
      (Math.random() - 0.5) * CRYPTO_CONSTANTS.PERFORMANCE_RANGES.PERF_7D * rankFactor;
    const perf_30d =
      (Math.random() - 0.5) * CRYPTO_CONSTANTS.PERFORMANCE_RANGES.PERF_30D * rankFactor;
    const perf_90d =
      (Math.random() - 0.5) * CRYPTO_CONSTANTS.PERFORMANCE_RANGES.PERF_90D * rankFactor;

    return {
      perf_24h: Number((perf_24h * CRYPTO_CONSTANTS.PERCENTAGE_MULTIPLIER).toFixed(2)),
      perf_7d: Number((perf_7d * CRYPTO_CONSTANTS.PERCENTAGE_MULTIPLIER).toFixed(2)),
      perf_30d: Number((perf_30d * CRYPTO_CONSTANTS.PERCENTAGE_MULTIPLIER).toFixed(2)),
      perf_90d: Number((perf_90d * CRYPTO_CONSTANTS.PERCENTAGE_MULTIPLIER).toFixed(2)),
    };
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async fetchPaginatedData(
    page: number = 1,
    size: number = CRYPTO_CONSTANTS.PAGE_SIZE,
    delayMs: number = CRYPTO_CONSTANTS.DEFAULT_API_DELAY
  ): Promise<IPaginatedData> {
    await this.delay(delayMs);

    const startIndex = (page - 1) * size;
    const endIndex = startIndex + size;
    const items = this.allData.slice(startIndex, endIndex);

    const total = this.allData.length;
    const pages = Math.ceil(total / size);

    return {
      items,
      total,
      page,
      size,
      pages,
      links: {
        first: page > 1 ? '1' : null,
        last: page < pages ? pages.toString() : null,
        self: page.toString(),
        next: page < pages ? (page + 1).toString() : null,
        prev: page > 1 ? (page - 1).toString() : null,
      },
    };
  }

  async fetchAllData(
    concurrency: number = CRYPTO_CONSTANTS.DEFAULT_CONCURRENCY,
    delayBetweenBatches: number = CRYPTO_CONSTANTS.DEFAULT_DELAY_BETWEEN_BATCHES
  ): Promise<IDataDTO[]> {
    const totalPages = Math.ceil(CRYPTO_CONSTANTS.TOTAL_RECORDS / CRYPTO_CONSTANTS.PAGE_SIZE);
    const allData: IDataDTO[] = [];

    for (let i = 0; i < totalPages; i += concurrency) {
      const batch = [];

      for (let j = 0; j < concurrency && i + j < totalPages; j++) {
        batch.push(this.fetchPaginatedData(i + j + 1, CRYPTO_CONSTANTS.PAGE_SIZE));
      }

      const batchResults = await Promise.all(batch);

      for (const result of batchResults) {
        allData.push(...result.items);
      }

      if (i + concurrency < totalPages) {
        await this.delay(delayBetweenBatches);
      }
    }

    return allData;
  }

  getTopPerformers(data: IDataDTO[], metric: string, topN: number): IDataDTO[] {
    return [...data]
      .sort(
        (a, b) => (b[metric as keyof IDataDTO] as number) - (a[metric as keyof IDataDTO] as number)
      )
      .slice(0, topN);
  }

  aggregateRemainingData(
    data: IDataDTO[],
    topN: number,
    metric: string
  ): { name: string; value: number } {
    if (data.length <= topN) {
      return { name: '', value: 0 };
    }

    const remainingData = data.slice(topN);
    const othersValue = remainingData.reduce(
      (sum, item) => sum + (item[metric as keyof IDataDTO] as number),
      0
    );
    const averageOthers = othersValue / remainingData.length;

    return {
      name: `Others (${remainingData.length} coins)`,
      value: Number(averageOthers.toFixed(2)),
    };
  }
}

export const cryptoService = new CryptoService();
