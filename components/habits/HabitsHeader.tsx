import { Clock } from "lucide-react";

interface HabitsHeaderProps {
  totalHabits: number;
}

export function HabitsHeader({ totalHabits }: HabitsHeaderProps) {
  return (
    <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-1.5 px-1">
      <Clock className="h-4 w-4 text-primary" />
      <span>All Habits ({totalHabits})</span>
    </h3>
  );
} 