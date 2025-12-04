import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger
} from "@/components/ui/tabs";
import {
  Trophy,
  Flame,
  CheckCircle,
  Users,
  Filter,
  Search,
  CalendarClock,
  Medal,
  Award,
  Star,
  TrendingUp
} from 'lucide-react';
import { format } from 'date-fns';
import { Participant } from '@/types/challenge';

type LeaderboardTabProps = {
  participants: Participant[];
  userId: string | null;
  challengeId: string;
};

export function LeaderboardTab({
  participants,
  userId,
  challengeId,
}: LeaderboardTabProps) {
  const [sortBy, setSortBy] = useState<'streak' | 'check_ins'>('streak');
  
  // Sort participants based on current sorting preference
  const sortedParticipants = [...participants].sort((a, b) => {
    if (sortBy === 'streak') {
      return b.current_streak - a.current_streak;
    } else {
      return b.total_check_ins - a.total_check_ins;
    }
  });

  // Identify top 3 participants for special treatment
  const topThreeIds = sortedParticipants.slice(0, 3).map(p => p.user_id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="space-y-6"
    >
      {/* Leaderboard Header */}
      <Card className="border-border/40 bg-background shadow-sm overflow-hidden">
        <div className="h-1 bg-secondary"></div>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-md bg-secondary/10 text-secondary">
                <Trophy className="h-4 w-4" />
              </div>
              <h2 className="text-xl font-semibold text-text-primary">Challenge Leaderboard</h2>
            </div>
            
            <p className="text-muted-foreground text-sm max-w-2xl">
              See who's leading the challenge with the longest streaks and most consistent check-ins.
              Keep going to climb the ranks!
            </p>
            
            {/* Tabs for different sorting options */}
            <Tabs 
              defaultValue="streak" 
              className="w-full" 
              onValueChange={(value) => setSortBy(value as 'streak' | 'check_ins')}
            >
              <TabsList className="bg-background-light p-1 gap-1 border border-border/40 inline-flex w-auto">
                <TabsTrigger 
                  value="streak" 
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <div className="flex items-center gap-1.5">
                    <Flame className="h-3.5 w-3.5" />
                    <span>By Streak</span>
                  </div>
                </TabsTrigger>
                
                <TabsTrigger 
                  value="check_ins"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="h-3.5 w-3.5" />
                    <span>By Check-ins</span>
                  </div>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardContent>
      </Card>
      
      {/* Participant Rows */}
      <Card className="border-border/40 bg-background shadow-sm overflow-hidden">
        <CardContent className="p-0">
          {/* Column Headers */}
          <div className="grid grid-cols-12 gap-2 px-4 py-3 bg-background-light/40 text-xs text-muted-foreground font-medium border-b border-border/40">
            <div className="col-span-1 text-center">#</div>
            <div className="col-span-6 sm:col-span-5">PARTICIPANT</div>
            <div className="col-span-2 sm:col-span-2 text-center">
              {sortBy === 'streak' ? 'STREAK' : 'CHECK-INS'}
            </div>
            <div className="hidden sm:block sm:col-span-2 text-center">JOINED</div>
            <div className="col-span-3 sm:col-span-2 text-center">RANK</div>
          </div>
          
          {/* Participant List */}
          {sortedParticipants.length > 0 ? (
            <div className="divide-y divide-border/40">
              {sortedParticipants.map((participant, index) => {
                const isCurrentUser = participant.user_id === userId;
                const isTop3 = topThreeIds.includes(participant.user_id);
                const rank = index + 1;
                
                // Determine medal for top 3
                let medal = null;
                if (rank === 1) medal = <Trophy className="h-4 w-4 text-secondary" />;
                else if (rank === 2) medal = <Medal className="h-4 w-4 text-gray-400" />;
                else if (rank === 3) medal = <Medal className="h-4 w-4 text-orange-600" />;
                
                return (
                  <div 
                    key={participant.user_id}
                    className={`
                      grid grid-cols-12 gap-2 px-4 py-3 text-sm items-center
                      ${isCurrentUser ? 'bg-primary/5 border-l-2 border-l-primary' : ''}
                      ${isTop3 && !isCurrentUser ? 'bg-secondary/5' : ''}
                      hover:bg-background-light/20 transition-colors
                    `}
                  >
                    {/* Rank Number */}
                    <div className="col-span-1 text-center font-bold text-muted-foreground">
                      {rank}
                    </div>
                    
                    {/* User Info */}
                    <div className="col-span-6 sm:col-span-5 flex items-center gap-3">
                      <Avatar className="h-8 w-8 border border-border">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {participant.user.username.charAt(0).toUpperCase()}
                        </AvatarFallback>
                        {participant.user.profile_picture_url && (
                          <AvatarImage 
                            src={participant.user.profile_picture_url} 
                            alt={participant.user.username} 
                          />
                        )}
                      </Avatar>
                      <div>
                        <div className="font-medium text-text-primary flex items-center gap-2">
                          {participant.user.display_name || participant.user.username}
                          {isCurrentUser && (
                            <Badge variant="secondary" className="px-2 py-0 h-5 text-xs bg-primary/10 text-primary hover:bg-primary/15 border-none">
                              You
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">@{participant.user.username}</div>
                      </div>
                    </div>
                    
                    {/* Streak or Check-ins */}
                    <div className="col-span-2 sm:col-span-2 text-center">
                      {sortBy === 'streak' ? (
                        <div className="flex justify-center items-center gap-1">
                          <span className={`font-bold ${participant.current_streak > 0 ? 'text-orange-500' : 'text-muted-foreground'}`}>
                            {participant.current_streak}
                          </span>
                          {participant.current_streak > 0 && (
                            <Flame className="h-3.5 w-3.5 text-orange-500" />
                          )}
                        </div>
                      ) : (
                        <div className="flex justify-center items-center gap-1">
                          <span className="font-bold text-primary">
                            {participant.total_check_ins}
                          </span>
                          <CheckCircle className="h-3.5 w-3.5 text-primary" />
                        </div>
                      )}
                    </div>
                    
                    {/* Joined Date */}
                    <div className="hidden sm:block sm:col-span-2 text-center text-xs text-muted-foreground">
                      {format(new Date(participant.joined_at), 'MMM d, yyyy')}
                    </div>
                    
                    {/* Rank Badge */}
                    <div className="col-span-3 sm:col-span-2 flex justify-center">
                      {medal ? (
                        <div className="flex items-center gap-1">
                          {medal}
                          <span className={`text-xs font-bold ${
                            rank === 1 ? 'text-secondary' : 
                            rank === 2 ? 'text-gray-400' : 
                            rank === 3 ? 'text-orange-600' : 
                            'text-muted-foreground'
                          }`}>
                            {rank === 1 ? 'GOLD' : rank === 2 ? 'SILVER' : 'BRONZE'}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center px-2 py-1 rounded-full bg-background-light text-xs text-muted-foreground">
                          Challenger
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-10 text-center text-muted-foreground">
              <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-text-primary font-medium text-base mb-2">No participants yet</h4>
              <p className="text-sm max-w-md mx-auto">
                Be the first to join this challenge and start tracking your progress!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Motivational Section */}
      {userId && (
        <Card className="border-border/40 bg-background overflow-hidden shadow-sm">
          <div className="h-1 bg-orange-500"></div>
          <CardContent className="p-5 flex items-center">
            <div className="flex-1">
              <h3 className="text-base font-medium text-text-primary mb-1">Keep your streak going!</h3>
              <p className="text-sm text-muted-foreground">
                Consistency is key to reaching your goals and climbing the leaderboard.
              </p>
            </div>
            <div className="h-12 w-12 rounded-full bg-orange-500/10 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
} 