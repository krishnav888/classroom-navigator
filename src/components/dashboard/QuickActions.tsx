import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Calendar, Users, Sparkles, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const actions = [
  {
    label: 'Generate Activity',
    icon: Sparkles,
    href: '/strategies',
    variant: 'gold' as const,
  },
  {
    label: 'Add Student',
    icon: Users,
    href: '/students',
    variant: 'navy' as const,
  },
  {
    label: 'Plan Lesson',
    icon: Calendar,
    href: '/teaching-plan',
    variant: 'parchment' as const,
  },
  {
    label: 'View Resources',
    icon: FileText,
    href: '/resources',
    variant: 'parchment' as const,
  },
];

export function QuickActions() {
  return (
    <Card variant="strategy">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Plus className="h-5 w-5 text-gold" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action, index) => (
            <Link key={action.label} to={action.href}>
              <Button
                variant={action.variant}
                className="w-full h-auto py-4 flex flex-col gap-2 animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <action.icon className="h-5 w-5" />
                <span className="text-sm font-medium">{action.label}</span>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
