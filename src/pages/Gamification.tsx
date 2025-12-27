import { MainLayout } from '@/components/layout/MainLayout';
import { Leaderboard } from '@/components/gamification/Leaderboard';
import { AchievementBadges } from '@/components/gamification/AchievementBadges';
import { PointsProgress } from '@/components/gamification/PointsProgress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, Star, Flame, Award, Gift } from 'lucide-react';

const Gamification = () => {
  return (
    <MainLayout 
      title="Gamification" 
      subtitle="Track points, achievements, and classroom engagement"
    >
      {/* Class Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        {[
          { label: 'Total Class Points', value: '24,580', icon: Star, color: 'text-gold' },
          { label: 'Active Streaks', value: '8', icon: Flame, color: 'text-terracotta' },
          { label: 'Badges Earned', value: '42', icon: Award, color: 'text-navy' },
          { label: 'Rewards Claimed', value: '15', icon: Gift, color: 'text-success' },
        ].map((stat, index) => (
          <Card
            key={stat.label}
            variant="elevated"
            className="animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-muted ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold font-serif">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Leaderboard />
          <AchievementBadges />
        </div>

        <div className="space-y-6">
          <PointsProgress />
          
          {/* Rewards Shop Preview */}
          <Card variant="strategy">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5 text-gold" />
                Rewards Shop
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: 'Homework Pass', points: 500, icon: '📝' },
                { name: 'Extra Credit', points: 750, icon: '⭐' },
                { name: 'Choose Your Seat', points: 300, icon: '🪑' },
                { name: 'Teacher Helper', points: 400, icon: '🙋' },
              ].map((reward) => (
                <div
                  key={reward.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-card hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{reward.icon}</span>
                    <span className="font-medium">{reward.name}</span>
                  </div>
                  <span className="text-sm text-gold font-medium">
                    {reward.points} pts
                  </span>
                </div>
              ))}
              <Button variant="parchment" className="w-full mt-2">
                View All Rewards
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default Gamification;
