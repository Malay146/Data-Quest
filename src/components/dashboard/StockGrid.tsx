import { StockCard } from "./StockCard";
import { useInfiniteStocks } from "@/hooks/useInfiniteStocks";
import { InfiniteScrollContainer } from "./InfiniteScrollContainer";
import { Stock } from "@/pages/Dashboard";
import { Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StockGridProps {
  searchTerm: string;
  selectedCategory: string;
  onStockSelect: (stock: Stock) => void;
}

export const StockGrid = ({ searchTerm, selectedCategory, onStockSelect }: StockGridProps) => {
  const { stocks, loading, initialLoading, error, hasMore, loadMore, refresh, totalDisplayed } = useInfiniteStocks(searchTerm, selectedCategory);

  const getCategoryTitle = () => {
    switch (selectedCategory) {
      case "bullish":
        return "Bullish Stocks";
      case "bearish":
        return "Bearish Stocks";
      default:
        return "Today's Stocks";
    }
  };

  if (initialLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <Loader2 className="h-8 w-8 animate-spin" />
        <div className="text-center">
          <h3 className="font-semibold">Loading Stock Data</h3>
          <p className="text-sm text-muted-foreground">
            Fetching real-time data from multiple sources...
          </p>
        </div>
      </div>
    );
  }

  if (error && stocks.length === 0) {
    return (
      <div className="text-center p-8 space-y-4">
        <div className="text-red-500">
          <h3 className="font-semibold">Error Loading Stock Data</h3>
          <p className="text-sm">{error}</p>
        </div>
        <Button onClick={refresh} variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            {getCategoryTitle()}
            <span className="text-sm text-green-500">● LIVE</span>
            {loading && <Loader2 className="h-5 w-5 animate-spin" />}
          </h1>
          <p className="text-muted-foreground">
            {totalDisplayed} stocks loaded • Real-time data • Scroll for more
          </p>
        </div>
        <Button onClick={refresh} variant="outline" size="sm" disabled={loading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh All
        </Button>
      </div>
      
      {stocks.length === 0 ? (
        <div className="text-center p-8">
          <p className="text-muted-foreground">No stocks found matching your criteria.</p>
        </div>
      ) : (
        <InfiniteScrollContainer
          loading={loading}
          hasMore={hasMore}
          onLoadMore={loadMore}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {stocks.map((stock) => (
              <StockCard 
                key={stock.id} 
                stock={stock}
                onClick={() => onStockSelect(stock)}
                realTime={true}
              />
            ))}
          </div>
        </InfiniteScrollContainer>
      )}
    </div>
  );
};