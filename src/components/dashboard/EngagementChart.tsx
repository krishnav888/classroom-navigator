import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useStrategyStats } from '@/hooks/useStrategyStats';
import { Skeleton } from '@/components/ui/skeleton';

const typeLabels: Record<string, string> = {
  'inquiry-based': 'Inquiry',
  'primary-source': 'Primary Sources',
  'collaborative': 'Group Work',
  'literacy': 'Close Reading',
  'writing': 'Writing',
  'visual': 'Visual/Timeline',
  'discussion': 'Discussion',
  'game-based': 'Game-Based',
};

const typeColors: Record<string, string> = {
  'inquiry-based': 'hsl(38, 75%, 50%)',
  'primary-source': 'hsl(220, 45%, 35%)',
  'collaborative': 'hsl(145, 55%, 40%)',
  'literacy': 'hsl(15, 55%, 50%)',
  'writing': 'hsl(38, 65%, 55%)',
  'visual': 'hsl(220, 35%, 50%)',
  'discussion': 'hsl(280, 45%, 50%)',
  'game-based': 'hsl(170, 50%, 45%)',
};

export function EngagementChart() {
  const { data: stats, isLoading } = useStrategyStats();

  const chartData = stats?.map((stat) => ({
    name: typeLabels[stat.type] || stat.type,
    'Available': stat.strategyCount,
    'Used in Events': stat.usageCount,
    fill: typeColors[stat.type] || 'hsl(var(--primary))',
  })) || [];

  if (isLoading) {
    return (
      <Card variant="elevated">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Strategy Library Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!chartData.length) {
    return (
      <Card variant="elevated">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Strategy Library Overview</CardTitle>
          <p className="text-sm text-muted-foreground">
            No strategies found. Add some strategies to see data here.
          </p>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card variant="elevated">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Strategy Library Overview</CardTitle>
        <p className="text-sm text-muted-foreground">
          Available strategies and calendar usage by type
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
              />
              <YAxis 
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  boxShadow: 'var(--shadow-soft)',
                }}
              />
              <Legend />
              <Bar 
                dataKey="Available" 
                fill="hsl(var(--primary))" 
                radius={[4, 4, 0, 0]} 
              />
              <Bar 
                dataKey="Used in Events" 
                fill="hsl(var(--accent))" 
                radius={[4, 4, 0, 0]} 
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
