import { useQuery } from '@tanstack/react-query';
import { MainLayout } from '@/components/layout/MainLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { StudentsList } from '@/components/dashboard/StudentsList';
import { EngagementChart } from '@/components/dashboard/EngagementChart';
import { UpcomingActivities } from '@/components/dashboard/UpcomingActivities';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { supabase } from '@/integrations/supabase/client';
import { Users, Lightbulb, Trophy, TrendingUp } from 'lucide-react';
import type { Student } from '@/types';

const Index = () => {
  const { data: students = [] } = useQuery({
    queryKey: ['students'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('cra_students')
        .select('*')
        .order('name');
      if (error) throw error;
      return data.map((s): Student => ({
        id: s.id,
        name: s.name,
        grade: s.grade as 7 | 8,
        learningStyles: s.learning_styles as Student['learningStyles'],
        performanceLevel: s.performance_level as Student['performanceLevel'],
        engagementScore: s.engagement_score,
        notes: s.notes || undefined,
      }));
    },
  });

  const strugglingStudents = students.filter(
    s => s.performanceLevel === 'struggling' || s.engagementScore < 50
  );

  return (
    <MainLayout 
      title="Dashboard" 
      subtitle="Welcome back! Here's your classroom overview"
    >
      {/* Stats Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatsCard
          title="Total Students"
          value={students.length}
          subtitle="7th & 8th Grade"
          icon={Users}
          variant="default"
        />
        <StatsCard
          title="Active Strategies"
          value={14}
          subtitle="Engagement activities"
          icon={Lightbulb}
          variant="gold"
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Avg. Engagement"
          value="72%"
          subtitle="Class average"
          icon={TrendingUp}
          variant="success"
          trend={{ value: 5, isPositive: true }}
        />
        <StatsCard
          title="Points Earned"
          value="4,280"
          subtitle="This week"
          icon={Trophy}
          variant="gold"
          trend={{ value: 18, isPositive: true }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - 2/3 width */}
        <div className="lg:col-span-2 space-y-6">
          <EngagementChart />
          <StudentsList
            students={strugglingStudents}
            title="Students Needing Support"
          />
        </div>

        {/* Right Column - 1/3 width */}
        <div className="space-y-6">
          <QuickActions />
          <UpcomingActivities />
        </div>
      </div>
    </MainLayout>
  );
};

export default Index;
