import { useState, useEffect } from 'react';
import { twelveDataService } from '@/services/twelveDataService';
import { Stock } from '@/pages/Dashboard';

// Popular stock symbols for demo
const POPULAR_SYMBOLS = [
  'AAPL', 'GOOGL', 'MSFT', 'TSLA', 'AMZN', 'NVDA', 'META', 'NFLX',
  'AMD', 'INTC', 'CRM', 'ORCL', 'PYPL', 'ADBE', 'SPOT', 'SQ',
  'ZM', 'SHOP', 'UBER', 'COIN'
];

export const useRealTimeStocks = () => {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStocks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const quotes = await twelveDataService.getBatchQuotes(POPULAR_SYMBOLS);
      
      const stockData: Stock[] = quotes.map((quote, index) => {
        const change = parseFloat(quote.change || '0');
        const price = parseFloat(quote.close || '0');
        const changePercent = parseFloat(quote.percent_change || '0');
        
        // Generate some realistic sector data
        const sectors = ['Technology', 'Financial Services', 'Communication Services', 'Automotive', 'Consumer Discretionary'];
        const sector = sectors[index % sectors.length];
        
        return {
          id: quote.symbol,
          symbol: quote.symbol,
          name: quote.name || quote.symbol,
          price,
          change,
          changePercent,
          volume: parseInt(quote.volume || '0'),
          marketCap: 'N/A',
          pe: Math.round(Math.random() * 50 + 10),
          dividend: Math.round(Math.random() * 3 * 100) / 100,
          sector,
          description: `Real-time data for ${quote.name || quote.symbol}`,
          sentiment: Math.round(50 + (changePercent * 2))
        };
      });
      
      setStocks(stockData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch stocks');
      console.error('Error fetching stocks:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStocks();
    
    // Refresh data every 60 seconds
    const interval = setInterval(fetchStocks, 60000);
    
    return () => clearInterval(interval);
  }, []);

  return {
    stocks,
    loading,
    error,
    refresh: fetchStocks
  };
};