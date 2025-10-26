import { useState, useEffect } from 'react';
import { twelveDataService, RealTimeQuote, TimeSeriesData } from '@/services/twelveDataService';
import { marketAuxService, NewsResponse } from '@/services/marketAuxService';
import { Stock } from '@/pages/Dashboard';

export const useRealTimeStock = (symbol: string) => {
  const [quote, setQuote] = useState<RealTimeQuote | null>(null);
  const [timeSeries, setTimeSeries] = useState<TimeSeriesData | null>(null);
  const [news, setNews] = useState<NewsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [quoteData, timeSeriesData, newsData] = await Promise.all([
        twelveDataService.getQuote(symbol),
        twelveDataService.getTimeSeries(symbol),
        marketAuxService.getNewsForSymbol(symbol)
      ]);

      setQuote(quoteData);
      setTimeSeries(timeSeriesData);
      setNews(newsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000);
    
    return () => clearInterval(interval);
  }, [symbol]);

  const convertToStock = (): Stock | null => {
    if (!quote) return null;

    const change = parseFloat(quote.change);
    const price = parseFloat(quote.close);
    const changePercent = parseFloat(quote.percent_change);

    return {
      id: symbol,
      symbol: quote.symbol,
      name: quote.name,
      price,
      change,
      changePercent,
      volume: parseInt(quote.volume),
      marketCap: 'N/A', // Not provided by API
      pe: 0, // Not provided by basic quote
      dividend: 0, // Not provided by basic quote
      sector: 'Technology', // Default fallback
      description: `Real-time data for ${quote.name}`,
      sentiment: Math.round(50 + (changePercent * 2)) // Simple sentiment based on change
    };
  };

  return {
    quote,
    timeSeries,
    news,
    stock: convertToStock(),
    loading,
    error,
    refresh: fetchData
  };
};