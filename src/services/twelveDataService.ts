const TWELVE_DATA_API_KEY = '6dbef15a8cb246efad455a3dc43743da';
const BASE_URL = 'https://api.twelvedata.com';

export interface RealTimeQuote {
  symbol: string;
  name: string;
  exchange: string;
  currency: string;
  datetime: string;
  timestamp: number;
  open: string;
  high: string;
  low: string;
  close: string;
  volume: string;
  previous_close: string;
  change: string;
  percent_change: string;
  average_volume: string;
  fifty_two_week: {
    low: string;
    high: string;
    low_change: string;
    high_change: string;
    low_change_percent: string;
    high_change_percent: string;
  };
}

export interface TimeSeriesData {
  symbol: string;
  values: Array<{
    datetime: string;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
  }>;
}

class TwelveDataService {
  private async fetchWithErrorHandling(url: string) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  async getQuote(symbol: string): Promise<RealTimeQuote> {
    const url = `${BASE_URL}/quote?symbol=${symbol}&apikey=${TWELVE_DATA_API_KEY}`;
    return this.fetchWithErrorHandling(url);
  }

  async getTimeSeries(symbol: string, interval: string = '5min', outputsize: number = 30): Promise<TimeSeriesData> {
    const url = `${BASE_URL}/time_series?symbol=${symbol}&interval=${interval}&outputsize=${outputsize}&apikey=${TWELVE_DATA_API_KEY}`;
    return this.fetchWithErrorHandling(url);
  }

  async getBatchQuotes(symbols: string[]): Promise<RealTimeQuote[]> {
    const promises = symbols.map(symbol => this.getQuote(symbol));
    return Promise.all(promises);
  }
}

export const twelveDataService = new TwelveDataService();