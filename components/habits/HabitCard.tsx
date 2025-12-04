import { Card, CardContent } from "@/components/ui/card";
import { HabitDayGrid } from "./HabitDayGrid";
import type { Habit } from "@/lib/types";
import { CalendarDays, CalendarClock, Pencil, Award, TrendingUp, Sparkles, LayoutGrid, Circle } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

interface HabitCardProps {
  habit: Habit;
  habitLogs: string[];
  onLogHabit: (habitId: string, date: string) => void;
  calculateProgress: (habitId: string) => number;
  onEdit: (habit: Habit) => void;
}

export function HabitCard({
  habit,
  habitLogs,
  onLogHabit,
  calculateProgress,
  onEdit,
}: Readonly<HabitCardProps>) {
  const progress = calculateProgress(habit.id);
  const streakCount = habitLogs.length > 0 ? habitLogs.length : 0;
  const [viewMode, setViewMode] = useState<"dots" | "grid">("dots");
  
  // Get background style
  const getCardBackground = () => {
    return "bg-background/50 backdrop-blur-sm";
  };

  // Determine streak color based on value
  const getStreakColor = () => {
    if (streakCount >= 10) return "text-primary font-medium";
    if (streakCount >= 5) return "text-primary/90";
    return "text-primary/80";
  };

  // Get progress badge color and style
  const getProgressColor = () => {
    if (progress >= 80) return "bg-primary/15 text-primary font-medium";
    if (progress >= 50) return "bg-primary/10 text-primary/80";
    return "bg-background-light/80 text-text-secondary";
  };

  const handleEdit = () => {
    onEdit(habit);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.01, y: -2 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="w-full"
    >
      <Card
        className={`border border-border/30 shadow-sm hover:shadow-md overflow-hidden relative ${getCardBackground()}`}
      >
        <CardContent className="p-5 sm:p-6">
          {/* Card Header with Habit Name & Type */}
          <div className="flex items-start justify-between mb-4 relative">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="bg-primary/10 p-1.5 rounded-md"
                >
                  {habit.frequency === "daily" ? (
                    <CalendarDays className="h-3.5 w-3.5 text-primary" />
                  ) : (
                    <CalendarClock className="h-3.5 w-3.5 text-primary" />
                  )}
                </motion.div>
                <motion.div 
                  initial={{ x: -5, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-xs capitalize text-text-secondary bg-background-light/80 px-2 py-0.5 rounded-full"
                >
                  {habit.frequency}
                </motion.div>
              </div>
              
              <h3 
                className="text-base sm:text-lg font-semibold text-text-primary mb-1 transition-colors duration-300 hover:text-primary flex items-center gap-1.5 cursor-pointer"
                onClick={handleEdit}
              >
                <span className="truncate">{habit.name}</span>
                {progress >= 80 && (
                  <Sparkles className="h-4 w-4 text-primary" />
                )}
              </h3>
            </div>
            
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              onClick={(e) => {
                e.stopPropagation();
                handleEdit();
              }}
              className="flex items-center justify-center bg-background/70 border border-border/50 rounded-full p-1.5 text-xs hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
            >
              <Pencil className="h-3 w-3 text-text-secondary" />
            </motion.button>
          </div>
          
          {/* Stats Row */}
          <div className="flex items-center flex-wrap gap-3 mb-4">
            {streakCount > 0 && (
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-1.5"
              >
                <Award className={`h-3.5 w-3.5 ${getStreakColor()}`} />
                <span className={`text-xs ${getStreakColor()}`}>
                  {streakCount} day{streakCount !== 1 ? 's' : ''}
                </span>
              </motion.div>
            )}
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-1.5"
            >
              <TrendingUp className="h-3.5 w-3.5 text-text-secondary" />
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${getProgressColor()}`}>
                {Math.round(progress)}%
              </span>
            </motion.div>
            
            <div className="ml-auto flex gap-1">
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setViewMode("dots");
                }}
                className={`flex items-center justify-center rounded-full p-1 text-xs transition-all duration-200 ${
                  viewMode === "dots" 
                    ? "bg-primary/20 text-primary" 
                    : "bg-background-light/50 text-text-secondary hover:bg-background-light"
                }`}
              >
                <Circle className="h-3 w-3" />
              </motion.button>
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setViewMode("grid");
                }}
                className={`flex items-center justify-center rounded-full p-1 text-xs transition-all duration-200 ${
                  viewMode === "grid" 
                    ? "bg-primary/20 text-primary" 
                    : "bg-background-light/50 text-text-secondary hover:bg-background-light"
                }`}
              >
                <LayoutGrid className="h-3 w-3" />
              </motion.button>
            </div>
          </div>
          
          {/* Habit Progress Grid */}
          <div className="pt-3 border-t border-border/20">
            <HabitDayGrid
              habitId={habit.id}
              habitLogs={habitLogs}
              onLogHabit={onLogHabit}
              viewMode={viewMode}
              frequency={habit.frequency}
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
