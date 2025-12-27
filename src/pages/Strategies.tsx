import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { StrategyCard } from '@/components/strategies/StrategyCard';
import { StrategyFilters } from '@/components/strategies/StrategyFilters';
import { ActivityGenerator } from '@/components/strategies/ActivityGenerator';
import { engagementStrategies } from '@/data/strategies';
import { EngagementType, LearningStyle } from '@/types';
import { Lightbulb } from 'lucide-react';

const Strategies = () => {
  const [selectedType, setSelectedType] = useState<EngagementType | 'all'>('all');
  const [selectedStyle, setSelectedStyle] = useState<LearningStyle | 'all'>('all');

  const filteredStrategies = engagementStrategies.filter((strategy) => {
    const matchesType = selectedType === 'all' || strategy.type === selectedType;
    const matchesStyle = selectedStyle === 'all' || strategy.targetLearningStyles.includes(selectedStyle);
    return matchesType && matchesStyle;
  });

  return (
    <MainLayout 
      title="Engagement Strategies" 
      subtitle="Browse and generate activities aligned with California's History-Social Science Framework"
    >
      {/* Activity Generator */}
      <div className="mb-8">
        <ActivityGenerator />
      </div>

      {/* Filters */}
      <div className="mb-6">
        <StrategyFilters
          selectedType={selectedType}
          selectedStyle={selectedStyle}
          onTypeChange={setSelectedType}
          onStyleChange={setSelectedStyle}
        />
      </div>

      {/* Strategies Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredStrategies.map((strategy, index) => (
          <div 
            key={strategy.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <StrategyCard strategy={strategy} />
          </div>
        ))}
      </div>

      {filteredStrategies.length === 0 && (
        <div className="text-center py-12">
          <Lightbulb className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium">No strategies found</h3>
          <p className="text-muted-foreground">Try adjusting your filters</p>
        </div>
      )}
    </MainLayout>
  );
};

export default Strategies;
