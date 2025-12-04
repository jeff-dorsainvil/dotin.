"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/Header";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/contexts/AuthContext";
import { MyHabits } from "@/components/dashboard/MyHabits";
import { MyChallenges } from "@/components/dashboard/MyChallenges";
import { UserStats } from "@/components/dashboard/UserStats";
import { AiSuggestions } from "@/components/dashboard/AiSuggestions";
import { BarChart3, Trophy, Rocket, Flame, Award, CalendarClock, Zap } from "lucide-react";
import { useHabits } from "@/hooks/useHabits";
import { useMyChallenges } from "@/hooks/useMyChallenges";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardPage() {
  const { user } = useAuth();
  const email = user?.email ?? "";
  const [activeView, setActiveView] = useState<"overview" | "stats" | "feed">("overview");
  const { habits } = useHabits(user?.id ?? "");
  const { challenges } = useMyChallenges(user?.id ?? "");

  const handleViewChange = (view: "overview" | "stats" | "feed") => {
    setActiveView(view);
  };

  // Calculate quick stats
  const activeHabits = habits.length; // Assume all habits are active for now
  const completedHabitsToday = habits.filter(habit => habit.isCompleted).length;
  const totalChallenges = challenges.length;
  const longestStreak = habits.length > 0 
    ? Math.max(...habits.map(habit => habit.streak ?? 0), 0)
    : 0;

  return (
    <Layout>
      <div className="container mx-auto pb-16">
        <DashboardHeader 
          activeView={activeView} 
          onViewChange={handleViewChange} 
          subtitle={activeView === "overview" ? "What is your goal today?" : 
                  activeView === "stats" ? "Track your progress" : 
                  "Connect with others"}
        />
        
        {activeView === "overview" && (
          <>
            
            {/* Quick Stats Overview */}
            <div className="mb-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Habit Completion */}
                <Card className="border-border/40 shadow-sm bg-background hover:bg-muted/20 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-muted-foreground text-xs">Today's Habits</p>
                        <p className="text-2xl font-semibold mt-1">{completedHabitsToday} / {activeHabits}</p>
                      </div>
                      <div className="p-2 rounded-md bg-primary/10 text-primary">
                        <CalendarClock className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="mt-2 h-1.5 w-full bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all duration-300"
                        style={{ width: activeHabits > 0 ? `${(completedHabitsToday / activeHabits) * 100}%` : '0%' }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Streak */}
                <Card className="border-border/40 shadow-sm bg-background hover:bg-muted/20 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-muted-foreground text-xs">Longest Streak</p>
                        <p className="text-2xl font-semibold mt-1">{longestStreak} days</p>
                      </div>
                      <div className="p-2 rounded-md bg-orange-500/10 text-orange-500">
                        <Flame className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="h-1 w-full mt-2"></div>
                  </CardContent>
                </Card>
                
                {/* Active Challenges */}
                <Card className="border-border/40 shadow-sm bg-background hover:bg-muted/20 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-muted-foreground text-xs">Active Challenges</p>
                        <p className="text-2xl font-semibold mt-1">{totalChallenges}</p>
                      </div>
                      <div className="p-2 rounded-md bg-purple-500/10 text-purple-500">
                        <Award className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="h-1 w-full mt-2"></div>
                  </CardContent>
                </Card>
                
                {/* Current Focus */}
                <Card className="border-border/40 shadow-sm bg-background hover:bg-muted/20 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-start">
                      <div className="flex-1 min-w-0 mr-3">
                        <p className="text-muted-foreground text-xs">Daily Focus</p>
                        <div className="relative">
                          <p className="text-lg font-semibold mt-1 truncate pr-1">
                            {habits.find(h => h.streak && h.streak > 0)?.name || "Add a habit"}
                          </p>
                        </div>
                      </div>
                      <div className="p-2 rounded-md bg-blue-500/10 text-blue-500 flex-shrink-0">
                        <Zap className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="h-1 w-full mt-2"></div>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Habits & Challenges */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-1.5 px-1">
                    <Rocket className="h-4 w-4 text-primary" />
                    <span>Today's Focus</span>
                  </h3>
                  <MyHabits userId={user?.id ?? ""} />
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-1.5 px-1">
                    <Trophy className="h-4 w-4 text-primary" />
                    <span>Active Challenges</span>
                  </h3>
                  <MyChallenges userId={user?.id ?? ""} />
                </div>
              </div>
              
              {/* Right Column - Insights & Suggestions */}
              <div className="space-y-6">
                
                <div>
                  <AiSuggestions userId={user?.id ?? ""} />
                </div>
              </div>
            </div>
          </>
        )}

        {activeView === "stats" && (
          <>
            <div className="mb-4 flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-blue-500/10 text-blue-500">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-semibold">My Detailed Statistics</h2>
            </div>
            <div className="mb-6">
              <UserStats userId={user?.id ?? ""} />
            </div>
          </>
        )}

        {activeView === "feed" && (
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Feed</h2>
            <p className="text-gray-500">Feed content coming soon...</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
