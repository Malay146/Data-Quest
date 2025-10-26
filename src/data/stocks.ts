import { Stock } from "@/pages/Dashboard";

export const stocksData: Stock[] = [
  {
    id: "1",
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 189.95,
    change: 2.45,
    changePercent: 1.31,
    volume: 45123000,
    marketCap: "2.95T",
    pe: 29.8,
    dividend: 0.96,
    sector: "Technology",
    description: "Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide. The company serves consumers, and small and mid-sized businesses; and the education, enterprise, and government markets.",
    sentiment: 75
  },
  {
    id: "2", 
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    price: 141.80,
    change: -1.20,
    changePercent: -0.84,
    volume: 28456000,
    marketCap: "1.78T",
    pe: 26.4,
    dividend: 0,
    sector: "Technology",
    description: "Alphabet Inc. provides various products and platforms in the United States, Europe, the Middle East, Africa, the Asia-Pacific, Canada, and Latin America. It operates through Google Services, Google Cloud, and Other Bets segments.",
    sentiment: 65
  },
  {
    id: "3",
    symbol: "MSFT", 
    name: "Microsoft Corporation",
    price: 415.26,
    change: 5.87,
    changePercent: 1.43,
    volume: 22341000,
    marketCap: "3.08T",
    pe: 34.1,
    dividend: 3.00,
    sector: "Technology",
    description: "Microsoft Corporation develops and supports software, services, devices and solutions worldwide. The company operates in three segments: Productivity and Business Processes, Intelligent Cloud, and More Personal Computing.",
    sentiment: 80
  },
  {
    id: "4",
    symbol: "TSLA",
    name: "Tesla, Inc.",
    price: 248.42,
    change: -8.91,
    changePercent: -3.46,
    volume: 89123000,
    marketCap: "785B",
    pe: 65.2,
    dividend: 0,
    sector: "Automotive",
    description: "Tesla, Inc. designs, develops, manufactures, leases, and sells electric vehicles, and energy generation and storage systems in the United States, China, and internationally.",
    sentiment: 45
  },
  {
    id: "5",
    symbol: "AMZN",
    name: "Amazon.com, Inc.",
    price: 155.89,
    change: 3.21,
    changePercent: 2.10,
    volume: 31567000,
    marketCap: "1.62T",
    pe: 48.7,
    dividend: 0,
    sector: "Consumer Discretionary", 
    description: "Amazon.com, Inc. engages in the retail sale of consumer products and subscriptions in North America and internationally through online and physical stores.",
    sentiment: 70
  },
  {
    id: "6",
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    price: 875.30,
    change: 24.56,
    changePercent: 2.89,
    volume: 67234000,
    marketCap: "2.16T",
    pe: 73.8,
    dividend: 0.16,
    sector: "Technology",
    description: "NVIDIA Corporation provides graphics, and compute and networking solutions in the United States, Taiwan, China, and internationally.",
    sentiment: 85
  },
  {
    id: "7",
    symbol: "META",
    name: "Meta Platforms, Inc.",
    price: 512.58,
    change: 12.34,
    changePercent: 2.47,
    volume: 19876000,
    marketCap: "1.30T",
    pe: 25.1,
    dividend: 2.00,
    sector: "Communication Services",
    description: "Meta Platforms, Inc. develops products that enable people to connect and share with friends and family through mobile devices, personal computers, virtual reality headsets, and wearables worldwide.",
    sentiment: 72
  },
  {
    id: "8",
    symbol: "NFLX",
    name: "Netflix, Inc.",
    price: 641.34,
    change: -7.89,
    changePercent: -1.21,
    volume: 15432000,
    marketCap: "276B",
    pe: 42.3,
    dividend: 0,
    sector: "Communication Services",
    description: "Netflix, Inc. provides entertainment services worldwide. It offers TV series, documentaries, feature films, and mobile games across a wide variety of genres and languages to members in over 190 countries.",
    sentiment: 58
  },
  {
    id: "9",
    symbol: "AMD",
    name: "Advanced Micro Devices, Inc.",
    price: 138.76,
    change: 4.23,
    changePercent: 3.14,
    volume: 42134000,
    marketCap: "224B",
    pe: 182.4,
    dividend: 0,
    sector: "Technology",
    description: "Advanced Micro Devices, Inc. operates as a semiconductor company worldwide. It operates in two segments: Computing and Graphics, and Enterprise, Embedded and Semi-Custom.",
    sentiment: 67
  },
  {
    id: "10",
    symbol: "INTC",
    name: "Intel Corporation",
    price: 42.18,
    change: -1.87,
    changePercent: -4.24,
    volume: 65432000,
    marketCap: "171B",
    pe: 28.4,
    dividend: 1.53,
    sector: "Technology",
    description: "Intel Corporation designs, manufactures, and sells computer products and technologies worldwide.",
    sentiment: 35
  },
  {
    id: "11",
    symbol: "CRM",
    name: "Salesforce, Inc.",
    price: 267.89,
    change: 8.45,
    changePercent: 3.26,
    volume: 18765000,
    marketCap: "264B",
    pe: 45.2,
    dividend: 0,
    sector: "Technology",
    description: "Salesforce, Inc. provides customer relationship management technology that brings companies and customers together worldwide.",
    sentiment: 78
  },
  {
    id: "12",
    symbol: "ORCL",
    name: "Oracle Corporation",
    price: 112.34,
    change: 3.67,
    changePercent: 3.38,
    volume: 23456000,
    marketCap: "312B",
    pe: 32.8,
    dividend: 1.28,
    sector: "Technology",
    description: "Oracle Corporation provides products and services that address enterprise information technology environments worldwide.",
    sentiment: 72
  },
  {
    id: "13",
    symbol: "PYPL",
    name: "PayPal Holdings, Inc.",
    price: 58.92,
    change: -2.14,
    changePercent: -3.51,
    volume: 34567000,
    marketCap: "67B",
    pe: 19.7,
    dividend: 0,
    sector: "Financial Services",
    description: "PayPal Holdings, Inc. operates a technology platform that enables digital payments on behalf of merchants and consumers worldwide.",
    sentiment: 42
  },
  {
    id: "14",
    symbol: "ADBE",
    name: "Adobe Inc.",
    price: 598.45,
    change: 12.87,
    changePercent: 2.20,
    volume: 16789000,
    marketCap: "267B",
    pe: 41.5,
    dividend: 0,
    sector: "Technology",
    description: "Adobe Inc. operates as a diversified software company worldwide. It operates in three segments: Digital Media, Digital Experience, and Publishing and Advertising.",
    sentiment: 74
  },
  {
    id: "15",
    symbol: "SPOT",
    name: "Spotify Technology S.A.",
    price: 234.67,
    change: -5.23,
    changePercent: -2.18,
    volume: 28901000,
    marketCap: "47B",
    pe: 0,
    dividend: 0,
    sector: "Communication Services",
    description: "Spotify Technology S.A., together with its subsidiaries, provides audio streaming services worldwide.",
    sentiment: 48
  },
  {
    id: "16",
    symbol: "SQ",
    name: "Block, Inc.",
    price: 67.89,
    change: 2.34,
    changePercent: 3.57,
    volume: 45678000,
    marketCap: "39B",
    pe: 0,
    dividend: 0,
    sector: "Technology",
    description: "Block, Inc. builds tools to help increase access to the economy. It operates in two segments, Square and Cash App.",
    sentiment: 69
  },
  {
    id: "17",
    symbol: "ZM",
    name: "Zoom Video Communications, Inc.",
    price: 89.12,
    change: -3.45,
    changePercent: -3.73,
    volume: 21345000,
    marketCap: "26B",
    pe: 28.9,
    dividend: 0,
    sector: "Technology",
    description: "Zoom Video Communications, Inc. provides unified communications platform in the Americas, the Asia Pacific, Europe, the Middle East, and Africa.",
    sentiment: 38
  },
  {
    id: "18",
    symbol: "SHOP",
    name: "Shopify Inc.",
    price: 78.56,
    change: 4.12,
    changePercent: 5.54,
    volume: 32109000,
    marketCap: "98B",
    pe: 0,
    dividend: 0,
    sector: "Technology",
    description: "Shopify Inc., a commerce company, provides a commerce platform and services in Canada, the United States, Europe, the Middle East, Africa, the Asia Pacific, and Latin America.",
    sentiment: 81
  },
  {
    id: "19",
    symbol: "UBER",
    name: "Uber Technologies, Inc.",
    price: 56.78,
    change: 1.89,
    changePercent: 3.44,
    volume: 38765000,
    marketCap: "115B",
    pe: 0,
    dividend: 0,
    sector: "Technology",
    description: "Uber Technologies, Inc. develops and operates proprietary technology applications in the United States, Canada, Latin America, Europe, the Middle East, Africa, and the Asia Pacific.",
    sentiment: 66
  },
  {
    id: "20",
    symbol: "COIN",
    name: "Coinbase Global, Inc.",
    price: 98.34,
    change: -4.56,
    changePercent: -4.44,
    volume: 29876000,
    marketCap: "24B",
    pe: 0,
    dividend: 0,
    sector: "Financial Services",
    description: "Coinbase Global, Inc. provides financial infrastructure and technology for the cryptoeconomy in the United States and internationally.",
    sentiment: 32
  }
];

export const getStocksByCategory = (category: string) => {
  switch (category) {
    case "bullish":
      return stocksData.filter(stock => stock.changePercent > 0);
    case "bearish": 
      return stocksData.filter(stock => stock.changePercent < 0);
    case "all":
    default:
      return stocksData;
  }
};

export const searchStocks = (stocks: Stock[], searchTerm: string) => {
  if (!searchTerm) return stocks;
  
  const term = searchTerm.toLowerCase();
  return stocks.filter(stock => 
    stock.symbol.toLowerCase().includes(term) ||
    stock.name.toLowerCase().includes(term) ||
    stock.sector.toLowerCase().includes(term)
  );
};