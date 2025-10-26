import { useState, useEffect, useMemo } from 'react';
import { twelveDataService } from '@/services/twelveDataService';
import { Stock } from '@/pages/Dashboard';

// Popular stock symbols sorted by relevance (market cap, volume)
const STOCK_SYMBOLS_BY_RELEVANCE = [
  // Mega cap (>$1T)
  'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'META',
  // Large cap ($200B-$1T)
  'TSLA', 'BRK-B', 'UNH', 'JNJ', 'JPM', 'V', 'PG', 'HD', 'CVX', 'MA',
  'ABBV', 'PFE', 'KO', 'AVGO', 'PEP', 'TMO', 'COST', 'MRK', 'DHR', 'VZ',
  // Popular mid/small cap
  'NFLX', 'AMD', 'CRM', 'ORCL', 'ADBE', 'PYPL', 'INTC', 'CMCSA', 'TXN', 'QCOM',
  'AMGN', 'HON', 'UNP', 'IBM', 'SBUX', 'LOW', 'GS', 'SPGI', 'CAT', 'GE',
  'RTX', 'AXP', 'BKNG', 'DE', 'ELV', 'LMT', 'SYK', 'TJX', 'BLK', 'SCHW',
  'AMAT', 'BA', 'MMM', 'ADI', 'C', 'GILD', 'AMT', 'LRCX', 'SLB', 'FIS',
  'ZM', 'SHOP', 'UBER', 'COIN', 'SPOT', 'SQ', 'SNOW', 'PLTR', 'RBLX', 'HOOD'
];

const STOCKS_PER_PAGE = 12;

interface PaginationState {
  currentPage: number;
  totalPages: number;
  totalStocks: number;
}

export const usePaginatedStocks = (searchTerm: string, selectedCategory: string) => {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [allStocks, setAllStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Generate sector data for stocks
  const generateSectorData = (symbol: string): { sector: string; marketCap: string; pe: number; dividend: number } => {
    const sectorMap: { [key: string]: string } = {
      'AAPL': 'Technology', 'MSFT': 'Technology', 'GOOGL': 'Technology', 'AMZN': 'Consumer Discretionary',
      'NVDA': 'Technology', 'META': 'Communication Services', 'TSLA': 'Automotive', 'NFLX': 'Communication Services',
      'AMD': 'Technology', 'CRM': 'Technology', 'ORCL': 'Technology', 'ADBE': 'Technology',
      'PYPL': 'Financial Services', 'INTC': 'Technology', 'ZM': 'Technology', 'SHOP': 'Technology',
      'UBER': 'Technology', 'COIN': 'Financial Services', 'SPOT': 'Communication Services', 'SQ': 'Technology'
    };

    const marketCapMap: { [key: string]: string } = {
      'AAPL': '2.95T', 'MSFT': '3.08T', 'GOOGL': '1.78T', 'AMZN': '1.62T', 'NVDA': '2.16T',
      'META': '1.30T', 'TSLA': '785B', 'NFLX': '276B', 'AMD': '224B', 'CRM': '264B'
    };

    return {
      sector: sectorMap[symbol] || 'Technology',
      marketCap: marketCapMap[symbol] || `${Math.floor(Math.random() * 500 + 50)}B`,
      pe: Math.round(Math.random() * 50 + 10),
      dividend: Math.round(Math.random() * 3 * 100) / 100
    };
  };

  const fetchAllStocks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch in batches to avoid rate limits
      const batchSize = 10;
      const batches = [];
      
      for (let i = 0; i < STOCK_SYMBOLS_BY_RELEVANCE.length; i += batchSize) {
        batches.push(STOCK_SYMBOLS_BY_RELEVANCE.slice(i, i + batchSize));
      }

      const allStockData: Stock[] = [];
      
      for (const batch of batches) {
        try {
          const quotes = await twelveDataService.getBatchQuotes(batch);
          
          const batchData: Stock[] = quotes.map((quote, index) => {
            const symbol = batch[index];
            const change = parseFloat(quote.change || '0');
            const price = parseFloat(quote.close || '100');
            const changePercent = parseFloat(quote.percent_change || '0');
            const extraData = generateSectorData(symbol);
            
            return {
              id: symbol,
              symbol: symbol,
              name: quote.name || symbol,
              price,
              change,
              changePercent,
              volume: parseInt(quote.volume || '1000000'),
              marketCap: extraData.marketCap,
              pe: extraData.pe,
              dividend: extraData.dividend,
              sector: extraData.sector,
              description: `Real-time data for ${quote.name || symbol}`,
              sentiment: Math.round(50 + (changePercent * 2))
            };
          });
          
          allStockData.push(...batchData);
        } catch (batchError) {
          console.error(`Error fetching batch:`, batchError);
          // Continue with next batch if one fails
        }
        
        // Small delay between batches to avoid rate limits
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      
      setAllStocks(allStockData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch stocks');
      console.error('Error fetching all stocks:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filter and paginate stocks
  const { filteredStocks, pagination } = useMemo(() => {
    let filtered = allStocks;

    // Apply category filter
    if (selectedCategory === 'bullish') {
      filtered = filtered.filter(stock => stock.changePercent > 0);
    } else if (selectedCategory === 'bearish') {
      filtered = filtered.filter(stock => stock.changePercent < 0);
    }

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(stock => 
        stock.symbol.toLowerCase().includes(term) ||
        stock.name.toLowerCase().includes(term) ||
        stock.sector.toLowerCase().includes(term)
      );
    }

    // Calculate pagination
    const totalStocks = filtered.length;
    const totalPages = Math.ceil(totalStocks / STOCKS_PER_PAGE);
    const startIndex = (currentPage - 1) * STOCKS_PER_PAGE;
    const endIndex = startIndex + STOCKS_PER_PAGE;
    const paginatedStocks = filtered.slice(startIndex, endIndex);

    return {
      filteredStocks: paginatedStocks,
      pagination: {
        currentPage,
        totalPages,
        totalStocks
      }
    };
  }, [allStocks, searchTerm, selectedCategory, currentPage]);

  // Update displayed stocks
  useEffect(() => {
    setStocks(filteredStocks);
  }, [filteredStocks]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory]);

  // Initial fetch
  useEffect(() => {
    fetchAllStocks();
    
    // Refresh every 5 minutes
    const interval = setInterval(fetchAllStocks, 300000);
    return () => clearInterval(interval);
  }, []);

  return {
    stocks,
    loading,
    error,
    pagination,
    setCurrentPage,
    refresh: fetchAllStocks
  };
};