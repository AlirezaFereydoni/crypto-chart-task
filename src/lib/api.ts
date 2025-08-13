import { IDataDTO, IPaginatedData } from '@/types/crypto';

// Simulate a delay to mimic real API behavior
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Generate realistic cryptocurrency names
const generateCryptoName = (index: number): string => {
  const prefixes = [
    'Bit',
    'Ether',
    'Lite',
    'Ripple',
    'Cardano',
    'Polkadot',
    'Chain',
    'Solana',
    'Avalanche',
    'Polygon',
  ];
  const suffixes = [
    'coin',
    'token',
    'cash',
    'gold',
    'diamond',
    'platinum',
    'silver',
    'bronze',
    'crypto',
    'block',
  ];

  if (index < 100) {
    // Top 100 get more realistic names
    const topNames = [
      'Bitcoin',
      'Ethereum',
      'BNB',
      'Solana',
      'XRP',
      'USDC',
      'USDT',
      'Cardano',
      'Avalanche',
      'Dogecoin',
      'Polkadot',
      'Polygon',
      'Litecoin',
      'Chainlink',
      'Uniswap',
      'Bitcoin Cash',
      'Stellar',
      'Filecoin',
      'TRON',
      'EOS',
      'Monero',
      'Tezos',
      'Cosmos',
      'Algorand',
      'VeChain',
      'IOTA',
      'NEO',
      'Dash',
      'Zcash',
      'Waves',
      'Decred',
      'Qtum',
      'Lisk',
      'NEM',
      'Steem',
      'BitShares',
      'Bytecoin',
      'Siacoin',
      'Stratis',
      'Pivx',
      'Komodo',
      'Ardor',
      'Ark',
      'Lisk',
      'Rise',
      'Shift',
      'Phore',
      'Navcoin',
      'Particl',
      'Pac',
      'Groestlcoin',
      'Vertcoin',
      'Feathercoin',
      'Novacoin',
      'Peercoin',
      'Namecoin',
      'Primecoin',
      'Freicoin',
      'Ixcoin',
      'Terracoin',
      'Devcoin',
      'Coinye',
      'Doge',
      'Litecoin',
      'Auroracoin',
      'Potcoin',
      'Titcoin',
      'Dopecoin',
      'Stablecoin',
      'Utilitycoin',
      'Securitycoin',
      'Paymentcoin',
      'Exchangecoin',
      'Privacycoin',
      'Smartcontractcoin',
      'Governancecoin',
      'Oraclecoin',
      'Interoperabilitycoin',
      'Scalabilitycoin',
      'Sustainabilitycoin',
      'Innovationcoin',
      'Adoptioncoin',
      'Regulationcoin',
      'Compliancecoin',
      'Institutioncoin',
      'Retailcoin',
      'Whalecoin',
      'Minercoin',
      'Validatorcoin',
      'Stakercoin',
    ];
    return topNames[index] || `Crypto${index + 1}`;
  }

  const prefix = prefixes[index % prefixes.length];
  const suffix = suffixes[Math.floor(index / prefixes.length) % suffixes.length];
  return `${prefix}${suffix}${index + 1}`;
};

// Generate realistic performance data
const generatePerformanceData = (
  index: number
): { perf_24h: number; perf_7d: number; perf_30d: number; perf_90d: number } => {
  // Top performers have better performance
  const rankFactor = Math.max(0.1, 1 - index / 5000);

  // Note: volatility calculation available for future use
  // const volatility = 0.1 + (Math.random() * 0.3);

  // 24h performance: -15% to +25%
  const perf_24h = (Math.random() - 0.5) * 0.4 * rankFactor;

  // 7d performance: -30% to +50%
  const perf_7d = (Math.random() - 0.5) * 0.8 * rankFactor;

  // 30d performance: -50% to +100%
  const perf_30d = (Math.random() - 0.5) * 1.5 * rankFactor;

  // 90d performance: -70% to +200%
  const perf_90d = (Math.random() - 0.5) * 2.7 * rankFactor;

  return {
    perf_24h: Number((perf_24h * 100).toFixed(2)),
    perf_7d: Number((perf_7d * 100).toFixed(2)),
    perf_30d: Number((perf_30d * 100).toFixed(2)),
    perf_90d: Number((perf_90d * 100).toFixed(2)),
  };
};

// Generate all data upfront for simulation
const generateAllData = (): IDataDTO[] => {
  const data: IDataDTO[] = [];

  for (let i = 0; i < 5000; i++) {
    const performance = generatePerformanceData(i);
    data.push({
      ...performance,
      cryptocurrency: generateCryptoName(i),
    });
  }

  return data;
};

// Store all data in memory for simulation
const allData = generateAllData();

export const fetchPaginatedData = async (
  page: number = 1,
  size: number = 100,
  delayMs: number = 50 // Simulate network delay
): Promise<IPaginatedData> => {
  // Simulate network delay
  await delay(delayMs);

  const startIndex = (page - 1) * size;
  const endIndex = startIndex + size;
  const items = allData.slice(startIndex, endIndex);

  const total = allData.length;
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
};

// Utility function to get all data efficiently
export const fetchAllData = async (
  concurrency: number = 5,
  delayBetweenBatches: number = 100
): Promise<IDataDTO[]> => {
  const totalPages = Math.ceil(5000 / 100);
  const allData: IDataDTO[] = [];

  // Process pages in batches with controlled concurrency
  for (let i = 0; i < totalPages; i += concurrency) {
    const batch = [];

    // Create batch of promises
    for (let j = 0; j < concurrency && i + j < totalPages; j++) {
      batch.push(fetchPaginatedData(i + j + 1, 100));
    }

    // Wait for batch to complete
    const batchResults = await Promise.all(batch);

    // Collect results
    for (const result of batchResults) {
      allData.push(...result.items);
    }

    // Add delay between batches to avoid overwhelming
    if (i + concurrency < totalPages) {
      await delay(delayBetweenBatches);
    }
  }

  return allData;
};
