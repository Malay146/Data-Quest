import { useState, useEffect, useCallback, useRef } from 'react';
import { twelveDataService } from '@/services/twelveDataService';
import { Stock } from '@/pages/Dashboard';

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

export const useInfiniteStocks = (searchTerm: string, selectedCategory: string) => {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const loadingRef = useRef(false);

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

  // Get filtered symbols based on search and category
  const getFilteredSymbols = useCallback(() => {
    let symbols = [...STOCK_SYMBOLS_BY_RELEVANCE];
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      symbols = symbols.filter(symbol => 
        symbol.toLowerCase().includes(term)
      );
    }

    return symbols;
  }, [searchTerm]);

  // Fetch a page of stocks
  const fetchStocksPage = useCallback(async (page: number, append: boolean = false) => {
    if (loadingRef.current) return;
    loadingRef.current = true;

    try {
      setLoading(true);
      setError(null);

      const filteredSymbols = getFilteredSymbols();
      const startIndex = (page - 1) * STOCKS_PER_PAGE;
      const endIndex = Math.min(startIndex + STOCKS_PER_PAGE, filteredSymbols.length);
      const pageSymbols = filteredSymbols.slice(startIndex, endIndex);

      if (pageSymbols.length === 0) {
        setHasMore(false);
        return;
      }

      const quotes = await twelveDataService.getBatchQuotes(pageSymbols);
      
      const stockData: Stock[] = quotes.map((quote, index) => {
        const symbol = pageSymbols[index];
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

      // Apply category filter after fetching
      let filteredStockData = stockData;
      if (selectedCategory === 'bullish') {
        filteredStockData = stockData.filter(stock => stock.changePercent > 0);
      } else if (selectedCategory === 'bearish') {
        filteredStockData = stockData.filter(stock => stock.changePercent < 0);
      }

      if (append) {
        setStocks(prev => [...prev, ...filteredStockData]);
      } else {
        setStocks(filteredStockData);
      }

      // Check if there are more pages
      setHasMore(endIndex < filteredSymbols.length);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch stocks');
      console.error('Error fetching stocks page:', err);
    } finally {
      setLoading(false);
      setInitialLoading(false);
      loadingRef.current = false;
    }
  }, [getFilteredSymbols, selectedCategory]);

  // Load more stocks (for infinite scroll)
  const loadMore = useCallback(() => {
    if (!loading && hasMore && !loadingRef.current) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      fetchStocksPage(nextPage, true);
    }
  }, [loading, hasMore, currentPage, fetchStocksPage]);

  // Reset and fetch initial data when filters change
  const resetAndFetch = useCallback(() => {
    setStocks([]);
    setCurrentPage(1);
    setHasMore(true);
    setInitialLoading(true);
    fetchStocksPage(1, false);
  }, [fetchStocksPage]);

  // Reset when search term or category changes
  useEffect(() => {
    resetAndFetch();
  }, [searchTerm, selectedCategory, resetAndFetch]);

  return {
    stocks,
    loading,
    initialLoading,
    error,
    hasMore,
    loadMore,
    refresh: resetAndFetch,
    totalDisplayed: stocks.length
  };
};