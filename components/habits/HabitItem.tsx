import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Circle, Flame, Pencil, Loader2 } from "lucide-react";
import { EnhancedHabit } from "@/hooks/useHabits";

interface HabitItemProps {
  habit: EnhancedHabit;
  onToggleCompletion: (habit: EnhancedHabit) => Promise<void>;
  onEdit: (habit: EnhancedHabit) => void;
}

export function HabitItem({ habit, onToggleCompletion, onEdit }: Readonly<HabitItemProps>) {
  const [isToggling, setIsToggling] = useState(false);

  // Generate a random color for demo purposes
  // In a real app, this would be a property of the habit
  const getHabitColor = () => {
    const colors = ['#B68CE1', '#40C4FF', '#FF6BA9', '#FF9E40'];
    const colorIndex = habit.id.charCodeAt(0) % colors.length;
    return colors[colorIndex];
  };
  
  // Update the edit button handler
  const handleEdit = () => {
    onEdit(habit);
  };

  const handleToggle = async () => {
    setIsToggling(true);
    try {
      await onToggleCompletion(habit);
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <Card className="bg-background border-none hover:bg-muted/40 transition-colors shadow-sm overflow-hidden">
      <CardContent className="p-0">
        <div className="p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div 
                className="w-8 h-8 rounded-md flex items-center justify-center text-white"
                style={{ backgroundColor: getHabitColor() }}
              >
                {habit.name.charAt(0).toUpperCase()}
              </div>
              
              <div className="min-w-0 flex-1">
                <div className="font-medium">
                  {/* Make the habit name clickable to edit */}
                  <h3 
                    className="font-medium text-base truncate cursor-pointer hover:text-primary transition-colors"
                    onClick={handleEdit}
                  >
                    {habit.name}
                  </h3>
                </div>
                <div className="mt-1">
                  <div className="flex items-center gap-1.5">
                    <Flame className="h-3.5 w-3.5 text-orange-500" />
                    <span className="text-xs text-muted-foreground">{habit.streak} day streak</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon" 
                className={`h-8 w-8 rounded-full ${
                  habit.isCompleted 
                    ? "text-primary hover:text-primary/80" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={handleToggle}
                disabled={isToggling}
                aria-label={habit.isCompleted ? "Mark as incomplete" : "Mark as complete"}
              >
                {isToggling ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : habit.isCompleted ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <Circle className="h-5 w-5" />
                )}
              </Button>
              
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted"
                onClick={handleEdit}
              >
                <Pencil className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
} 