import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { Search, Plus, Users, AlertCircle, Loader2, Pencil, X } from 'lucide-react';
import { StudentQuartileChart } from '@/components/students/StudentQuartileChart';
import { StudentFormDialog } from '@/components/students/StudentFormDialog';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import type { Student } from '@/types';

const performanceColors = {
  struggling: 'bg-destructive/10 text-destructive border-destructive/30',
  developing: 'bg-warning/10 text-warning border-warning/30',
  proficient: 'bg-success/10 text-success border-success/30',
  advanced: 'bg-gold/10 text-gold border-gold/30',
};

const learningStyleLabels = {
  visual: '👁️ Visual',
  auditory: '👂 Auditory',
  kinesthetic: '🤚 Kinesthetic',
  'reading-writing': '📝 Reading/Writing',
};

const Students = () => {
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState<string>('all');
  const [performanceFilter, setPerformanceFilter] = useState<string>('all');
  const [selectedQuartile, setSelectedQuartile] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const { data: students = [], isLoading } = useQuery({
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

  const createMutation = useMutation({
    mutationFn: async (data: Omit<Student, 'id'>) => {
      const { error } = await supabase.from('cra_students').insert({
        name: data.name,
        grade: data.grade,
        learning_styles: data.learningStyles,
        performance_level: data.performanceLevel,
        engagement_score: data.engagementScore,
        notes: data.notes || null,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Student added successfully');
      setIsFormOpen(false);
    },
    onError: () => {
      toast.error('Failed to add student');
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: Student) => {
      const { error } = await supabase
        .from('cra_students')
        .update({
          name: data.name,
          grade: data.grade,
          learning_styles: data.learningStyles,
          performance_level: data.performanceLevel,
          engagement_score: data.engagementScore,
          notes: data.notes || null,
        })
        .eq('id', data.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Student updated successfully');
      setIsFormOpen(false);
      setEditingStudent(null);
    },
    onError: () => {
      toast.error('Failed to update student');
    },
  });

  const handleSave = (data: Omit<Student, 'id'> & { id?: string }) => {
    if (data.id) {
      updateMutation.mutate(data as Student);
    } else {
      createMutation.mutate(data);
    }
  };

  const handleAddClick = () => {
    setEditingStudent(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (student: Student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = gradeFilter === 'all' || student.grade.toString() === gradeFilter;
    const matchesPerformance = performanceFilter === 'all' || student.performanceLevel === performanceFilter;
    const matchesQuartile = !selectedQuartile || student.performanceLevel === selectedQuartile;
    return matchesSearch && matchesGrade && matchesPerformance && matchesQuartile;
  });

  if (isLoading) {
    return (
      <MainLayout title="Students" subtitle="Manage and track student progress">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Students" subtitle="Manage and track student progress">
      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search students..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card"
          />
        </div>
        
        <div className="flex gap-3">
          <Select value={gradeFilter} onValueChange={setGradeFilter}>
            <SelectTrigger className="w-32 bg-card">
              <SelectValue placeholder="Grade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Grades</SelectItem>
              <SelectItem value="7">Grade 7</SelectItem>
              <SelectItem value="8">Grade 8</SelectItem>
            </SelectContent>
          </Select>

          <Select value={performanceFilter} onValueChange={setPerformanceFilter}>
            <SelectTrigger className="w-40 bg-card">
              <SelectValue placeholder="Performance" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="struggling">Struggling</SelectItem>
              <SelectItem value="developing">Developing</SelectItem>
              <SelectItem value="proficient">Proficient</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="gold" onClick={handleAddClick}>
            <Plus className="h-4 w-4 mr-2" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Main Content: Quartile Sidebar + Student Grid */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Quartile Cards - Left Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <StudentQuartileChart 
            students={students} 
            selectedQuartile={selectedQuartile}
            onQuartileSelect={setSelectedQuartile}
          />
        </div>

        {/* Students Grid */}
        <div className="flex-1">
          {filteredStudents.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
              {filteredStudents.map((student, index) => (
                <Card
                  key={student.id}
                  id={`student-card-${student.id}`}
                  variant="strategy"
                  className="cursor-pointer animate-slide-up transition-all duration-300 group"
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => handleEditClick(student)}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-primary font-serif font-bold text-lg">
                        {student.name.charAt(0)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium truncate">{student.name}</h3>
                          {student.performanceLevel === 'struggling' && (
                            <AlertCircle className="h-4 w-4 text-destructive" />
                          )}
                          <Pencil className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                        </div>
                        
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="outline" className="text-xs">
                            Grade {student.grade}
                          </Badge>
                          <Badge variant="outline" className={cn("text-xs border", performanceColors[student.performanceLevel])}>
                            {student.performanceLevel}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {student.learningStyles.map((style) => (
                            <span key={style} className="text-xs bg-muted px-2 py-0.5 rounded-full">
                              {learningStyleLabels[style]}
                            </span>
                          ))}
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Engagement</span>
                            <span className="font-medium">{student.engagementScore}%</span>
                          </div>
                          <Progress value={student.engagementScore} className="h-1.5" />
                        </div>

                        {student.notes && (
                          <p className="text-xs text-muted-foreground mt-3 line-clamp-2">
                            {student.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium">No students found</h3>
              <p className="text-muted-foreground">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>

      <StudentFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        student={editingStudent}
        onSave={handleSave}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />
    </MainLayout>
  );
};

export default Students;
