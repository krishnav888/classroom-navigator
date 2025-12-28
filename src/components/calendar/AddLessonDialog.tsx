import { useState } from 'react';
import { format } from 'date-fns';
import { CalendarIcon, BookOpen, Loader2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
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
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { CaliforniaStandard } from '@/data/californiaStandards';

interface AddLessonDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddLesson: (unit: CaliforniaStandard, startDate: Date, endDate: Date) => void;
}

type DialogStep = 'select-unit' | 'select-dates';

export function AddLessonDialog({ open, onOpenChange, onAddLesson }: AddLessonDialogProps) {
  const [step, setStep] = useState<DialogStep>('select-unit');
  const [selectedUnit, setSelectedUnit] = useState<CaliforniaStandard | null>(null);
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);

  const { data: standards = [], isLoading } = useQuery({
    queryKey: ['standard-units'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('cra_standard_units')
        .select('*')
        .order('standard_id');
      if (error) throw error;
      return data.map((s) => ({
        id: s.standard_id,
        grade: s.grade as 7 | 8,
        title: s.title,
        description: s.description,
      }));
    },
    enabled: open,
  });

  const grade7Standards = standards.filter((s) => s.grade === 7);
  const grade8Standards = standards.filter((s) => s.grade === 8);

  const handleUnitSelect = (unit: CaliforniaStandard) => {
    setSelectedUnit(unit);
    setStep('select-dates');
  };

  const handleAddToCalendar = () => {
    if (selectedUnit && startDate && endDate) {
      onAddLesson(selectedUnit, startDate, endDate);
      // Reset state
      setStep('select-unit');
      setSelectedUnit(null);
      setStartDate(undefined);
      setEndDate(undefined);
      onOpenChange(false);
    }
  };

  const handleClose = (open: boolean) => {
    if (!open) {
      // Reset state when closing
      setStep('select-unit');
      setSelectedUnit(null);
      setStartDate(undefined);
      setEndDate(undefined);
    }
    onOpenChange(open);
  };

  const handleBack = () => {
    setStep('select-unit');
    setSelectedUnit(null);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg max-h-[85vh]">
        {step === 'select-unit' && (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-gold" />
                Select a Unit
              </DialogTitle>
              <DialogDescription>
                Choose a California 7th or 8th grade History-Social Science standard unit
              </DialogDescription>
            </DialogHeader>

            <ScrollArea className="h-[400px] pr-4">
              {isLoading ? (
                <div className="flex items-center justify-center h-full">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
              <div className="space-y-6">
                {/* Grade 7 */}
                <div>
                  <h3 className="font-medium text-sm text-muted-foreground mb-3 sticky top-0 bg-background py-1">
                    📚 Grade 7 — World History: Medieval and Early Modern Times
                  </h3>
                  <div className="space-y-2">
                    {grade7Standards.map((standard) => (
                      <button
                        key={standard.id}
                        onClick={() => handleUnitSelect(standard)}
                        className="w-full text-left p-3 rounded-lg border border-border hover:border-gold/50 hover:bg-gold/5 transition-all group"
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-sm font-medium text-gold bg-gold/10 px-2 py-0.5 rounded">
                            {standard.id}
                          </span>
                          <div className="flex-1">
                            <p className="font-medium group-hover:text-gold transition-colors">
                              {standard.title}
                            </p>
                            <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                              {standard.description}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grade 8 */}
                <div>
                  <h3 className="font-medium text-sm text-muted-foreground mb-3 sticky top-0 bg-background py-1">
                    📚 Grade 8 — U.S. History: Growth and Conflict
                  </h3>
                  <div className="space-y-2">
                    {grade8Standards.map((standard) => (
                      <button
                        key={standard.id}
                        onClick={() => handleUnitSelect(standard)}
                        className="w-full text-left p-3 rounded-lg border border-border hover:border-navy/50 hover:bg-navy/5 transition-all group"
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-sm font-medium text-navy bg-navy/10 px-2 py-0.5 rounded">
                            {standard.id}
                          </span>
                          <div className="flex-1">
                            <p className="font-medium group-hover:text-navy transition-colors">
                              {standard.title}
                            </p>
                            <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                              {standard.description}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              )}
            </ScrollArea>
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
