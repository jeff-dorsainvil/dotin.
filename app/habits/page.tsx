"use client";

import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { 
  Plus, 
  Sparkles
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useHabitsPage } from "@/hooks/useHabitsPage";
import { EmptyState, ErrorState, LoadingState } from "@/components/habits/HabitStates";
import { HabitsHeader } from "@/components/habits/HabitsHeader";
import { HabitsStats } from "@/components/habits/HabitsStats";
import { HabitsViewControls } from "@/components/habits/HabitsViewControls";
import { HabitsListView } from "@/components/habits/HabitsListView";
import { HabitsGridView } from "@/components/habits/HabitsGridView";
import { HabitsCalendarView } from "@/components/habits/HabitsCalendarView";
import { useState } from "react";
import { EnhancedHabit } from "@/hooks/useHabits";

export type ViewMode = "list" | "grid" | "calendar";

export default function HabitsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  
  const { 
    habits, 
    isLoading, 
    error, 
    toggleHabitCompletion,
    filteredAndSortedHabits,
    setSortBy, 
    setFilterBy,
    statsData
  } = useHabitsPage(user?.id ?? "");

  const handleEditHabit = (habitOrId: EnhancedHabit | string) => {
    const habitId = typeof habitOrId === 'string' ? habitOrId : habitOrId.id;
    router.push(`/habits/edit/${habitId}`);
  };

  const renderContent = () => {
    if (isLoading) return <LoadingState />;
    if (error) return <ErrorState error={error} />;
    if (habits.length === 0) return <EmptyState />;

    return (
      <>
        <HabitsStats statsData={statsData} />
        
        <div className="flex items-center justify-between mb-4">
          <HabitsHeader totalHabits={filteredAndSortedHabits.length} />
          <HabitsViewControls 
            viewMode={viewMode} 
            setViewMode={setViewMode}
            setSortBy={setSortBy}
            setFilterBy={setFilterBy}
          />
        </div>
        
        {viewMode === "list" && (
          <HabitsListView 
            habits={filteredAndSortedHabits} 
            onToggleCompletion={toggleHabitCompletion} 
            onEdit={handleEditHabit} 
          />
        )}
        {viewMode === "grid" && (
          <HabitsGridView 
            habits={filteredAndSortedHabits} 
            onToggleCompletion={toggleHabitCompletion} 
            onEdit={handleEditHabit} 
          />
        )}
        {viewMode === "calendar" && (
          <HabitsCalendarView />
        )}
      </>
    );
  };

  return (
    <Layout>
      <div className="container mx-auto pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold">My Habits</h2>
            <p className="text-sm text-muted-foreground">Track and manage all your habits</p>
          </div>
          <div className="flex gap-2">
            <Button 
              size="sm" 
              className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 rounded-full px-4 py-1 text-sm flex items-center gap-2 shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-shadow"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Use AI
            </Button>
            <Link href="/habits/create">
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 rounded-full px-4 py-1 text-sm flex items-center gap-2 shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-shadow"
              >
                <Plus className="h-3.5 w-3.5" />
                New Habit
              </Button>
            </Link>
          </div>
        </div>
        
        {renderContent()}
      </div>
    </Layout>
  );
} 