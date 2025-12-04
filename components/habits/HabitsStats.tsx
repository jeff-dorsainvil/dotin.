import { Card, CardContent } from "@/components/ui/card";
import { Rocket, CheckCircle2, CalendarClock } from "lucide-react";

interface HabitsStatsProps {
  statsData: {
    totalHabits: number;
    activeHabits: number;
    completedToday: number;
    longestStreak: number;
    progressPercentage: string;
  };
}

export function HabitsStats({ statsData }: HabitsStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Total habits */}
      <Card className="border-border/40 shadow-sm bg-background hover:bg-muted/20 transition-colors">
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-muted-foreground text-xs">Total Habits</p>
              <p className="text-2xl font-semibold mt-1">{statsData.totalHabits}</p>
            </div>
            <div className="p-2 rounded-md bg-primary/10 text-primary">
              <Rocket className="h-4 w-4" />
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Today's completion */}
      <Card className="border-border/40 shadow-sm bg-background hover:bg-muted/20 transition-colors">
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-muted-foreground text-xs">Today's Progress</p>
              <p className="text-2xl font-semibold mt-1">{statsData.completedToday} / {statsData.activeHabits}</p>
            </div>
            <div className="p-2 rounded-md bg-green-500/10 text-green-500">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2 h-1.5 w-full bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500 rounded-full transition-all duration-300"
              style={{ width: statsData.progressPercentage }}
            ></div>
          </div>
        </CardContent>
      </Card>
      
      {/* Longest streak */}
      <Card className="border-border/40 shadow-sm bg-background hover:bg-muted/20 transition-colors">
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-muted-foreground text-xs">Longest Streak</p>
              <p className="text-2xl font-semibold mt-1">{statsData.longestStreak} days</p>
            </div>
            <div className="p-2 rounded-md bg-orange-500/10 text-orange-500">
              <CalendarClock className="h-4 w-4" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 