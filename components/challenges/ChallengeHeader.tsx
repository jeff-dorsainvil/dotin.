"use client";

import React, { useState } from 'react';
import { format, formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Users,
  Trophy,
  Share2,
  Bell,
  TrendingUp,
  Info,
  CheckSquare,
  Star,
  Sparkles,
  BarChart,
  Clock,
  Lock,
  Globe,
  UserCircle2,
  ChevronLeft,
} from "lucide-react";
import { Challenge } from '@/types/challenge';

// Simple Progress component since we don't have @/components/ui/progress
interface ProgressProps {
  value: number;
  className?: string;
  indicatorClassName?: string;
}

function Progress({ value, className = "", indicatorClassName = "" }: Readonly<ProgressProps>) {
  const clampedValue = Math.max(0, Math.min(100, value));
  
  return (
    <div className={`w-full bg-muted rounded-full overflow-hidden ${className}`}>
      <div 
        className={`bg-gradient-to-r from-indigo-500 to-purple-600 h-full transition-all duration-300 ${indicatorClassName}`}
        style={{ width: `${clampedValue}%` }}
      />
    </div>
  );
}

interface ChallengeHeaderProps {
  challenge?: Partial<Challenge> & {
    privacy?: "public" | "private" | "friends";
  };
  isParticipant: boolean;
  isCreator: boolean;
  joining: boolean;
  participantsCount: number;
  longestStreak: number;
  handleJoinChallenge: () => void;
  userStreak?: number;
  progressPercentage?: number;
}

export function ChallengeHeader({
  challenge,
  isParticipant,
  isCreator,
  joining,
  participantsCount,
  longestStreak,
  handleJoinChallenge,
  userStreak = 0,
  progressPercentage = 0
}: Readonly<ChallengeHeaderProps>) {
  const [showJoinTooltip, setShowJoinTooltip] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  const shareChallenge = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const navigateToAllChallenges = () => {
    router.push('/challenges');
  };

  // Display remaining days or "Ongoing" if no end date
  const timeRemaining = challenge?.end_date 
    ? formatDistanceToNow(new Date(challenge.end_date), { addSuffix: false })
    : "Ongoing";

  // Privacy icon mapping (map visibility to privacy)
  const privacy = challenge?.privacy || 
    (challenge?.visibility === 'public' ? 'public' : 
     challenge?.visibility === 'private' ? 'private' : 
     challenge?.visibility === 'friends_only' ? 'friends' : undefined);
     
  const privacyIcon = {
    public: <Globe className="h-3.5 w-3.5 text-emerald-400" />,
    private: <Lock className="h-3.5 w-3.5 text-amber-400" />,
    friends: <UserCircle2 className="h-3.5 w-3.5 text-blue-400" />
  };
  
  return (
    <div className="relative w-full mb-8">
      {/* Background accents */}
      {/* <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl -z-10 opacity-80"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-indigo-500/5 via-purple-500/5 to-transparent rounded-full blur-3xl -z-10 opacity-60"></div> */}
      
      {/* Header Content */}
      <div className="space-y-6">
        {/* Back button and category */}
        <div className="flex items-center justify-between">
          <Button
            onClick={navigateToAllChallenges}
            variant="ghost"
            className="flex items-center gap-1.5 px-3 py-2 text-sm rounded-full transition-colors bg-background/50 hover:bg-background/90 text-muted-foreground hover:text-foreground  border border-border/30"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Challenges</span>
          </Button>
          
          <Badge 
            variant="outline" 
            className="bg-primary/10 text-primary border-primary/20 font-medium px-3 py-1"
          >
            {challenge?.category ?? "Challenge"}
          </Badge>
        </div>
        
        {/* Title and status row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-1">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              {privacy && (
                <div className="flex items-center text-xs text-muted-foreground gap-1.5 bg-background/60 px-2 py-1 rounded-full  border border-border/20">
                  {privacyIcon[privacy]}
                  <span className="capitalize">{privacy}</span>
                </div>
              )}
              
              <Badge variant="outline" className={`
                px-2.5 py-0.5 rounded-full text-xs font-medium 
                ${challenge?.status === "active" 
                  ? "text-emerald-500 border-emerald-500/20 bg-emerald-500/10" 
                  : challenge?.status === "completed" 
                  ? "text-blue-500 border-blue-500/20 bg-blue-500/10" 
                  : "text-rose-500 border-rose-500/20 bg-rose-500/10"}
              `}>
                <div className="flex items-center gap-1.5">
                  {challenge?.status === "active" && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  )}
                  {(challenge?.status || "").charAt(0).toUpperCase() + 
                  (challenge?.status || "").slice(1)}
                </div>
              </Badge>
            </div>
            
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 text-transparent bg-clip-text leading-tight">
              {challenge?.title}
            </h1>
          </div>
          
          <div className="flex items-center gap-2.5">
            {isParticipant ? (
              <div className="relative">
                <Badge className="bg-primary/20 text-primary font-medium px-4 py-1.5 rounded-full flex items-center gap-1.5 border-primary/20 ">
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  <span>Participating</span>
                </Badge>
              </div>
            ) : (
              <div className="relative" 
                   onMouseEnter={() => setShowJoinTooltip(true)}
                   onMouseLeave={() => setShowJoinTooltip(false)}>
                <Button 
                  onClick={handleJoinChallenge} 
                  disabled={joining}
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium rounded-full h-9 px-4"
                >
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4" />
                    {joining ? "Joining..." : "Join Challenge"}
                  </div>
                </Button>
                {showJoinTooltip && !joining && (
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-background border border-border text-xs text-muted-foreground rounded-lg shadow-lg whitespace-nowrap z-10">
                    Start building your habit streak!
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-background border-r border-b border-border rotate-45"></div>
                  </div>
                )}
              </div>
            )}
            
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    size="icon" 
                    variant="outline" 
                    className="rounded-full h-9 w-9  border-border/50 hover:border-border hover:bg-primary/5"
                    onClick={shareChallenge}
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="bg-background border border-border">
                  <p className="text-xs">{copied ? "Copied to clipboard!" : "Share challenge"}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            
            {isParticipant && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      size="icon" 
                      variant="outline" 
                      className="rounded-full h-9 w-9  border-border/50 hover:border-border hover:bg-primary/5"
                    >
                      <Bell className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="bg-background border border-border">
                    <p className="text-xs">Get reminders</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        </div>
        
        {/* User Progress Bar - Only shown for participants */}
        {isParticipant && (
          <div className="bg-backgroun/50 border border-border/40 px-5 py-4 rounded-xl ">
            <div className="flex justify-between items-center mb-2 text-sm">
              <span className="text-muted-foreground font-medium">Your progress</span>
              <span className="font-semibold text-primary">{progressPercentage}% complete</span>
            </div>
            <Progress 
              value={progressPercentage} 
              className="h-3" 
            />
          </div>
        )}
        
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Creator Info */}
          <div className="flex items-center gap-4 bg-background/80 border border-border/40 px-5 py-4 rounded-xl ">
            <Avatar className="h-12 w-12 border-2 border-indigo-500/20 ring-2 ring-white/10">
              <AvatarFallback className="bg-indigo-100 text-indigo-700 text-lg font-semibold">
                {challenge?.creator?.username?.charAt(0) ?? "?"}
              </AvatarFallback>
              {challenge?.creator?.avatar_url && (
                <AvatarImage 
                  src={challenge?.creator?.avatar_url} 
                  alt={challenge?.creator?.username ?? "Creator"} 
                />
              )}
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="text-sm truncate">
                Created by <span className="font-medium">@{challenge?.creator?.username ?? "Anonymous"}</span>
                {isCreator && (
                  <Badge className="ml-2 px-1.5 py-0 text-[10px] bg-primary/10 text-primary border-primary/20">
                    You
                  </Badge>
                )}
              </div>
              {challenge?.created_at && (
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  <Clock className="h-3.5 w-3.5 mr-1.5" />
                  <span>{format(new Date(challenge.created_at), "MMM d, yyyy")}</span>
                </div>
              )}
            </div>
          </div>
          
          {/* Challenge Stats */}
          <div className="grid grid-cols-3 gap-3">
            <StatCard 
              icon={<Users className="h-4 w-4 text-indigo-400" />}
              label="Participants"
              value={participantsCount}
              tooltipContent="People joining this challenge"
            />
            
            <StatCard 
              icon={<Calendar className="h-4 w-4 text-violet-400" />}
              label="Remaining"
              value={timeRemaining}
              tooltipContent={challenge?.end_date ? 
                `Ends on ${format(new Date(challenge.end_date), "MMM d, yyyy")}` : 
                "Ongoing challenge with no end date"
              }
            />
            
            <StatCard 
              icon={<Trophy className="h-4 w-4 text-amber-400" />}
              label="Top Streak"
              value={`${longestStreak}d`}
              highlight={true}
              tooltipContent="Longest streak in this challenge"
            />
          </div>
        </div>
        
        {/* User Streak Display - Only shown for participants */}
        {isParticipant && userStreak > 0 && (
          <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/5 border border-indigo-500/20 rounded-xl p-4 flex items-center ">
            <div className="flex-1">
              <div className="text-sm font-medium text-primary">Your current streak</div>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center">
                  {[...Array(Math.min(userStreak, 5))].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400 -mr-1" />
                  ))}
                </div>
                <span className="text-2xl font-bold">{userStreak}</span>
                <span className="text-muted-foreground text-sm">days</span>
                {userStreak >= 5 && (
                  <Badge className="bg-gradient-to-r from-amber-500 to-yellow-500 border-none text-white text-xs px-2 py-0.5 ml-2 ">
                    On fire!
                  </Badge>
                )}
              </div>
            </div>
            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center border border-indigo-500/30 shadow-inner">
              <Sparkles className="h-6 w-6 text-yellow-400" />
            </div>
          </div>
        )}
        
        {/* Navigation Tabs */}
        <TabsList className="transparent border border-border/40 p-1.5 gap-2 rounded-full overflow-hidden ">
          <TabsTrigger 
            value="feed" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-full h-9 px-4 data-[state=active]:"
          >
            <div className="flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4" />
              <span>Activity Feed</span>
            </div>
          </TabsTrigger>
          
          {isParticipant && (
            <TabsTrigger 
              value="progress"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-full h-9 px-4 data-[state=active]:"
            >
              <div className="flex items-center gap-1.5">
                <CheckSquare className="h-4 w-4" />
                <span>My Progress</span>
              </div>
            </TabsTrigger>
          )}
          
          <TabsTrigger 
            value="leaderboard"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-full h-9 px-4 data-[state=active]:"
          >
            <div className="flex items-center gap-1.5">
              <BarChart className="h-4 w-4" />
              <span>Leaderboard</span>
            </div>
          </TabsTrigger>
          
          <TabsTrigger 
            value="about"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-full h-9 px-4 data-[state=active]:"
          >
            <div className="flex items-center gap-1.5">
              <Info className="h-4 w-4" />
              <span>About</span>
            </div>
          </TabsTrigger>
        </TabsList>
      </div>
    </div>
  );
}

function StatCard({ 
  icon, 
  label, 
  value, 
  highlight = false,
  tooltipContent 
}: Readonly<{ 
  icon: React.ReactNode; 
  label: string; 
  value: string | number; 
  highlight?: boolean;
  tooltipContent?: string;
}>) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className={`
            flex flex-col items-center justify-center gap-1 p-3 rounded-xl
            ${highlight 
              ? 'bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20' 
              : 'bg-background/80 border border-border/40'}
            text-center hover:border-border/80 transition-colors 
          `}>
            <div className={`
              p-2 rounded-full mb-1
              ${highlight ? 'bg-amber-500/20' : 'bg-primary/10'}
            `}>
              {icon}
            </div>
            <div className="font-semibold text-sm">{value}</div>
            <div className="text-muted-foreground text-xs">{label}</div>
          </div>
        </TooltipTrigger>
        {tooltipContent && (
          <TooltipContent side="bottom" className="bg-background border border-border">
            <p className="text-xs">{tooltipContent}</p>
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  );
}
