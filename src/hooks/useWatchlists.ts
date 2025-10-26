import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export interface Watchlist {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface WatchlistItem {
  id: string;
  watchlist_id: string;
  user_id: string;
  symbol: string;
  name: string | null;
  added_at: string;
}

export const useWatchlists = () => {
  const { user } = useAuth();
  const [watchlists, setWatchlists] = useState<Watchlist[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWatchlists = async () => {
    if (!user) {
      setWatchlists([]);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('watchlists')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setWatchlists(data || []);
    } catch (error) {
      console.error('Error fetching watchlists:', error);
      toast.error('Failed to load watchlists');
    } finally {
      setLoading(false);
    }
  };

  const createWatchlist = async (name: string, description?: string) => {
    if (!user) {
      toast.error('Please sign in to create watchlists');
      return;
    }

    try {
      const { data, error } = await supabase
        .from('watchlists')
        .insert({
          user_id: user.id,
          name,
          description
        })
        .select()
        .single();

      if (error) throw error;
      
      toast.success(`Watchlist "${name}" created`);
      fetchWatchlists();
      return data;
    } catch (error) {
      console.error('Error creating watchlist:', error);
      toast.error('Failed to create watchlist');
    }
  };

  const deleteWatchlist = async (watchlistId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('watchlists')
        .delete()
        .eq('id', watchlistId)
        .eq('user_id', user.id);

      if (error) throw error;
      
      toast.success('Watchlist deleted');
      fetchWatchlists();
    } catch (error) {
      console.error('Error deleting watchlist:', error);
      toast.error('Failed to delete watchlist');
    }
  };

  const getWatchlistItems = async (watchlistId: string) => {
    if (!user) return [];

    try {
      const { data, error } = await supabase
        .from('watchlist_items')
        .select('*')
        .eq('watchlist_id', watchlistId)
        .eq('user_id', user.id)
        .order('added_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching watchlist items:', error);
      toast.error('Failed to load watchlist items');
      return [];
    }
  };

  const addToWatchlist = async (watchlistId: string, symbol: string, name?: string) => {
    if (!user) {
      toast.error('Please sign in to add items to watchlist');
      return;
    }

    try {
      const { error } = await supabase
        .from('watchlist_items')
        .insert({
          watchlist_id: watchlistId,
          user_id: user.id,
          symbol,
          name
        });

      if (error) throw error;
      
      toast.success(`${symbol} added to watchlist`);
    } catch (error: any) {
      if (error.code === '23505') {
        toast.error('Stock already in this watchlist');
      } else {
        console.error('Error adding to watchlist:', error);
        toast.error('Failed to add to watchlist');
      }
    }
  };

  const removeFromWatchlist = async (watchlistId: string, symbol: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('watchlist_items')
        .delete()
        .eq('watchlist_id', watchlistId)
        .eq('user_id', user.id)
        .eq('symbol', symbol);

      if (error) throw error;
      
      toast.success(`${symbol} removed from watchlist`);
    } catch (error) {
      console.error('Error removing from watchlist:', error);
      toast.error('Failed to remove from watchlist');
    }
  };

  useEffect(() => {
    fetchWatchlists();
  }, [user]);

  return {
    watchlists,
    loading,
    createWatchlist,
    deleteWatchlist,
    getWatchlistItems,
    addToWatchlist,
    removeFromWatchlist,
    refetch: fetchWatchlists
  };
};