import { Button } from "@/components/ui/button";
import { TrendingUp, BarChart3, Shield, Zap } from "lucide-react";

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center space-y-8">
          {/* Main Hero Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-gradient-card px-4 py-2 rounded-full border border-card-border shadow-card">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm text-muted-foreground">Real-time Market Intelligence</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight">
              <span className="text-foreground">Track</span>
              <span className="bg-gradient-primary bg-clip-text text-transparent"> Stocks</span>
              <br />
              <span className="text-foreground">Like a</span>
              <span className="bg-gradient-primary bg-clip-text text-transparent"> Pro</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Advanced stock tracking platform with real-time data, sentiment analysis, 
              and professional-grade analytics. Make informed decisions with TickerTracker.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="lg" className="w-full sm:w-auto">
              <TrendingUp className="w-5 h-5 mr-2" />
              Start Tracking
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <BarChart3 className="w-5 h-5 mr-2" />
              View Demo
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-5xl mx-auto">
            <div className="bg-gradient-card p-6 rounded-2xl border border-card-border shadow-card hover:shadow-glow transition-all duration-300 group">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Real-time Data</h3>
              <p className="text-muted-foreground">
                Get live stock prices, charts, and market movements with millisecond precision.
              </p>
            </div>

            <div className="bg-gradient-card p-6 rounded-2xl border border-card-border shadow-card hover:shadow-glow transition-all duration-300 group">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Smart Analytics</h3>
              <p className="text-muted-foreground">
                Advanced technical analysis tools and sentiment tracking for better insights.
              </p>
            </div>

            <div className="bg-gradient-card p-6 rounded-2xl border border-card-border shadow-card hover:shadow-glow transition-all duration-300 group">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Secure & Reliable</h3>
              <p className="text-muted-foreground">
                Bank-grade security with 99.9% uptime. Your data is protected and always available.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};