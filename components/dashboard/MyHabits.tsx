"use client";

import { Plus} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHabits } from "@/hooks/useHabits";
import { HabitItem } from "@/components/habits/HabitItem";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Habit } from "@/lib/types";

interface MyHabitsProps {
  userId: string;
}

export function MyHabits({ userId }: Readonly<MyHabitsProps>) {
  const { 
    habits, 
    isLoading, 
    error, 
    toggleHabitCompletion 
  } = useHabits(userId);
  const router = useRouter();
  
  const handleEditHabit = (habit: Habit) => {
    router.push(`/habits/edit/${habit.id}?source=dashboard`);
  };
  
  // Render appropriate content based on state
  const renderContent = () => {
    if (isLoading) return <LoadingState />;
    if (error) return <ErrorState error={error} />;
    if (habits.length === 0) return <EmptyState />;
    
    return (
      <div className="space-y-3">
        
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
            onToggleCompletion={toggleHabitCompletion}
            onEdit={handleEditHabit}
          />
        ))}
        
        {/* View All link */}
        {habits.length > 3 && (
          <Link 
            href="/habits"
            className="flex justify-center items-center p-2 text-primary hover:text-primary/80 text-sm font-medium"
          >
            View all habits
          </Link>
        )}
      </div>
    );
  };
  
  return (
    <div className="rounded-lg overflow-hidden border border-border/40 bg-background shadow-sm">
      <div className="p-4">
        <div className="mt-4">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="py-10 text-center">
      <div className="animate-pulse h-4 w-32 bg-muted rounded mx-auto"></div>
      <div className="mt-4 animate-pulse h-4 w-40 bg-muted rounded mx-auto"></div>
    </div>
  );
}

function ErrorState({ error }: Readonly<{ error: string }>) {
  return (
    <div className="py-10 text-center">
      <p className="text-destructive">{error}</p>
      <Button 
        variant="outline" 
        size="sm"
        className="mt-2"
        onClick={() => window.location.reload()}
      >
        Retry
      </Button>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="py-10 text-center">
      <p className="text-muted-foreground mb-2">You haven't created any habits yet</p>
      <Link href="/habits/create">
        <Button size="sm">
          Create Habit
        </Button>
      </Link>
    </div>
  );
} 