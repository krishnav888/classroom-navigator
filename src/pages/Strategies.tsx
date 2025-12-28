import { useState, useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { StrategyCard } from '@/components/strategies/StrategyCard';
import { StrategyFilters } from '@/components/strategies/StrategyFilters';
import { ActivityGenerator } from '@/components/strategies/ActivityGenerator';
import { StrategyFormDialog } from '@/components/strategies/StrategyFormDialog';
import { StrategyDetailModal } from '@/components/strategies/StrategyDetailModal';
import { useStrategies, useSeedStrategies, useCreateStrategy, useUpdateStrategy, useDeleteStrategy } from '@/hooks/useStrategies';
import { EngagementStrategy, EngagementType, LearningStyle } from '@/types';
import { Lightbulb, Plus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const Strategies = () => {
  const [selectedType, setSelectedType] = useState<EngagementType | 'all'>('all');
  const [selectedStyle, setSelectedStyle] = useState<LearningStyle | 'all'>('all');
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState<EngagementStrategy | null>(null);
  const [editingStrategy, setEditingStrategy] = useState<EngagementStrategy | null>(null);

  const { data: strategies = [], isLoading, error } = useStrategies();
  const seedStrategies = useSeedStrategies();
  const createStrategy = useCreateStrategy();
  const updateStrategy = useUpdateStrategy();
  const deleteStrategy = useDeleteStrategy();

  // Seed strategies on mount if none exist
  useEffect(() => {
    if (!isLoading && strategies.length === 0) {
      seedStrategies.mutate();
    }
  }, [isLoading, strategies.length]);

  const filteredStrategies = strategies.filter((strategy) => {
    const matchesType = selectedType === 'all' || strategy.type === selectedType;
    const matchesStyle = selectedStyle === 'all' || strategy.targetLearningStyles.includes(selectedStyle);
    return matchesType && matchesStyle;
  });

  const handleViewDetails = (strategy: EngagementStrategy) => {
    setSelectedStrategy(strategy);
    setDetailModalOpen(true);
  };

  const handleEdit = (strategy: EngagementStrategy) => {
    setEditingStrategy(strategy);
    setDetailModalOpen(false);
    setFormDialogOpen(true);
  };

  const handleDelete = async (strategy: EngagementStrategy) => {
    deleteStrategy.mutate(strategy.id, {
      onSuccess: () => {
        setDetailModalOpen(false);
        setSelectedStrategy(null);
      },
    });
  };

  const handleFormSubmit = (data: Omit<EngagementStrategy, 'id'> | EngagementStrategy) => {
    if ('id' in data) {
      updateStrategy.mutate(data as EngagementStrategy, {
        onSuccess: () => {
          setFormDialogOpen(false);
          setEditingStrategy(null);
        },
      });
    } else {
      createStrategy.mutate(data, {
        onSuccess: () => {
          setFormDialogOpen(false);
        },
      });
    }
  };

  const handleCreateNew = () => {
    setEditingStrategy(null);
    setFormDialogOpen(true);
  };

  if (error) {
    return (
      <MainLayout title="Engagement Strategies" subtitle="Error loading strategies">
        <div className="text-center py-12">
          <p className="text-destructive">Failed to load strategies. Please try again.</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout 
      title="Engagement Strategies" 
      subtitle="Browse and generate activities aligned with California's History-Social Science Framework"
    >
      {/* Activity Generator */}
      <div className="mb-8">
        <ActivityGenerator strategies={strategies} />
      </div>

      {/* Header with Create Button */}
      <div className="flex items-center justify-between mb-6">
        <StrategyFilters
          selectedType={selectedType}
          selectedStyle={selectedStyle}
          onTypeChange={setSelectedType}
          onStyleChange={setSelectedStyle}
        />
        <Button onClick={handleCreateNew} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Strategy
        </Button>
      </div>

      {/* Loading State */}
      {(isLoading || seedStrategies.isPending) && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-64 rounded-lg" />
          ))}
        </div>
      )}

      {/* Strategies Grid */}
      {!isLoading && !seedStrategies.isPending && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredStrategies.map((strategy, index) => (
            <div 
              key={strategy.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <StrategyCard 
                strategy={strategy} 
                onSelect={handleViewDetails}
              />
            </div>
          ))}
        </div>
      )}

      {!isLoading && !seedStrategies.isPending && filteredStrategies.length === 0 && strategies.length > 0 && (
        <div className="text-center py-12">
          <Lightbulb className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium">No strategies found</h3>
          <p className="text-muted-foreground">Try adjusting your filters</p>
        </div>
      )}

      {/* Form Dialog for Create/Edit */}
      <StrategyFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        strategy={editingStrategy}
        onSubmit={handleFormSubmit}
        isLoading={createStrategy.isPending || updateStrategy.isPending}
      />

      {/* Detail Modal */}
      <StrategyDetailModal
        strategy={selectedStrategy}
        open={detailModalOpen}
        onOpenChange={setDetailModalOpen}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isDeleting={deleteStrategy.isPending}
      />
    </MainLayout>
  );
};

export default Strategies;
