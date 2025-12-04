"use client";

import { 
  BarChart, 
  Calendar, 
  ArrowUpCircle, 
  ArrowDownCircle,
  CheckCircle2,
  SigmaSquare,
  Link2,
  BadgeCheck,
  BarChartHorizontal
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { useHabits } from "@/hooks/useHabits";
import { useHabitInsights } from "@/hooks/useHabitInsights";
import { Badge } from "@/components/ui/badge";

interface WeeklyInsightsProps {
  userId: string;
}

export function WeeklyInsights({ userId }: Readonly<WeeklyInsightsProps>) {
  const { habits, isLoading: habitsLoading } = useHabits(userId);
  const insights = useHabitInsights(userId, habits);
  
  const isLoading = habitsLoading || insights.isLoading;
  
  // If loading, show skeleton UI
  if (isLoading) {
    return (
      <Card className="border-border/40 shadow-sm bg-background-main">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-blue-500/10 text-blue-500">
              <BarChartHorizontal className="h-5 w-5" />
            </div>
            <CardTitle className="text-lg">Weekly Habit Insights</CardTitle>
          </div>
          <CardDescription>Analysis of your habit performance this week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="animate-pulse space-y-2">
              <div className="h-4 bg-muted rounded-lg w-1/3"></div>
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((index) => (
                  <div key={index} className="h-24 bg-muted rounded-lg"></div>
                ))}
              </div>
            </div>
            <div className="animate-pulse space-y-2">
              <div className="h-4 bg-muted rounded-lg w-1/4"></div>
              <div className="h-20 bg-muted rounded-lg"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  // Handle error state
  if (insights.error) {
    return (
      <Card className="border-border/40 shadow-sm bg-background-main">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-red-500/10 text-red-500">
              <BarChartHorizontal className="h-5 w-5" />
            </div>
            <CardTitle className="text-lg">Weekly Habit Insights</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6 text-muted-foreground">
            <p>Unable to load insights. Please try again later.</p>
            <p className="text-sm mt-1">{insights.error}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // If no habits, show empty state
  if (habits.length === 0) {
    return (
      <Card className="border-border/40 shadow-sm bg-background-main">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-blue-500/10 text-blue-500">
              <BarChartHorizontal className="h-5 w-5" />
            </div>
            <CardTitle className="text-lg">Weekly Habit Insights</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6 text-muted-foreground">
            <p>Start tracking habits to see weekly insights.</p>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <Card className="border-none shadow-sm bg-background-main">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-blue-500/10 text-blue-500">
            <BarChartHorizontal className="h-5 w-5" />
          </div>
          <CardTitle className="text-lg">Weekly Habit Insights</CardTitle>
        </div>
        <CardDescription>Analysis of your habit performance this week</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Daily Performance */}
          <div>
            <h3 className="text-sm font-medium flex items-center gap-1.5 mb-4">
              <Calendar className="h-4 w-4 text-blue-500" />
              <span>Daily Performance</span>
            </h3>
            
            <div className="flex flex-col gap-3">
              {/* Performance Cards - Column Layout */}
              <div className="flex flex-col space-y-3">
                {/* Best Day */}
                {insights.bestPerformingDay && (
                  <div className="bg-background-main border border-border/40 p-3 rounded-lg flex-1">
                    <div className="flex items-center gap-1.5 mb-2">
                      <div className="p-1 rounded-full bg-green-500/10">
                        <BadgeCheck className="h-3.5 w-3.5 text-green-500" />
                      </div>
                      <div className="text-xs font-medium">Best Day</div>
                    </div>
                    <div className="font-semibold text-lg">{insights.bestPerformingDay.day}</div>
                    <div className="h-1.5 mt-2 rounded-full bg-muted overflow-hidden">
                      <div 
                        className="h-full bg-green-500/80 rounded-full" 
                        style={{ width: `${insights.bestPerformingDay.completionRate}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1.5">
                      {insights.bestPerformingDay.completedHabits} of {insights.bestPerformingDay.totalHabits} habits completed
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex flex-col space-y-3">
                {/* Needs Improvement */}
                {insights.worstPerformingDay && (
                  <div className="bg-background-main border border-border/40 p-3 rounded-lg flex-1">
                    <div className="flex items-center gap-1.5 mb-2">
                      <div className="p-1 rounded-full bg-orange-500/10">
                        <ArrowDownCircle className="h-3.5 w-3.5 text-orange-500" />
                      </div>
                      <div className="text-xs font-medium">Needs Improvement</div>
                    </div>
                    <div className="font-semibold text-lg">{insights.worstPerformingDay.day}</div>
                    <div className="h-1.5 mt-2 rounded-full bg-muted overflow-hidden">
                      <div 
                        className="h-full bg-orange-500/80 rounded-full" 
                        style={{ width: `${insights.worstPerformingDay.completionRate}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1.5">
                      {insights.worstPerformingDay.completedHabits} of {insights.worstPerformingDay.totalHabits} habits completed
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex flex-col space-y-3">
                {/* Weekly Average */}
                <div className="bg-background-main border border-border/40 p-3 rounded-lg flex-1">
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="p-1 rounded-full bg-blue-500/10">
                      <SigmaSquare className="h-3.5 w-3.5 text-blue-500" />
                    </div>
                    <div className="text-xs font-medium">Weekly Average</div>
                  </div>
                  <div className="font-semibold text-lg">
                    {Math.round(
                      insights.dailyCompletionRates.reduce(
                        (sum, day) => sum + day.completionRate, 0
                      ) / Math.max(insights.dailyCompletionRates.length, 1)
                    )}%
                  </div>
                  <div className="flex items-center gap-0.5 mt-2">
                    {insights.dailyCompletionRates.map((day) => (
                      <div 
                        key={day.day} 
                        className="flex-1 h-1.5 rounded-sm" 
                        style={{ 
                          backgroundColor: `rgba(37, 99, 235, ${day.completionRate / 100})`,
                          opacity: day.completionRate > 0 ? 1 : 0.2
                        }}
                        title={`${day.day}: ${Math.round(day.completionRate)}%`}
                      />
                    ))}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1.5">
                    Days of the week completion rate
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <hr className="border-t border-border/40 my-4" />
          
          {/* Most Consistent Habits */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-blue-500" />
              <span>Most Consistent Habits</span>
            </h3>
            
            <div className="space-y-2">
              {insights.mostConsistentHabits.length > 0 ? (
                insights.mostConsistentHabits.map((habit) => (
                  <div key={habit.habitId} className="flex items-center gap-2 py-1 px-2 rounded-md hover:bg-muted/20 transition-colors">
                    <Badge 
                      variant={habit.consistencyRate >= 70 ? "default" : "outline"}
                      className={habit.consistencyRate >= 70 ? "bg-green-500/80" : ""}
                    >
                      {Math.round(habit.consistencyRate)}%
                    </Badge>
                    <span className="text-sm truncate">{habit.habitName}</span>
                    <span className="text-xs text-muted-foreground ml-auto">
                      {habit.daysCompleted} of 7 days
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-sm text-muted-foreground">
                  Not enough data to determine consistent habits yet.
                </div>
              )}
            </div>
          </div>
          
          {/* Habit Pairing Recommendations */}
          {insights.recommendedPairings.length > 0 && (
            <>
              <hr className="border-t border-border/40 my-4" />
              
              <div className="space-y-3">
                <h3 className="text-sm font-medium flex items-center gap-1.5">
                  <Link2 className="h-4 w-4 text-blue-500" />
                  <span>Habit Pairing Recommendations</span>
                </h3>
                
                <div className="space-y-2">
                  {insights.recommendedPairings.map((pairing, index) => (
                    <div key={index} className="p-2 rounded-md bg-muted/20 border border-border/40">
                      <div className="flex items-start gap-2">
                        <div className="p-1 rounded-md bg-blue-500/10 shrink-0 mt-0.5">
                          <Link2 className="h-3 w-3 text-blue-500" />
                        </div>
                        <div>
                          <div className="text-sm font-medium">
                            {pairing.primary} + {pairing.secondary}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            Try pairing these habits together for better consistency.
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
} 