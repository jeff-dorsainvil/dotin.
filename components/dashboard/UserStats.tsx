"use client";

import { 
  BarChart3, 
  Flame, 
  Award, 
  Calendar,
  TrendingUp,
  Star,
  Zap,
  Clock,
  CheckCircle2,
  Users
} from "lucide-react";
import { useHabits } from "@/hooks/useHabits";
import { useMyChallenges } from "@/hooks/useMyChallenges";
import { Progress } from "@/components/ui/progress";
import { useStatsCalculation } from "@/hooks/useStatsCalculation";
import { useSubscriptionLimits } from "@/hooks/useSubscriptionLimits";
import { StatCard } from "./StatCard";
import { DetailCard } from "./DetailCard";
import { InfoItem } from "./InfoItem";

interface UserStatsProps {
  userId: string;
}

export function UserStats({ userId }: Readonly<UserStatsProps>) {
  const { habits, isLoading: habitsLoading } = useHabits(userId);
  const { challenges, isLoading: challengesLoading } = useMyChallenges(userId);
  
  const isLoading = habitsLoading || challengesLoading;
  
  const stats = useStatsCalculation(habits);
  const subscription = useSubscriptionLimits(challenges.length);
  
  // Calculate average challenge progress
  const averageChallengeProgress = challenges.length > 0
    ? Math.round(challenges.reduce((sum, challenge) => sum + challenge.progress_percentage, 0) / challenges.length)
    : 0;
  
  // If loading, show skeleton UI
  if (isLoading) {
    return (
      <div className="rounded-lg overflow-hidden border border-border bg-background shadow-sm">
        <div className="h-1.5 bg-gradient-to-r from-blue-400/80 via-blue-500 to-blue-400/80"></div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((index) => (
              <div key={index} className="animate-pulse">
                <div className="h-16 bg-muted rounded-lg"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <div className="rounded-lg overflow-hidden bg-background shadow-sm">
        <div className="py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard
              title="Total Habits"
              value={stats.totalHabits}
              icon={<Calendar className="h-4 w-4" />}
              iconColor="text-indigo-500"
              iconBgColor="bg-indigo-500/10"
              subtitle={`${stats.completedHabitsToday} completed today`}
            />
            
            <StatCard
              title="Longest Streak"
              value={`${stats.longestStreak} day${stats.longestStreak !== 1 ? 's' : ''}`}
              icon={<Flame className="h-4 w-4" />}
              iconColor="text-orange-500"
              iconBgColor="bg-orange-500/10"
              subtitle={stats.habitWithLongestStreak 
                ? stats.habitWithLongestStreak.name
                : 'No streaks yet'}
            />
            
            <StatCard
              title="Challenges"
              value={challenges.length}
              icon={<Award className="h-4 w-4" />}
              iconColor="text-purple-500"
              iconBgColor="bg-purple-500/10"
              subtitle={`${averageChallengeProgress}% avg. progress`}
            />
            
            <StatCard
              title="Completion Rate"
              value={`${stats.totalCompletion}%`}
              icon={<TrendingUp className="h-4 w-4" />}
              iconColor="text-green-500"
              iconBgColor="bg-green-500/10"
              subtitle="Today's habits completed"
            />
          </div>
        </div>
      </div>
      
      {/* Additional Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Subscription Details */}
        <DetailCard
          title="Subscription Details" 
          icon={<Star className="h-5 w-5" />}
          iconColor="text-amber-500" 
          iconBgColor="bg-amber-500/10"
        >
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-muted-foreground">Current Plan</span>
              <span className="text-sm font-medium">
                {subscription.userTier === "premium" 
                  ? "Premium" 
                  : subscription.userTier === "standard" 
                  ? "Standard" 
                  : "Free"}
              </span>
            </div>
            <Progress 
              value={subscription.tierProgress} 
              className="h-1.5" 
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <InfoItem 
              label="Challenge Limit"
              value={subscription.challengeLimit}
            />
            <InfoItem 
              label="AI Suggestions"
              value={subscription.aiSuggestionsLeft}
            />
          </div>
          
          {subscription.showUpgradeLink && (
            <div className="mt-2 pt-2 border-t border-border/40">
              <a 
                href="/upgrade" 
                className="text-xs text-primary hover:text-primary/80 transition-colors"
              >
                Upgrade to unlock more features →
              </a>
            </div>
          )}
        </DetailCard>
        
        {/* Habit Insights */}
        <DetailCard
          title="Habit Insights" 
          icon={<Zap className="h-5 w-5" />}
          iconColor="text-blue-500" 
          iconBgColor="bg-blue-500/10"
        >
          <div className="grid grid-cols-2 gap-4">
            <InfoItem 
              label="Days Tracking"
              value={`${stats.daysTracking} day${stats.daysTracking !== 1 ? 's' : ''}`}
              icon={<Clock className="h-3.5 w-3.5 text-muted-foreground" />}
            />
            
            <InfoItem 
              label="Avg. Completions"
              value={`${stats.totalHabits > 0 ? stats.totalCompletion : 0}% daily`}
              icon={<CheckCircle2 className="h-3.5 w-3.5 text-muted-foreground" />}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <InfoItem 
              label="Challenges Left"
              value={subscription.challengesLeft}
              icon={<Users className="h-3.5 w-3.5 text-muted-foreground" />}
            />
            
            <InfoItem 
              label="Since"
              value={stats.formattedStartDate}
              icon={<Calendar className="h-3.5 w-3.5 text-muted-foreground" />}
            />
          </div>
        </DetailCard>
      </div>
    </div>
  );
} 