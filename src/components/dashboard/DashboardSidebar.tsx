import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, 
  ChevronRight,
  TrendingUp, 
  TrendingDown,
  Star,
  Eye,
  User,
  Settings,
  BarChart3,
  LogOut
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const DashboardSidebar = ({ 
  selectedCategory, 
  onCategoryChange,
  currentView,
  onViewChange 
}: {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  currentView: string;
  onViewChange: (view: string) => void;
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState<{
    display_name: string | null;
    avatar_url: string | null;
  } | null>(null);

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('display_name, avatar_url')
        .eq('user_id', user.id)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  // Listen for profile updates
  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel('profile-changes')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'profiles',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          setProfile(payload.new as any);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const menuItems = [
    {
      title: "Stocks", 
      items: [
        { icon: BarChart3, label: "Today's Stocks", active: true, category: "all", view: "stocks" },
        { icon: TrendingUp, label: "Bullish Stocks", category: "bullish", view: "stocks" },
        { icon: TrendingDown, label: "Bearish Stocks", category: "bearish", view: "stocks" },
      ]
    },
    {
      title: "User",
      items: [
        { icon: Star, label: "Favorites", view: "favorites" },
        { icon: Eye, label: "Watchlist", view: "watchlist" },
        { icon: User, label: "Profile", view: "profile" },
        { icon: Settings, label: "Settings", view: "settings" },
      ]
    }
  ];

  const handleMenuClick = (item: any) => {
    if (item.view) {
      onViewChange(item.view);
      if (item.category) {
        onCategoryChange(item.category);
      }
    }
  };

  return (
    <div className={`${isExpanded ? 'w-64' : 'w-16'} bg-card/50 backdrop-blur-sm border-r border-card-border transition-all duration-300 flex flex-col`}>
      {/* Header */}
      <div className="p-4 border-b border-card-border flex items-center justify-between">
        <div className={`flex items-center space-x-2 ${!isExpanded && 'hidden'}`}>
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center shadow-glow">
            <span className="text-white font-bold text-sm">TT</span>
          </div>
          <span className="font-bold text-lg bg-gradient-primary bg-clip-text text-transparent">
            TickerTracker
          </span>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="h-8 w-8 p-0"
        >
          {isExpanded ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* User Profile Section */}
      {user && (
        <div className="p-4 border-b border-card-border">
          <div className={`flex items-center space-x-3 ${!isExpanded && 'justify-center'}`}>
            <Avatar className="h-8 w-8">
              <AvatarImage src={profile?.avatar_url || user.user_metadata?.avatar_url} />
              <AvatarFallback>
                {profile?.display_name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            {isExpanded && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {profile?.display_name || user.user_metadata?.full_name || user.email?.split('@')[0]}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {user.email}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex-1 p-4 space-y-6">
        {menuItems.map((section) => (
          <div key={section.title}>
            {isExpanded && (
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                {section.title}
              </h3>
            )}
            <div className="space-y-1">
              {section.items.map((item) => (
                <Button
                  key={item.label}
                  variant={(item.view && currentView === item.view) || (item.category && selectedCategory === item.category) ? "secondary" : "ghost"}
                  className={`w-full justify-start ${!isExpanded && 'px-3'}`}
                  size={isExpanded ? "default" : "sm"}
                  onClick={() => handleMenuClick(item)}
                >
                  <item.icon className="h-4 w-4" />
                  {isExpanded && (
                    <span className="ml-3">{item.label}</span>
                  )}
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Sign Out Button */}
      <div className="p-4 border-t border-card-border">
        <Button
          variant="ghost"
          className={`w-full justify-start ${!isExpanded && 'px-3'}`}
          size={isExpanded ? "default" : "sm"}
          onClick={signOut}
        >
          <LogOut className="h-4 w-4" />
          {isExpanded && (
            <span className="ml-3">Sign Out</span>
          )}
        </Button>
      </div>
    </div>
  );
};