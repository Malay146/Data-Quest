const MARKETAUX_API_TOKEN = 'dSd9HabQFtQ8O40so3NXVvRikwJNMLbNFXE5bA8U';
const BASE_URL = 'https://api.marketaux.com/v1';

export interface NewsArticle {
  uuid: string;
  title: string;
  description: string;
  snippet: string;
  url: string;
  image_url: string;
  language: string;
  published_at: string;
  source: string;
  relevance_score: number;
  entities: Array<{
    symbol: string;
    name: string;
    exchange: string;
    industry: string;
    match_score: number;
    sentiment_score: number;
  }>;
  similar: string[];
}

export interface NewsResponse {
  data: NewsArticle[];
  meta: {
    found: number;
    returned: number;
    limit: number;
    page: number;
  };
}

class MarketAuxService {
  private async fetchWithErrorHandling(url: string): Promise<NewsResponse> {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('MarketAux API Error:', error);
      throw error;
    }
  }

  async getNews(symbols: string[], limit: number = 10): Promise<NewsResponse> {
    const symbolsParam = symbols.join(',');
    const url = `${BASE_URL}/news/all?symbols=${symbolsParam}&filter_entities=true&language=en&limit=${limit}&api_token=${MARKETAUX_API_TOKEN}`;
    return this.fetchWithErrorHandling(url);
  }

  async getNewsForSymbol(symbol: string, limit: number = 5): Promise<NewsResponse> {
    return this.getNews([symbol], limit);
  }
}

export const marketAuxService = new MarketAuxService();