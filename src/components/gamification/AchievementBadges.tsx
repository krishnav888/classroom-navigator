import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Award } from 'lucide-react';

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

const badges: Badge[] = [
  { id: '1', name: 'History Detective', description: 'Complete 5 inquiry-based activities', icon: '🔍', earned: true, rarity: 'common' },
  { id: '2', name: 'Primary Source Pro', description: 'Analyze 10 primary documents', icon: '📜', earned: true, rarity: 'common' },
  { id: '3', name: 'Team Player', description: 'Participate in 8 group activities', icon: '🧩', earned: true, rarity: 'rare' },
  { id: '4', name: 'Word Smith', description: 'Write 5 evidence-based essays', icon: '✍️', earned: false, rarity: 'rare' },
  { id: '5', name: 'Time Traveler', description: 'Master chronological thinking', icon: '⏳', earned: false, rarity: 'epic' },
  { id: '6', name: 'Renaissance Scholar', description: 'Excel in cross-disciplinary connections', icon: '🌟', earned: false, rarity: 'legendary' },
];

const rarityColors = {
  common: 'border-muted-foreground/30 bg-muted/30',
  rare: 'border-navy/30 bg-navy/10',
  epic: 'border-terracotta/30 bg-terracotta/10',
  legendary: 'border-gold/50 bg-gold/10',
};

const rarityGlow = {
  common: '',
  rare: 'hover:shadow-md',
  epic: 'hover:shadow-lg',
  legendary: 'hover:shadow-glow',
};

export function AchievementBadges() {
  return (
    <Card variant="parchment">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award className="h-5 w-5 text-gold" />
          Achievement Badges
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {badges.map((badge, index) => (
            <div
              key={badge.id}
              className={cn(
                "relative p-4 rounded-xl border-2 text-center transition-all duration-300 cursor-pointer",
                rarityColors[badge.rarity],
                rarityGlow[badge.rarity],
                !badge.earned && "opacity-40 grayscale",
                "animate-slide-up"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="text-4xl">{badge.icon}</span>
              <h4 className="font-medium mt-2 text-sm">{badge.name}</h4>
              <p className="text-xs text-muted-foreground mt-1">{badge.description}</p>
              {badge.earned && (
                <span className="absolute -top-2 -right-2 text-lg">✓</span>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
