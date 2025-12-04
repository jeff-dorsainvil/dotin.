import { format, startOfWeek, endOfWeek, eachWeekOfInterval, addDays, isSameWeek, isSameDay } from "date-fns";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { getDaysInLastThirty } from "../../lib/date-utils";
import { motion } from "framer-motion";
import { Check, Calendar, CircleDot } from "lucide-react";

interface HabitDayGridProps {
  habitId: string;
  habitLogs: string[];
  onLogHabit: (habitId: string, date: string) => void;
  viewMode: "dots" | "grid";
  frequency?: "daily" | "weekly";
}

export function HabitDayGrid({
  habitId,
  habitLogs,
  onLogHabit,
  viewMode = "dots",
  frequency = "daily",
}: Readonly<HabitDayGridProps>) {
  const isHabitCompleted = (date: string) => habitLogs.includes(date);
  
  // Get days for the last 30 days for daily habits
  const days = getDaysInLastThirty();
  
  // Get weeks for the last ~2 months for weekly habits
  const getWeeks = () => {
    const today = new Date();
    const twoMonthsAgo = addDays(today, -56); // ~8 weeks
    
    return eachWeekOfInterval({
      start: twoMonthsAgo,
      end: today
    }, {
      weekStartsOn: 1 // Monday
    }); // Keep in ascending order (oldest first)
  };
  
  const weeks = getWeeks();
  
  // For grouping daily habit days into visual weeks (now in ascending order)
  const groupedDays: Date[][] = [];
  // Use days directly without reversing for ascending order (oldest first)
  for (let i = 0; i < days.length; i += 7) {
    groupedDays.push(days.slice(i, Math.min(i + 7, days.length)));
  }
  
  // Check if week has been completed
  const isWeekCompleted = (weekStart: Date) => {
    const weekEnd = endOfWeek(weekStart);
    const currentDay = new Date(weekStart);
    
    while (currentDay <= weekEnd) {
      const dateStr = format(currentDay, "yyyy-MM-dd");
      if (isHabitCompleted(dateStr)) {
        return true;
      }
      currentDay.setDate(currentDay.getDate() + 1);
    }
    
    return false;
  };
  
  // Logs the habit for the current date (weekly) or the specific date (daily)
  const handleLogHabit = (date: Date) => {
    if (frequency === "weekly") {
      // For weekly habits, we use the start of the week as the key date
      const weekStart = startOfWeek(date, { weekStartsOn: 1 });
      onLogHabit(habitId, format(weekStart, "yyyy-MM-dd"));
    } else {
      // For daily habits, use the exact date
      onLogHabit(habitId, format(date, "yyyy-MM-dd"));
    }
  };

  // Weekly Dots View - now in ascending order
  const WeeklyDotsView = () => (
    <div className="flex flex-wrap gap-3 mt-2">
      {weeks.map((weekStart, idx) => {
        const dateStr = format(weekStart, "yyyy-MM-dd");
        const isCompleted = isWeekCompleted(weekStart);
        const isCurrentWeek = isSameWeek(new Date(), weekStart, { weekStartsOn: 1 });
        const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
        
        return (
          <TooltipProvider key={dateStr}>
            <Tooltip delayDuration={150}>
              <TooltipTrigger asChild>
                <motion.div 
                  className={`flex items-center gap-2 pr-1 pl-0.5 py-0.5 rounded-full transition-all duration-200 ${
                    isCompleted
                      ? 'bg-primary/10'
                      : isCurrentWeek
                        ? 'bg-background-light/80 ring-1 ring-primary/20'
                        : 'hover:bg-background-light/50'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.button
                    className={`flex items-center justify-center ${
                      isCompleted
                        ? 'text-primary'
                        : isCurrentWeek
                          ? 'text-primary/60'
                          : 'text-text-secondary/50 hover:text-text-secondary'
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLogHabit(weekStart);
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <CircleDot className={`h-4 w-4 ${
                      isCompleted 
                        ? 'fill-primary/30' 
                        : 'fill-transparent'
                    }`} />
                  </motion.button>
                  
                  <div className={`text-xs whitespace-nowrap ${
                    isCompleted 
                      ? 'text-primary/90 font-medium' 
                      : isCurrentWeek 
                        ? 'text-text-primary' 
                        : 'text-text-secondary'
                  }`}>
                    W{format(weekStart, "w")} {format(weekStart, "MMM d")}-{format(weekEnd, "d")}
                  </div>
                </motion.div>
              </TooltipTrigger>
              <TooltipContent
                side="top"
                className="bg-background/90 backdrop-blur-sm border-border text-text-primary p-2"
              >
                <div className="text-xs">
                  <p className="font-medium">{format(weekStart, "MMMM d")} - {format(weekEnd, "MMMM d, yyyy")}</p>
                  <p className={`mt-1 ${isCompleted ? "text-primary" : "text-text-secondary"}`}>
                    {isCompleted ? "Completed ✓" : "Not completed yet"}
                  </p>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      })}
    </div>
  );

  // Daily Dot View - with ascending order
  const DailyDotsView = () => (
    <div className="grid grid-cols-12 gap-1 mt-3">
      {days.map((day) => {
        const dateStr = format(day, "yyyy-MM-dd");
        const isCompleted = isHabitCompleted(dateStr);
        const isToday = isSameDay(new Date(), day);
        
        // Helper function to determine button text color
        const getButtonTextColor = () => {
          if (isCompleted) return 'text-primary';
          if (isToday) return 'text-primary/60';
          return 'text-text-secondary/50 hover:text-text-secondary';
        };
        
        return (
          <TooltipProvider key={dateStr}>
            <Tooltip delayDuration={150}>
              <TooltipTrigger asChild>
                <motion.button
                  className={`flex items-center justify-center ${getButtonTextColor()}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLogHabit(day);
                  }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <CircleDot className={`h-3.5 w-3.5 ${
                    isCompleted 
                      ? 'fill-primary/30' 
                      : 'fill-transparent'
                  }`} />
                </motion.button>
              </TooltipTrigger>
              <TooltipContent
                side="top"
                className="bg-background/90 backdrop-blur-sm border-border text-text-primary p-2"
              >
                <p className="text-xs font-medium">{format(day, "EEEE")}</p>
                <p className="text-xs">{format(day, "MMMM d, yyyy")}</p>
                <p className="text-xs mt-1 text-primary">
                  {isCompleted ? "Completed ✓" : "Not completed yet"}
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      })}
    </div>
  );

  // Weekly Grid View - now in ascending order
  const WeeklyGridView = () => (
    <div className="flex flex-wrap gap-2 mt-2">
      {weeks.map((weekStart, index) => {
        const dateStr = format(weekStart, "yyyy-MM-dd");
        const isCompleted = isWeekCompleted(weekStart);
        const isCurrentWeek = isSameWeek(new Date(), weekStart, { weekStartsOn: 1 });
        const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
        
        return (
          <TooltipProvider key={dateStr}>
            <Tooltip delayDuration={150}>
              <TooltipTrigger asChild>
                <motion.button
                  className={`flex items-center justify-between px-2.5 py-1.5 rounded-md transition-colors duration-200 w-[110px] ${
                    isCompleted
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : isCurrentWeek
                        ? "bg-background-light/80 border border-primary/30 text-text-primary"
                        : "bg-background-light/40 border border-border/40 text-text-secondary hover:bg-background-light/60"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLogHabit(weekStart);
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className={`text-xs whitespace-nowrap ${isCompleted ? "font-medium" : ""}`}>
                    W{format(weekStart, "w")} {format(weekStart, "MMM d")}-{format(weekEnd, "d")}
                  </span>
                  
                  {isCompleted ? (
                    <Check className="h-3.5 w-3.5 ml-1 flex-shrink-0" />
                  ) : isCurrentWeek ? (
                    <div className="h-1.5 w-1.5 rounded-full bg-primary/60 ml-1 flex-shrink-0"></div>
                  ) : null}
                </motion.button>
              </TooltipTrigger>
              <TooltipContent side="top" className="bg-background/90 backdrop-blur-sm text-text-primary p-2">
                <div className="text-xs">
                  <p className="font-medium">{format(weekStart, "MMMM d")} - {format(weekEnd, "MMMM d, yyyy")}</p>
                  <p className={`mt-1 ${isCompleted ? "text-primary" : "text-text-secondary"}`}>
                    {isCompleted ? "Completed ✓" : "Not completed yet"}
                  </p>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      })}
    </div>
  );

  // Daily Grid View - keeping the existing implementation
  const DailyGridView = () => (
    <div className="mt-3">
      <div className="grid grid-cols-7 mb-1">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
          <div key={i} className="text-[10px] text-center text-text-secondary font-medium">
            {day}
          </div>
        ))}
      </div>
      
      <div className="space-y-1">
        {groupedDays.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-cols-7 gap-1">
            {week.map((day, index) => {
              const dateStr = format(day, "yyyy-MM-dd");
              const isCompleted = isHabitCompleted(dateStr);
              const isToday = isSameDay(new Date(), day);
              
              return (
                <TooltipProvider key={dateStr}>
                  <Tooltip delayDuration={150}>
                    <TooltipTrigger asChild>
                      <motion.button
                        className={`flex items-center justify-center w-full aspect-square rounded-sm text-[10px] font-medium ${
                          isCompleted
                            ? "bg-primary/20 text-primary"
                            : isToday
                              ? "bg-background-light/80 border border-primary/40 text-primary"
                              : "bg-background-light/30 border border-border/30 text-text-secondary hover:bg-background-light/50"
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLogHabit(day);
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {format(day, "d")}
                        
                        {isCompleted && (
                          <div className="absolute w-1.5 h-1.5 bg-primary rounded-full bottom-0.5"></div>
                        )}
                      </motion.button>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="bg-background/90 backdrop-blur-sm text-text-primary p-2">
                      <p className="text-xs font-medium">{format(day, "EEEE")}</p>
                      <p className="text-xs">{format(day, "MMMM d, yyyy")}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );

  const renderView = () => {
    if (frequency === "weekly") {
      return viewMode === "dots" ? <WeeklyDotsView /> : <WeeklyGridView />;
    } else {
      return viewMode === "dots" ? <DailyDotsView /> : <DailyGridView />;
    }
  };

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-medium text-text-secondary">
          {frequency === "weekly" ? "Weekly Progress" : "Daily Progress"}
        </h4>
        <span className="text-xs text-text-secondary">
          {habitLogs.length} completion{habitLogs.length !== 1 ? 's' : ''}
        </span>
      </div>
      
      <motion.div
        key={`${viewMode}-${frequency}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {renderView()}
      </motion.div>
      
      <div className="flex justify-between items-center mt-3 pt-2 border-t border-border/20 text-[9px] text-text-secondary">
        <div>
          {frequency === "weekly" 
            ? format(weeks[0], "MMM d") 
            : format(days[0], "MMM d")
          }
        </div>
        <div>Today</div>
      </div>
    </div>
  );
}
