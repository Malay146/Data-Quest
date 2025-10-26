import { Stock } from "@/pages/Dashboard";
import { ArrowLeft, TrendingUp, TrendingDown, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRealTimeStock } from "@/hooks/useRealTimeStock";
import { RealTimeChart } from "./RealTimeChart";
import { useEffect, useState } from "react";
import marketMoodMeter from "@/assets/market-mood-meter.png";

interface StockDetailProps {
  stock: Stock;
  onBack: () => void;
}

// Helper functions for sentiment analysis
const getSentimentLabel = (sentiment: number) => {
  if (sentiment >= 80) return "Extreme Greed";
  if (sentiment >= 60) return "Greed";
  if (sentiment >= 40) return "Neutral";
  if (sentiment >= 20) return "Fear";
  return "Extreme Fear";
};

const getSentimentColor = (sentiment: number) => {
  if (sentiment >= 80) return "text-green-600";
  if (sentiment >= 60) return "text-green-400";
  if (sentiment >= 40) return "text-yellow-500";
  if (sentiment >= 20) return "text-red-400";
  return "text-red-600";
};

const StockDetail = ({ stock, onBack }: StockDetailProps) => {
  const { quote, timeSeries, news, loading, error, refresh } = useRealTimeStock(stock.symbol);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    setLastUpdate(new Date());
  }, [quote]);

  // Use real-time data if available, fallback to static data
  const currentPrice = quote ? parseFloat(quote.close) : stock.price;
  const currentChange = quote ? parseFloat(quote.change) : stock.change;
  const currentChangePercent = quote ? parseFloat(quote.percent_change) : stock.changePercent;
  const isPositive = currentChange >= 0;

  return (
    <div className="p-6">
      {/* Header with Back Button and Refresh */}
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" onClick={onBack} className="mr-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Stocks
        </Button>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </span>
          <Button variant="outline" size="sm" onClick={refresh} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Stock Card */}
        <Card className="p-6 md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center space-x-3">
                <h1 className="text-2xl font-bold">{stock.symbol}</h1>
                <span className="text-sm text-green-500">● LIVE</span>
              </div>
              <p className="text-lg text-muted-foreground">{quote?.name || stock.name}</p>
              <Badge variant="secondary" className="mt-2">{stock.sector}</Badge>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold">${currentPrice.toFixed(2)}</p>
              <div className={`flex items-center ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                {isPositive ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
                <span>
                  {isPositive ? '+' : ''}
                  {currentChange.toFixed(2)} 
                  ({currentChangePercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          </div>
          
          {/* Real-time Chart */}
          <RealTimeChart 
            data={timeSeries} 
            symbol={stock.symbol} 
            className="h-64"
          />
        </Card>

        {/* Fundamentals Card */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Fundamentals</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Market Cap</span>
              <span className="font-medium">{stock.marketCap}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">P/E Ratio</span>
              <span className="font-medium">{stock.pe}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Volume</span>
              <span className="font-medium">{(quote ? parseInt(quote.volume) : stock.volume).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Dividend Yield</span>
              <span className="font-medium">{stock.dividend}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">52W High</span>
              <span className="font-medium">${quote?.fifty_two_week?.high || (stock.price * 1.15).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">52W Low</span>
              <span className="font-medium">${quote?.fifty_two_week?.low || (stock.price * 0.75).toFixed(2)}</span>
            </div>
          </div>
        </Card>

        {/* Market Sentiment Card */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Market Sentiment</h3>
          <div className="text-center">
            <div className="relative inline-block mb-4">
              <img 
                src={marketMoodMeter} 
                alt="Market Mood Meter"
                className="w-32 h-32 mx-auto"
              />
              {/* Sentiment needle indicator */}
              <div 
                className="absolute top-1/2 left-1/2 w-1 h-12 bg-foreground origin-bottom transform -translate-x-1/2 translate-y-4"
                style={{
                  transform: `translate(-50%, 16px) rotate(${(stock.sentiment - 50) * 1.8}deg)`,
                  transformOrigin: '50% 100%'
                }}
              />
            </div>
            <div className="text-2xl font-bold mb-2">{stock.sentiment}/100</div>
            <div className={`font-medium ${getSentimentColor(stock.sentiment)}`}>
              {getSentimentLabel(stock.sentiment)}
            </div>
          </div>
        </Card>

        {/* News & Social Media Card */}
        <Card className="p-6 md:col-span-2">
          <h3 className="text-lg font-semibold mb-4">News & Social Media</h3>
          <div className="space-y-4">
            {news?.data && news.data.length > 0 ? 
              news.data.slice(0, 5).map((article, index) => (
                <div key={article.uuid} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium mb-1">{article.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      {article.description || article.snippet}
                    </p>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-muted-foreground">
                        {new Date(article.published_at).toLocaleDateString()}
                      </span>
                      <Badge variant="secondary" className="text-xs">
                        {article.source}
                      </Badge>
                      {article.entities && article.entities[0]?.sentiment_score && (
                        <Badge 
                          variant={article.entities[0].sentiment_score > 0 ? "default" : "secondary"} 
                          className="text-xs"
                        >
                          {article.entities[0].sentiment_score > 0 ? "Bullish" : "Bearish"}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              )) : 
              [1, 2, 3].map((item) => (
                <div key={item} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium mb-1">Loading news data...</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Fetching latest news and sentiment analysis for {stock.symbol}
                    </p>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-muted-foreground">Real-time</span>
                      <Badge variant="secondary" className="text-xs">MarketAux</Badge>
                    </div>
                  </div>
                </div>
              ))
            }
          </div>
        </Card>
      </div>
    </div>
  );
};

export default StockDetail;