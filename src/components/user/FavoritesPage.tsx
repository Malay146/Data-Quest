import { useFavorites } from '@/hooks/useFavorites';
import { StockCard } from '@/components/dashboard/StockCard';
import { Button } from '@/components/ui/button';
import { RefreshCw, Star } from 'lucide-react';

export const FavoritesPage = () => {
  const { favorites, loading, refetch } = useFavorites();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin">
          <RefreshCw className="h-8 w-8" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Star className="h-6 w-6 text-yellow-500" />
          <h1 className="text-2xl font-bold">My Favorites</h1>
        </div>
        <Button variant="outline" onClick={refetch}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-12">
          <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No favorites yet</h3>
          <p className="text-muted-foreground">
            Add stocks to your favorites to see them here
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favorites.map((favorite) => (
            <StockCard
              key={favorite.id}
              stock={{
                id: favorite.symbol,
                symbol: favorite.symbol,
                name: favorite.name || favorite.symbol,
                price: 100.00, 
                change: 0,
                changePercent: 0,
                volume: 1000000,
                marketCap: '1.0B',
                pe: 15.5,
                dividend: 2.5,
                sentiment: 50,
                sector: 'Technology',
                description: 'Stock from favorites'
              }}
              onClick={() => {}}
            />
          ))}
        </div>
      )}
    </div>
  );
};