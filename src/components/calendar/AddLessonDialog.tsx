import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { CalendarIcon, BookOpen, Loader2 } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { CaliforniaStandard } from '@/data/californiaStandards';

interface AddLessonDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddLesson: (unit: CaliforniaStandard, startDate: Date, endDate: Date) => void;
}

type DialogStep = 'select-grade' | 'select-unit' | 'select-dates';

// All CA grades (0 = Kindergarten, 1-8, 10-12; Grade 9 is skipped per CA practice)
const ALL_GRADES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12];

const getGradeLabel = (grade: number): string => {
  if (grade === 0) return 'Kindergarten';
  return `Grade ${grade}`;
};

export function AddLessonDialog({ open, onOpenChange, onAddLesson }: AddLessonDialogProps) {
  const [step, setStep] = useState<DialogStep>('select-grade');
  const [selectedUnit, setSelectedUnit] = useState<CaliforniaStandard | null>(null);
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [selectedGrade, setSelectedGrade] = useState<string>('7');
  const [isSeeding, setIsSeeding] = useState(false);
  const queryClient = useQueryClient();

  // Seed standards when dialog opens
  useEffect(() => {
    if (open) {
      setIsSeeding(true);
      supabase.functions.invoke('seed-california-standards')
        .then(({ data, error }) => {
          if (error) {
            console.error('Error seeding standards:', error);
          } else if (data?.seeded) {
            // Invalidate the standards query to refetch
            queryClient.invalidateQueries({ queryKey: ['standard-units'] });
          }
        })
        .finally(() => setIsSeeding(false));
    }
  }, [open, queryClient]);

  const { data: standards = [], isLoading } = useQuery({
    queryKey: ['standard-units', 'CA'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('cra_standard_units')
        .select('*')
        .eq('state', 'CA')
        .order('standard_id');
      if (error) throw error;
      return data.map((s) => ({
        id: s.standard_id,
        grade: s.grade,
        title: s.title,
        description: s.description,
      }));
    },
    enabled: open && step === 'select-unit',
  });

  const filteredStandards = standards.filter((s) => s.grade === Number(selectedGrade));

  const handleGradeContinue = () => {
    setStep('select-unit');
  };

  const handleUnitSelect = (unit: CaliforniaStandard) => {
    setSelectedUnit(unit);
    setStep('select-dates');
  };

  const handleAddToCalendar = () => {
    if (selectedUnit && startDate && endDate) {
      onAddLesson(selectedUnit, startDate, endDate);
      // Reset state
      setStep('select-grade');
      setSelectedUnit(null);
      setStartDate(undefined);
      setEndDate(undefined);
      onOpenChange(false);
    }
  };

  const handleClose = (open: boolean) => {
    if (!open) {
      // Reset state when closing
      setStep('select-grade');
      setSelectedUnit(null);
      setStartDate(undefined);
      setEndDate(undefined);
    }
    onOpenChange(open);
  };

  const handleBack = () => {
    if (step === 'select-unit') {
      setStep('select-grade');
    } else if (step === 'select-dates') {
      setStep('select-unit');
      setSelectedUnit(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg max-h-[85vh]">
        {step === 'select-grade' && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-gold" />
                Select a Grade
              </DialogTitle>
              <DialogDescription>
                Choose a grade level to view California History-Social Science standards
              </DialogDescription>
            </DialogHeader>

            <div className="py-4 space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block">Grade Level</label>
                <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                  <SelectTrigger className="w-full bg-background">
                    <SelectValue placeholder="Select grade" />
                  </SelectTrigger>
                  <SelectContent className="bg-background z-50">
                    {ALL_GRADES.map((grade) => (
                      <SelectItem key={grade} value={String(grade)}>
                        {getGradeLabel(grade)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button 
                variant="gold" 
                onClick={handleGradeContinue}
                className="w-full"
                disabled={isSeeding}
              >
                {isSeeding ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading Standards...
                  </>
                ) : (
                  'Continue'
                )}
              </Button>
            </div>
          </>
        )}

        {step === 'select-unit' && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-gold" />
                Select a Unit
              </DialogTitle>
              <DialogDescription>
                Choose a standard unit for Grade {selectedGrade}
              </DialogDescription>
            </DialogHeader>

            <ScrollArea className="h-[350px] pr-4">
              {isLoading ? (
                <div className="flex items-center justify-center h-full">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredStandards.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">No standards found for this grade.</p>
                  ) : (
                    filteredStandards.map((standard) => (
                      <button
                        key={standard.id}
                        onClick={() => handleUnitSelect(standard)}
                        className={cn(
                          "w-full text-left p-3 rounded-lg border border-border transition-all group",
                          selectedGrade === '7' 
                            ? "hover:border-gold/50 hover:bg-gold/5" 
                            : "hover:border-navy/50 hover:bg-navy/5"
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <span className={cn(
                            "text-sm font-medium px-2 py-0.5 rounded",
                            selectedGrade === '7' 
                              ? "text-gold bg-gold/10" 
                              : "text-navy bg-navy/10"
                          )}>
                            {standard.id}
                          </span>
                          <div className="flex-1">
                            <p className={cn(
                              "font-medium transition-colors",
                              selectedGrade === '7' ? "group-hover:text-gold" : "group-hover:text-navy"
                            )}>
                              {standard.title}
                            </p>
                            <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                              {standard.description}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              )}
            </ScrollArea>

            <div className="pt-4">
              <Button variant="outline" onClick={handleBack} className="w-full">
                Back to Grade Selection
              </Button>
            </div>
          </>
        )}

        {step === 'select-dates' && selectedUnit && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif">
                Schedule: {selectedUnit.id} {selectedUnit.title}
              </DialogTitle>
              <DialogDescription>
                Select the start and end dates for this unit
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              {/* Start Date */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Start Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !startDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? format(startDate, 'PPP') : 'Select start date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={startDate}
                      onSelect={setStartDate}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* End Date */}
              <div className="space-y-2">
                <label className="text-sm font-medium">End Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !endDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {endDate ? format(endDate, 'PPP') : 'Select end date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={endDate}
                      onSelect={setEndDate}
                      disabled={(date) => startDate ? date < startDate : false}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4">
                <Button variant="outline" onClick={handleBack} className="flex-1">
                  Back
                </Button>
                <Button
                  variant="gold"
                  onClick={handleAddToCalendar}
                  disabled={!startDate || !endDate}
                  className="flex-1"
                >
                  Add to Calendar
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
