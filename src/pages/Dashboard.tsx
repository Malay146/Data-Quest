import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { StockGrid } from "@/components/dashboard/StockGrid";
import StockDetail from "@/components/dashboard/StockDetail";
import { ChatBot } from "@/components/dashboard/ChatBot";
import { FavoritesPage } from "@/components/user/FavoritesPage";
import { WatchlistsPage } from "@/components/user/WatchlistsPage";
import { ProfilePage } from "@/components/user/ProfilePage";
import { SettingsPage } from "@/components/user/SettingsPage";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export interface Stock {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: string;
  pe: number;
  dividend: number;
  sector: string;
  description: string;
  sentiment: number;
}

const Dashboard = () => {
  const { user, loading } = useAuth();
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentView, setCurrentView] = useState("stocks");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case "favorites":
        return <FavoritesPage />;
      case "watchlist":
        return <WatchlistsPage />;
      case "profile":
        return <ProfilePage />;
      case "settings":
        return <SettingsPage />;
      default:
        return (
          <div className="flex-1 p-6">
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search stocks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 max-w-md"
                />
              </div>
            </div>
            
            {selectedStock ? (
              <StockDetail 
                stock={selectedStock} 
                onBack={() => setSelectedStock(null)} 
              />
            ) : (
              <StockGrid 
                onStockSelect={setSelectedStock}
                searchTerm={searchTerm}
                selectedCategory={selectedCategory}
              />
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar 
        selectedCategory={selectedCategory} 
        onCategoryChange={setSelectedCategory}
        currentView={currentView}
        onViewChange={setCurrentView}
      />
      
      <div className="flex-1 flex flex-col">
        {renderCurrentView()}
      </div>

      <ChatBot />
    </div>
  );
};

export default Dashboard;