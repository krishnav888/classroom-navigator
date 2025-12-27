import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Inquiry', score: 85, color: 'hsl(38, 75%, 50%)' },
  { name: 'Primary Sources', score: 72, color: 'hsl(220, 45%, 25%)' },
  { name: 'Group Work', score: 90, color: 'hsl(145, 55%, 40%)' },
  { name: 'Close Reading', score: 65, color: 'hsl(15, 55%, 50%)' },
  { name: 'Writing', score: 58, color: 'hsl(38, 65%, 55%)' },
  { name: 'Timeline', score: 78, color: 'hsl(220, 35%, 40%)' },
];

export function EngagementChart() {
  return (
    <Card variant="elevated">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Strategy Effectiveness</CardTitle>
        <p className="text-sm text-muted-foreground">
          Average engagement scores by activity type
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
              />
              <YAxis 
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  boxShadow: 'var(--shadow-soft)',
                }}
              />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
