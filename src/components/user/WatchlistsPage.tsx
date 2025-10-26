import { useState } from 'react';
import { useWatchlists, type WatchlistItem } from '@/hooks/useWatchlists';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { RefreshCw, Plus, Eye, Trash2 } from 'lucide-react';
import { StockCard } from '@/components/dashboard/StockCard';

export const WatchlistsPage = () => {
  const { watchlists, loading, createWatchlist, deleteWatchlist, getWatchlistItems, refetch } = useWatchlists();
  const [newWatchlistName, setNewWatchlistName] = useState('');
  const [newWatchlistDescription, setNewWatchlistDescription] = useState('');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedWatchlistItems, setSelectedWatchlistItems] = useState<WatchlistItem[]>([]);
  const [viewingWatchlistId, setViewingWatchlistId] = useState<string | null>(null);

  const handleCreateWatchlist = async () => {
    if (!newWatchlistName.trim()) return;
    
    await createWatchlist(newWatchlistName, newWatchlistDescription);
    setNewWatchlistName('');
    setNewWatchlistDescription('');
    setIsCreateDialogOpen(false);
  };

  const handleViewWatchlist = async (watchlistId: string) => {
    const items = await getWatchlistItems(watchlistId);
    setSelectedWatchlistItems(items);
    setViewingWatchlistId(watchlistId);
  };

  if (viewingWatchlistId) {
    const watchlist = watchlists.find(w => w.id === viewingWatchlistId);
    return (
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <Button variant="ghost" onClick={() => setViewingWatchlistId(null)}>
              ← Back to Watchlists
            </Button>
            <h1 className="text-2xl font-bold mt-2">{watchlist?.name}</h1>
            {watchlist?.description && (
              <p className="text-muted-foreground">{watchlist.description}</p>
            )}
          </div>
        </div>

        {selectedWatchlistItems.length === 0 ? (
          <div className="text-center py-12">
            <Eye className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Watchlist is empty</h3>
            <p className="text-muted-foreground">
              Add stocks to this watchlist from the main dashboard
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedWatchlistItems.map((item) => (
            <StockCard
              key={item.id}
              stock={{
                id: item.symbol,
                symbol: item.symbol,
                name: item.name || item.symbol,
                price: 100.00,
                change: 0,
                changePercent: 0,
                volume: 1000000,
                marketCap: '1.0B',
                pe: 15.5,
                dividend: 2.5,
                sentiment: 50,
                sector: 'Technology',
                description: 'Stock from watchlist'
              }}
              onClick={() => {}}
            />
            ))}
          </div>
        )}
      </div>
    );
  }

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
          <Eye className="h-6 w-6 text-blue-500" />
          <h1 className="text-2xl font-bold">My Watchlists</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={refetch}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Watchlist
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Watchlist</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={newWatchlistName}
                    onChange={(e) => setNewWatchlistName(e.target.value)}
                    placeholder="Enter watchlist name"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description (optional)</Label>
                  <Textarea
                    id="description"
                    value={newWatchlistDescription}
                    onChange={(e) => setNewWatchlistDescription(e.target.value)}
                    placeholder="Enter watchlist description"
                  />
                </div>
                <Button onClick={handleCreateWatchlist} className="w-full">
                  Create Watchlist
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {watchlists.length === 0 ? (
        <div className="text-center py-12">
          <Eye className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No watchlists yet</h3>
          <p className="text-muted-foreground mb-4">
            Create your first watchlist to organize stocks you want to monitor
          </p>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Watchlist
              </Button>
            </DialogTrigger>
          </Dialog>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {watchlists.map((watchlist) => (
            <Card key={watchlist.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {watchlist.name}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteWatchlist(watchlist.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardTitle>
                {watchlist.description && (
                  <CardDescription>{watchlist.description}</CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => handleViewWatchlist(watchlist.id)}
                  className="w-full"
                  variant="outline"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View Watchlist
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};