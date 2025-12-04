import React from 'react';
import { motion } from 'framer-motion';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Filter, Globe, Lock, Trophy, Star, Award } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import EntryFeed from '@/components/challenges/EntryFeed';
import ProgressCalendar from './ProgressCalendar';
import EntryForm from './EntryForm';

type FeedTabProps = {
  challenge: any;
  isParticipant: boolean;
  userId: string | null;
  selectedDate: Date;
  showEntryForm: boolean;
  filterValue: 'all' | 'photos' | 'mine' | 'recent';
  daysWithEntries: string[];
  participants: any[];
  currentStreak: number;
  onDateClick: (date: Date) => void;
  onResetEntryForm: () => void;
  onFilterChange: (value: any) => void;
  challengeId: string;
};

export function FeedTab({
  challenge,
  isParticipant,
  userId,
  selectedDate,
  showEntryForm,
  filterValue,
  daysWithEntries,
  participants,
  currentStreak,
  onDateClick,
  onResetEntryForm,
  onFilterChange,
  challengeId
}: Readonly<FeedTabProps>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 relative"
    >
      {/* Main Feed Column - Improved visuals and spacing */}
      <div className="md:col-span-2 space-y-5">
        {/* Enhanced Calendar Card with visual improvements and entry indicators */}
        {isParticipant && (
          <ProgressCalendar
            selectedDate={selectedDate}
            daysWithEntries={daysWithEntries}
            onDateClick={onDateClick}
            challenge={challenge}
          />
        )}

        {/* Entry Form */}
        {isParticipant && showEntryForm && userId && (
          <EntryForm
            challengeId={challengeId}
            userId={userId}
            selectedDate={selectedDate}
            onReset={onResetEntryForm}
            challenge={challenge}
          />
        )}

        {/* Entry Feed Filter */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium">Recent Activity</h3>
          <Select 
            value={filterValue} 
            onValueChange={onFilterChange}
          >
            <SelectTrigger className="w-[120px] h-8 text-xs">
              <Filter className="h-3.5 w-3.5 mr-2" />
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All entries</SelectItem>
              <SelectItem value="photos">With photos</SelectItem>
              {isParticipant && (
                <SelectItem value="mine">My entries</SelectItem>
              )}
              <SelectItem value="recent">Most recent</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        {/* Entry Feed */}
        <EntryFeed 
          challengeId={challengeId}
          currentUserId={userId}
          filter={filterValue}
        />
      </div>
      
      {/* Sidebar Column */}
      <div className="md:col-span-1 space-y-5">
        {/* About the Challenge */}
        <Card className="bg-card/30 border border-border/50">
          <div className="p-5">
            <h3 className="font-medium mb-3">About this Challenge</h3>
            <div className="text-sm text-muted-foreground">
              {challenge?.description}
            </div>
            
            {/* Challenge Stats */}
            <div className="mt-5 space-y-2">
              <div className="text-sm flex items-center justify-between">
                <span className="text-muted-foreground">Category</span>
                <span className="font-medium">{challenge?.category}</span>
              </div>
              <div className="text-sm flex items-center justify-between">
                <span className="text-muted-foreground">Start Date</span>
                <span className="font-medium">{new Date(challenge?.start_date).toLocaleDateString()}</span>
              </div>
              {challenge?.end_date && (
                <div className="text-sm flex items-center justify-between">
                  <span className="text-muted-foreground">End Date</span>
                  <span className="font-medium">{new Date(challenge?.end_date).toLocaleDateString()}</span>
                </div>
              )}
              <div className="text-sm flex items-center justify-between">
                <span className="text-muted-foreground">Visibility</span>
                <span className="font-medium flex items-center">
                  {challenge?.visibility === 'public' ? 
                    <><Globe className="h-3.5 w-3.5 mr-1.5" /> Public</> : 
                    <><Lock className="h-3.5 w-3.5 mr-1.5" /> Private</>}
                </span>
              </div>
              {isParticipant && (
                <div className="text-sm flex items-center justify-between">
                  <span className="text-muted-foreground">Your Streak</span>
                  <span className="font-medium flex items-center">
                    <Trophy className="h-3.5 w-3.5 mr-1.5 text-yellow-500" />
                    {currentStreak} days
                  </span>
                </div>
              )}
            </div>
          </div>
        </Card>
        
        {/* Top Participants Card */}
        {participants.length > 0 && (
          <Card className="bg-card/30 border border-border/50">
            <div className="p-5">
              <h3 className="font-medium mb-3">Top Participants</h3>
              <div className="space-y-3">
                {participants.map((participant, index) => (
                  <div key={participant.user_id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Avatar className="h-8 w-8 border border-primary/20">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {participant.user?.username?.charAt(0) || 'U'}
                          </AvatarFallback>
                        </Avatar>
                        {index === 0 && (
                          <div className="absolute -top-1 -right-1 bg-yellow-500 text-white rounded-full h-4 w-4 flex items-center justify-center">
                            <Award className="h-3 w-3" />
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-medium">{participant.user?.display_name || participant.user?.username}</div>
                        <div className="text-xs text-muted-foreground">
                          {participant.total_check_ins || 0} check-ins
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="text-sm font-semibold flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                        {participant.current_streak || 0}
                        <span className="text-xs text-muted-foreground ml-0.5">days</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}
      </div>
    </motion.div>
  );
} 