import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Medal, Award, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LeaderboardEntry {
  rank: number;
  name: string;
  points: number;
  streak: number;
  badges: string[];
}

const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, name: 'Sophia Williams', points: 1250, streak: 12, badges: ['🏆', '⭐', '📚'] },
  { rank: 2, name: 'James Chen', points: 1180, streak: 8, badges: ['⭐', '📝'] },
  { rank: 3, name: 'Ava Anderson', points: 1095, streak: 10, badges: ['🎨', '⭐'] },
  { rank: 4, name: 'Ethan Thompson', points: 980, streak: 5, badges: ['🗣️'] },
  { rank: 5, name: 'Noah Garcia', points: 920, streak: 7, badges: ['📝', '🔍'] },
];

const rankIcons = {
  1: <Trophy className="h-5 w-5 text-gold" />,
  2: <Medal className="h-5 w-5 text-muted-foreground" />,
  3: <Award className="h-5 w-5 text-terracotta" />,
};

export function Leaderboard() {
  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-gold" />
          Class Leaderboard
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {leaderboardData.map((entry, index) => (
          <div
            key={entry.name}
            className={cn(
              "flex items-center gap-4 p-3 rounded-lg transition-all duration-200",
              entry.rank === 1 && "bg-gold/10 border border-gold/30",
              entry.rank === 2 && "bg-muted/50",
              entry.rank === 3 && "bg-terracotta/5",
              entry.rank > 3 && "hover:bg-muted/50",
              "animate-slide-up"
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center justify-center w-8">
              {rankIcons[entry.rank as keyof typeof rankIcons] || (
                <span className="text-lg font-bold text-muted-foreground">{entry.rank}</span>
              )}
            </div>

            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-primary font-serif font-bold">
              {entry.name.charAt(0)}
            </div>

            <div className="flex-1">
              <p className="font-medium">{entry.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">
                  🔥 {entry.streak} day streak
                </span>
                <div className="flex gap-1">
                  {entry.badges.map((badge, i) => (
                    <span key={i} className="text-sm">{badge}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-right">
              <p className="font-bold text-gold flex items-center gap-1">
                <Star className="h-4 w-4 fill-gold" />
                {entry.points.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">points</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
