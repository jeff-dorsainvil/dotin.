import { Habit } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Pencil, Flame, Plus } from "lucide-react";
import Link from "next/link";
import { EnhancedHabit } from "@/hooks/useHabits";

interface HabitsGridViewProps {
  habits: EnhancedHabit[];
  onToggleCompletion: (habit: EnhancedHabit) => Promise<void>;
  onEdit: (habit: EnhancedHabit) => void;
}

export function HabitsGridView({ habits, onToggleCompletion, onEdit }: HabitsGridViewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      {/* Add new habit card */}
      <Link href="/habits/create">
        <div className="h-full flex flex-col items-center justify-center gap-3 p-6 rounded-lg border border-dashed border-primary/30 hover:border-primary/50 bg-transparent hover:bg-primary/5 transition-colors">
          <div className="w-12 h-12 rounded-full border border-dashed border-primary/50 flex items-center justify-center text-primary">
            <Plus className="h-6 w-6" />
          </div>
          <div className="font-medium text-center">Create new habit</div>
        </div>
      </Link>
      
      {/* Habits grid */}
      {habits.map(habit => (
        <Card key={habit.id} className="overflow-hidden">
          <CardContent className="p-0">
            <div 
              className="h-2 w-full"
              style={{ backgroundColor: getHabitColor(habit) }}
            />
            <div className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-medium truncate">{habit.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {habit.frequency === 'daily' ? 'Every day' : 
                     habit.frequency === 'weekly' ? 'Every week' : 
                     'Custom schedule'}
                  </p>
                </div>
                <div className="flex gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 w-8 p-0" 
                    onClick={() => onToggleCompletion(habit)}
                  >
                    <CheckCircle2 className={`h-4 w-4 ${
                      habit.isCompleted ? 'text-green-500 fill-green-500' : 'text-muted-foreground'
                    }`} />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 w-8 p-0" 
                    onClick={() => onEdit(habit)}
                  >
                    <Pencil className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center mt-2 text-xs">
                <Flame className="h-3.5 w-3.5 text-orange-500 mr-1" />
                <span>{habit.streak || 0} day streak</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Helper function to get a color based on habit name
function getHabitColor(habit: Habit | EnhancedHabit) {
  const colors = [
    '#4f46e5', // indigo
    '#8b5cf6', // violet
    '#ec4899', // pink
    '#f97316', // orange
    '#22c55e', // green
    '#06b6d4', // cyan
  ];
  
  // Use the first letter of the habit name to determine a color
  const index = habit.name.charCodeAt(0) % colors.length;
  return colors[index];
} 