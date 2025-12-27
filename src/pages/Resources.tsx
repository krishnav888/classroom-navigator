import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, FileText, Download, ExternalLink, BookOpen, Map, FileImage } from 'lucide-react';
import { cn } from '@/lib/utils';

const resources = [
  {
    id: '1',
    title: 'Primary Source Collection: American Revolution',
    type: 'documents',
    description: 'Letters, speeches, and artifacts from the Revolutionary War era',
    items: 24,
    icon: FileText,
  },
  {
    id: '2',
    title: 'Interactive Timeline Templates',
    type: 'templates',
    description: 'Customizable timelines for chronological thinking activities',
    items: 8,
    icon: BookOpen,
  },
  {
    id: '3',
    title: 'Historical Maps Collection',
    type: 'maps',
    description: 'Ancient civilizations to modern era geography resources',
    items: 35,
    icon: Map,
  },
  {
    id: '4',
    title: 'Civil War Image Archive',
    type: 'images',
    description: 'Photographs and illustrations for visual analysis',
    items: 42,
    icon: FileImage,
  },
  {
    id: '5',
    title: 'Debate Topic Cards',
    type: 'activities',
    description: 'Pre-made controversial topics for historical debates',
    items: 15,
    icon: FileText,
  },
  {
    id: '6',
    title: 'SOAP Analysis Worksheets',
    type: 'templates',
    description: 'Document analysis templates for close reading',
    items: 6,
    icon: BookOpen,
  },
];

const typeColors: Record<string, string> = {
  documents: 'bg-navy/10 text-navy',
  templates: 'bg-gold/10 text-gold',
  maps: 'bg-sage/10 text-sage',
  images: 'bg-terracotta/10 text-terracotta',
  activities: 'bg-success/10 text-success',
};

const Resources = () => {
  return (
    <MainLayout 
      title="Resources" 
      subtitle="Primary sources, templates, and teaching materials"
    >
      {/* Search Bar */}
      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search resources..."
          className="pl-9 bg-card"
        />
      </div>

      {/* Resource Categories */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['All', 'Documents', 'Templates', 'Maps', 'Images', 'Activities'].map((category) => (
          <Button
            key={category}
            variant={category === 'All' ? 'gold' : 'parchment'}
            size="sm"
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Resources Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource, index) => (
          <Card
            key={resource.id}
            variant="strategy"
            className="group cursor-pointer animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className={cn("p-3 rounded-lg", typeColors[resource.type])}>
                  <resource.icon className="h-6 w-6" />
                </div>
                <Badge variant="outline" className="text-xs capitalize">
                  {resource.type}
                </Badge>
              </div>
              <CardTitle className="text-lg mt-3 group-hover:text-gold transition-colors">
                {resource.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {resource.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {resource.items} items
                </span>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* California Framework Link */}
      <Card variant="parchment" className="mt-8">
        <CardContent className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-gold/10">
              <BookOpen className="h-6 w-6 text-gold" />
            </div>
            <div>
              <h3 className="font-serif font-bold">California History-Social Science Framework</h3>
              <p className="text-sm text-muted-foreground">
                Access the official framework for grades 7-8 curriculum alignment
              </p>
            </div>
          </div>
          <Button variant="navy">
            <ExternalLink className="h-4 w-4 mr-2" />
            View Framework
          </Button>
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default Resources;
