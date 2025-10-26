import { TrendingUp, Users, Award, Globe } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">About</span>
            <span className="bg-gradient-primary bg-clip-text text-transparent"> TickerTracker</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're building the future of financial technology, making professional-grade 
            stock analysis accessible to everyone.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground">
              Empowering Smart Investment Decisions
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              TickerTracker combines cutting-edge technology with intuitive design to deliver 
              real-time market insights. Our platform aggregates data from multiple sources, 
              applies advanced analytics, and presents it in an easy-to-understand format.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you're a seasoned trader or just starting your investment journey, 
              our tools help you make informed decisions with confidence.
            </p>
          </div>

          <div className="relative">
            <div className="bg-gradient-card p-8 rounded-2xl border border-card-border shadow-card">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">Advanced Analytics</h4>
                    <p className="text-muted-foreground">Professional-grade market analysis</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">Global Markets</h4>
                    <p className="text-muted-foreground">Track stocks from around the world</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">Community Driven</h4>
                    <p className="text-muted-foreground">Learn from expert traders</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
              50K+
            </div>
            <p className="text-muted-foreground">Active Users</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
              5M+
            </div>
            <p className="text-muted-foreground">Stocks Tracked</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
              99.9%
            </div>
            <p className="text-muted-foreground">Uptime</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
              24/7
            </div>
            <p className="text-muted-foreground">Support</p>
          </div>
        </div>
      </div>
    </section>
  );
};