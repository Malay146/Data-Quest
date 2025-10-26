import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Heart, Plus, Star } from "lucide-react";
import { Stock } from "@/pages/Dashboard";
import { useFavorites } from "@/hooks/useFavorites";
import { useWatchlists } from "@/hooks/useWatchlists";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface StockCardProps {
  stock: Stock;
  onClick: () => void;
  realTime?: boolean;
}

export const StockCard = ({ stock, onClick, realTime = false }: StockCardProps) => {
  const isPositive = stock.change > 0;
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const { watchlists, addToWatchlist } = useWatchlists();

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavorite(stock.symbol)) {
      removeFromFavorites(stock.symbol);
    } else {
      addToFavorites(stock.symbol, stock.name);
    }
  };

  const handleWatchlistAdd = (e: React.MouseEvent, watchlistId: string) => {
    e.stopPropagation();
    addToWatchlist(watchlistId, stock.symbol, stock.name);
  };

  // Simple mini chart data simulation
  const generateMiniChart = () => {
    const points = [];
    const basePrice = stock.price - stock.change;
    
    for (let i = 0; i < 20; i++) {
      const variation = (Math.random() - 0.5) * (stock.price * 0.02);
      const price = basePrice + (stock.change * i / 20) + variation;
      points.push(price);
    }
    return points;
  };

  const chartPoints = generateMiniChart();
  const maxPrice = Math.max(...chartPoints);
  const minPrice = Math.min(...chartPoints);
  const priceRange = maxPrice - minPrice;

  const createPath = () => {
    return chartPoints
      .map((price, index) => {
        const x = (index / (chartPoints.length - 1)) * 120;
        const y = 40 - ((price - minPrice) / priceRange) * 40;
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ');
  };

  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:shadow-primary/20 border-card-border hover:border-primary/50"
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-bold text-lg text-foreground">{stock.symbol}</h3>
              {realTime && <span className="text-xs text-green-500">● LIVE</span>}
            </div>
            <p className="text-sm text-muted-foreground truncate max-w-[150px]">
              {stock.name}
            </p>
          </div>
          <div className="flex items-center space-x-1">
            <Badge variant="secondary" className="text-xs">{stock.sector}</Badge>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-accent/20"
              onClick={handleFavoriteClick}
            >
              <Heart 
                className={`h-4 w-4 ${
                  isFavorite(stock.symbol) 
                    ? 'fill-destructive text-destructive' 
                    : 'text-muted-foreground hover:text-foreground'
                }`} 
              />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 hover:bg-accent/20"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Plus className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {watchlists.map((watchlist) => (
                  <DropdownMenuItem
                    key={watchlist.id}
                    onClick={(e) => handleWatchlistAdd(e, watchlist.id)}
                    className="flex items-center space-x-2"
                  >
                    <Star className="h-4 w-4" />
                    <span>Add to {watchlist.name}</span>
                  </DropdownMenuItem>
                ))}
                {watchlists.length === 0 && (
                  <DropdownMenuItem disabled>
                    No watchlists created yet
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="mb-4">
          <div className="text-2xl font-bold text-foreground mb-1">
            ${stock.price.toFixed(2)}
          </div>
          <div className={`flex items-center space-x-1 ${
            isPositive ? 'text-green-500' : 'text-red-500'
          }`}>
            {isPositive ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span className="font-medium">
              {isPositive ? '+' : ''}{stock.change.toFixed(2)}
            </span>
            <span className="text-sm">
              ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
            </span>
          </div>
        </div>

        {/* Mini Chart */}
        <div className="h-12 mb-2">
          <svg viewBox="0 0 120 40" className="w-full h-full">
            <path
              d={createPath()}
              stroke={isPositive ? '#10b981' : '#ef4444'}
              strokeWidth="2"
              fill="none"
              className="drop-shadow-sm"
            />
            <defs>
              <linearGradient id={`gradient-${stock.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop 
                  offset="0%" 
                  stopColor={isPositive ? '#10b981' : '#ef4444'} 
                  stopOpacity="0.3"
                />
                <stop 
                  offset="100%" 
                  stopColor={isPositive ? '#10b981' : '#ef4444'} 
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>
            <path
              d={`${createPath()} L 120 40 L 0 40 Z`}
              fill={`url(#gradient-${stock.id})`}
            />
          </svg>
        </div>

        <div className="text-xs text-muted-foreground">
          Vol: {(stock.volume / 1000000).toFixed(1)}M
        </div>
      </CardContent>
    </Card>
  );
};