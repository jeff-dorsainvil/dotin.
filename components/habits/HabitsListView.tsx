import { HabitItem } from "@/components/habits/HabitItem";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Habit } from "@/lib/types";
import { EnhancedHabit } from "@/hooks/useHabits";

interface HabitsListViewProps {
  habits: EnhancedHabit[];
  onToggleCompletion: (habit: EnhancedHabit) => Promise<void>;
  onEdit: (habitId: string) => void;
}

export function HabitsListView({ habits, onToggleCompletion, onEdit }: HabitsListViewProps) {
  return (
    <div className="space-y-3 mb-6">
      {/* Add new habit item */}
      <Link 
        href="/habits/create"
        className="flex items-center gap-3 p-3 rounded-lg border border-dashed border-primary/30 hover:border-primary/50 bg-transparent hover:bg-primary/5 transition-colors"
      >
        <div className="w-8 h-8 rounded-md border border-dashed border-primary/50 flex items-center justify-center text-primary">
          <Plus className="h-4 w-4" />
        </div>
        <div className="font-medium">Create new habit</div>
      </Link>
      
      {/* Habits list */}
      {habits.map(habit => (
        <HabitItem 
          key={habit.id} 
          habit={habit} 
          onToggleCompletion={() => onToggleCompletion(habit)}
          onEdit={() => onEdit(habit.id)}
        />
      ))}
    </div>
  );
} 