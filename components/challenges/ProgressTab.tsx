import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckSquare, Flame, CalendarCheck, CheckCircle, TrendingUp, Award, Target, Calendar, ChevronDown, ChevronUp, BarChart3 } from 'lucide-react';
import EntryFeed from '@/components/challenges/EntryFeed';
import { format } from 'date-fns';

type ProgressTabProps = {
  progressPercentage: number;
  currentStreak: number;
  daysWithEntries: string[];
  userId: string | null;
  challengeId: string;
  onCheckInClick: () => void;
};

export function ProgressTab({
  progressPercentage,
  currentStreak,
  daysWithEntries,
  userId,
  challengeId,
  onCheckInClick
}: ProgressTabProps) {
  const [showAllEntries, setShowAllEntries] = useState(false);
  const today = new Date();
  
  
  const getProgressColor = () => {
    if (progressPercentage > 75) return "bg-green-500";
    if (progressPercentage > 50) return "bg-amber-500";
    return "bg-primary";
  };
  
  const toggleShowAllEntries = () => {
    setShowAllEntries(prev => !prev);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="space-y-6"
    >
      {/* Header Section */}
      <Card className="border-border/40 bg-background overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-semibold text-text-primary">My Progress Dashboard</h2>
              <p className="text-muted-foreground text-sm">Track your challenge journey</p>
            </div>
            <div className="bg-background-light px-3 py-1.5 rounded-md border border-border/40 text-sm text-text-secondary">
              {format(today, 'MMMM d, yyyy')}
            </div>
          </div>
          
          {/* Today's Check-in Card */}
          <Card className="mb-6 border-border/40 bg-background-light/50">
            <CardContent className="p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-2 rounded-md bg-primary/10 text-primary">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-medium text-text-primary">Today's Progress</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {daysWithEntries.includes(format(today, 'yyyy-MM-dd')) 
                      ? "You've already checked in today! Great job keeping up your streak."
                      : "You haven't checked in today yet. Don't break your streak!"}
                  </p>
                </div>
                <Button 
                  onClick={onCheckInClick}
                  variant={daysWithEntries.includes(format(today, 'yyyy-MM-dd')) ? "secondary" : "default"}
                  className="transition-all duration-200"
                  disabled={daysWithEntries.includes(format(today, 'yyyy-MM-dd'))}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  {daysWithEntries.includes(format(today, 'yyyy-MM-dd')) ? 'Checked In' : 'Check In Now'}
                </Button>
              </div>
            </CardContent>
          </Card>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Streak Card */}
            <Card className="border-border/40 shadow-sm bg-background hover:bg-muted/20 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-xs">Current Streak</p>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-2xl font-semibold">{currentStreak}</span>
                      <span className="text-muted-foreground text-xs">days</span>
                    </div>
                  </div>
                  <div className="p-2 rounded-md bg-orange-500/10 text-orange-500">
                    <Flame className="h-4 w-4" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {currentStreak > 7 
                    ? "Impressive streak! Keep it up!" 
                    : currentStreak > 0 
                      ? "Good start! Aim for a week!"
                      : "Start your streak today!"}
                </p>
              </CardContent>
            </Card>
            
            {/* Completion Card */}
            <Card className="border-border/40 shadow-sm bg-background hover:bg-muted/20 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-xs">Completion</p>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-2xl font-semibold">{progressPercentage}%</span>
                      <span className="text-muted-foreground text-xs">complete</span>
                    </div>
                  </div>
                  <div className="p-2 rounded-md bg-green-500/10 text-green-500">
                    <Target className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3 h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${getProgressColor()} rounded-full transition-all duration-300`}
                    style={{ width: `${Math.max(5, progressPercentage)}%` }}
                  />
                </div>
              </CardContent>
            </Card>
            
            {/* Total Entries Card */}
            <Card className="border-border/40 shadow-sm bg-background hover:bg-muted/20 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-xs">Total Entries</p>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-2xl font-semibold">{daysWithEntries.length}</span>
                      <span className="text-muted-foreground text-xs">check-ins</span>
                    </div>
                  </div>
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <CalendarCheck className="h-4 w-4" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {daysWithEntries.length > 10 
                    ? "Great consistency! You're building a habit." 
                    : "Every check-in builds your habit!"}
                </p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
      
      {/* Activity Timeline */}
      <Card className="border-border/40 bg-background shadow-sm overflow-hidden">
        <CardContent className="px-6 py-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-md bg-primary/10 text-primary">
                <BarChart3 className="h-4 w-4" />
              </div>
              <h3 className="text-base font-medium text-text-primary">Progress Timeline</h3>
            </div>
            {daysWithEntries.length > 5 && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-primary hover:text-primary/80 gap-1"
                onClick={toggleShowAllEntries}
              >
                {showAllEntries ? (
                  <>Show less <ChevronUp className="h-4 w-4" /></>
                ) : (
                  <>View all entries <ChevronDown className="h-4 w-4" /></>
                )}
              </Button>
            )}
          </div>
          
          <div className="border-t border-border/40 -mx-6 mb-4"></div>
          
          {daysWithEntries.length > 0 ? (
            <div className="relative pl-8">
              <div className="absolute left-3 top-0 bottom-0 w-[2px] bg-background-light rounded-full"></div>
              
              {(showAllEntries ? [...daysWithEntries].reverse() : daysWithEntries.slice(-5).reverse()).map((dateString, index) => {
                const date = new Date(dateString);
                const isLatest = !showAllEntries ? index === 0 : index === 0;
                
                let dayNumber;
                if (showAllEntries) {
                  const sortedDates = [...daysWithEntries].sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
                  dayNumber = sortedDates.indexOf(dateString) + 1;
                } else {
                  dayNumber = daysWithEntries.length - index;
                }
                
                return (
                  <motion.div 
                    key={dateString} 
                    className="mb-4 relative group"
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="absolute left-[-22px] top-0 w-4 h-4 rounded-full bg-background-light border-2 border-primary group-hover:border-primary transition-colors z-10">
                      {isLatest && (
                        <div className="absolute inset-[-3px] rounded-full border-2 border-primary/30 animate-ping" style={{animationDuration: '3s'}}></div>
                      )}
                    </div>
                    <div className="bg-background-light/30 rounded-md p-3 border border-border/30 hover:border-primary/20 transition-all duration-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-text-primary">
                          {format(date, 'MMMM d, yyyy')}
                        </span>
                        {isLatest && 
                          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                            Latest Entry
                          </span>
                        }
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {isLatest 
                          ? "You've successfully completed today's challenge" 
                          : `Check-in recorded for day ${dayNumber} of your challenge journey`}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
              
              {daysWithEntries.length > 5 && !showAllEntries && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2 text-primary border-border/40 w-full gap-1"
                  onClick={toggleShowAllEntries}
                >
                  View all {daysWithEntries.length} entries <ChevronDown className="h-4 w-4" />
                </Button>
              )}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-4">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-text-primary font-medium text-base mb-2">No entries yet</h4>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                You haven't created any entries for this challenge yet. 
                Start your journey by checking in with your progress today!
              </p>
              <Button 
                onClick={onCheckInClick}
                className="mt-4"
              >
                <CheckCircle className="mr-2 h-4 w-4" />
                Create Your First Entry
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* My Entries Section */}
      <Card className="border-border/40 bg-background shadow-sm overflow-hidden">
        <CardContent className="px-6 py-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-md bg-secondary/10 text-secondary">
              <Award className="h-4 w-4" />
            </div>
            <h3 className="text-base font-medium text-text-primary">My Progress Journal</h3>
          </div>
          
          <div className="border-t border-border/40 -mx-6 mb-4"></div>
          
          <EntryFeed
            challengeId={challengeId}
            userId={userId}
            currentUserId={userId}
            filter="mine"
          />
        </CardContent>
      </Card>
    </motion.div>
  );
} 