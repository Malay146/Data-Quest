import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, Area, AreaChart } from 'recharts';
import { TimeSeriesData } from '@/services/twelveDataService';
import { Card } from '@/components/ui/card';

interface RealTimeChartProps {
  data: TimeSeriesData | null;
  symbol: string;
  className?: string;
  showMini?: boolean;
}

export const RealTimeChart = ({ data, symbol, className, showMini = false }: RealTimeChartProps) => {
  if (!data || !data.values) {
    return (
      <Card className={`p-4 ${className}`}>
        <div className="flex items-center justify-center h-32">
          <p className="text-muted-foreground">Loading chart data...</p>
        </div>
      </Card>
    );
  }

  // Transform data for chart
  const chartData = data.values
    .slice(0, 30)
    .reverse()
    .map((item, index) => ({
      time: new Date(item.datetime).toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      price: parseFloat(item.close),
      high: parseFloat(item.high),
      low: parseFloat(item.low),
      volume: parseInt(item.volume)
    }));

  const isPositive = chartData.length > 1 && 
    chartData[chartData.length - 1].price > chartData[0].price;

  if (showMini) {
    return (
      <div className={`h-16 ${className}`}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line
              type="monotone"
              dataKey="price"
              stroke={isPositive ? "#22c55e" : "#ef4444"}
              strokeWidth={1.5}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <Card className={`p-6 ${className}`}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">{symbol} - Real-time Chart</h3>
        <p className="text-sm text-muted-foreground">Last 30 data points (5min intervals)</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id={`colorPrice-${symbol}`} x1="0" y1="0" x2="0" y2="1">
                <stop 
                  offset="5%" 
                  stopColor={isPositive ? "#22c55e" : "#ef4444"} 
                  stopOpacity={0.3}
                />
                <stop 
                  offset="95%" 
                  stopColor={isPositive ? "#22c55e" : "#ef4444"} 
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
              className="text-muted-foreground"
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
              className="text-muted-foreground"
              domain={['dataMin - 0.5', 'dataMax + 0.5']}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px'
              }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke={isPositive ? "#22c55e" : "#ef4444"}
              fillOpacity={1}
              fill={`url(#colorPrice-${symbol})`}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex justify-between mt-4 text-sm text-muted-foreground">
        <span>Current: ${chartData[chartData.length - 1]?.price?.toFixed(2)}</span>
        <span className={isPositive ? "text-green-500" : "text-red-500"}>
          {isPositive ? "↗" : "↘"} 
          {Math.abs((chartData[chartData.length - 1]?.price - chartData[0]?.price) || 0).toFixed(2)}
        </span>
      </div>
    </Card>
  );
};