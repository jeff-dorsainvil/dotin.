"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, isPast, addMonths, subMonths } from 'date-fns';
import EntryForm from './EntryForm';

type ProgressTrackerProps = {
  challengeId: string;
};

export default function ProgressTracker({ challengeId }: Readonly<ProgressTrackerProps>) {
  const [isParticipant, setIsParticipant] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [checkingIn, setCheckingIn] = useState(false);
  const [progressEntries, setProgressEntries] = useState<any[]>([]);
  const [challenge, setChallenge] = useState<any>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [stats, setStats] = useState({
    currentStreak: 0,
    completionRate: 0,
    totalEntries: 0
  });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedEntry, setSelectedEntry] = useState<any>(null);
  const [showEntryForm, setShowEntryForm] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  
  const fetchChallengeAndProgress = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const supabase = createClient();
      
      // Get the current user
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setIsParticipant(false);
        setLoading(false);
        return;
      }
      
      const userId = session.user.id;
      setUserId(userId);
      
      // Check if the user is a participant
      const { data: participationData } = await supabase
        .from('user_challenges')
        .select('*')
        .eq('user_id', userId)
        .eq('challenge_id', challengeId)
        .single();
      
      setIsParticipant(!!participationData);
      
      if (!participationData) {
        setLoading(false);
        return;
      }
      
      // Fetch challenge details
      const { data: challengeData } = await supabase
        .from('challenges')
        .select('*')
        .eq('id', challengeId)
        .single();
      
      setChallenge(challengeData);
      
      // Fetch progress entries
      const { data: entriesData } = await supabase
        .from('progress_entries')
        .select('*')
        .eq('user_id', userId)
        .eq('challenge_id', challengeId)
        .order('entry_date', { ascending: false });
      
      setProgressEntries(entriesData || []);
      
      // Calculate stats
      if (entriesData && entriesData.length > 0) {
        // Calculate current streak
        let streak = 0;
        const sortedEntries = [...entriesData].sort((a, b) => 
          new Date(b.entry_date).getTime() - new Date(a.entry_date).getTime()
        );
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        // Check if there's an entry for today
        const hasTodayEntry = sortedEntries.some(entry => 
          isSameDay(new Date(entry.entry_date), today)
        );
        
        // Start from today or yesterday based on whether there's an entry for today
        let currentDate = hasTodayEntry ? today : new Date(today);
        currentDate.setDate(currentDate.getDate() - (hasTodayEntry ? 0 : 1));
        
        // Count consecutive days with entries
        for (let i = 0; i < sortedEntries.length; i++) {
          const entryDate = new Date(sortedEntries[i].entry_date);
          entryDate.setHours(0, 0, 0, 0);
          
          if (isSameDay(entryDate, currentDate)) {
            streak++;
            currentDate.setDate(currentDate.getDate() - 1);
          } else if (entryDate < currentDate) {
            // If we find an entry that's before currentDate (meaning we missed days), break
            break;
          }
        }
        
        // Calculate completion rate
        const startDate = new Date(challenge?.start_date);
        startDate.setHours(0, 0, 0, 0);
        
        // Calculate total days since start (excluding future days)
        const totalDays = Math.max(1, Math.floor(
          (Math.min(today.getTime(), challenge?.end_date ? new Date(challenge.end_date).getTime() : today.getTime()) - 
           startDate.getTime()) / (1000 * 60 * 60 * 24)
        ) + 1);
        
        const completionRate = Math.min(100, Math.round((entriesData.length / totalDays) * 100));
        
        setStats({
          currentStreak: streak,
          completionRate: completionRate,
          totalEntries: entriesData.length
        });
      }
      
    } catch (err: any) {
      console.error('Error fetching progress:', err);
      setError(err.message || 'Failed to load progress data');
    } finally {
      setLoading(false);
    }
  }, [challenge?.end_date, challenge?.start_date, challengeId]);
  
  useEffect(() => {
    fetchChallengeAndProgress();
  }, [challengeId, fetchChallengeAndProgress]);
  
  
  const handleCheckIn = async () => {
    setSelectedDate(new Date());
    setSelectedEntry(null);
    setShowEntryForm(true);
  };
  
  const getDaysInMonth = () => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    return eachDayOfInterval({ start, end });
  };
  
  const hasEntryForDay = (day: Date) => {
    return progressEntries.some((entry) => 
      isSameDay(new Date(entry.entry_date), day)
    );
  };
  
  const getEntryForDay = (day: Date) => {
    return progressEntries.find((entry) => 
      isSameDay(new Date(entry.entry_date), day)
    );
  };
  
  const isStarted = () => {
    if (!challenge?.start_date) return true;
    const startDate = new Date(challenge.start_date);
    startDate.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return startDate <= today;
  };
  
  const isEnded = () => {
    if (!challenge?.end_date) return false;
    const endDate = new Date(challenge.end_date);
    endDate.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return endDate < today;
  };
  
  const canCheckInToday = () => {
    if (!isParticipant || !isStarted() || isEnded()) return false;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Check if already checked in today
    return !hasEntryForDay(today);
  };
  
  const nextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };
  
  const prevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };
  
  const handleDayClick = (day: Date) => {
    const entry = getEntryForDay(day);
    setSelectedDate(day);
    setSelectedEntry(entry);
    setShowEntryForm(true);
  };
  
  const handleEntrySubmitted = () => {
    fetchChallengeAndProgress();
    setShowEntryForm(false);
  };
  
  if (loading) {
    return <div className="flex justify-center py-10">Loading progress tracker...</div>;
  }
  
  if (!isParticipant) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Progress Tracker</CardTitle>
          <CardDescription>
            Join this challenge to track your progress
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }
  
  return (
    <>
      {showEntryForm && selectedDate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md">
            <EntryForm
              challengeId={challengeId}
              selectedDate={selectedDate}
              existingEntry={selectedEntry}
              onEntrySubmitted={handleEntrySubmitted}
              onClose={() => setShowEntryForm(false)}
            />
          </div>
        </div>
      )}
      
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Your Progress</CardTitle>
              <CardDescription>
                Track your progress in this challenge
              </CardDescription>
            </div>
            
            {canCheckInToday() && (
              <Button
                onClick={handleCheckIn}
                disabled={checkingIn}
                className="flex items-center gap-2"
              >
                <CheckCircle2 className="h-4 w-4" />
                {checkingIn ? 'Checking in...' : 'Check in for Today'}
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="flex items-center p-3 mb-4 bg-red-50 text-red-600 rounded-md text-sm">
              <AlertCircle className="h-4 w-4 mr-2" />
              {error}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-muted p-4 rounded-md">
              <div className="text-muted-foreground text-sm mb-1">Current Streak</div>
              <div className="text-2xl font-bold">{stats.currentStreak} days</div>
            </div>
            
            <div className="bg-muted p-4 rounded-md">
              <div className="text-muted-foreground text-sm mb-1">Completion Rate</div>
              <div className="text-2xl font-bold">{stats.completionRate}%</div>
            </div>
            
            <div className="bg-muted p-4 rounded-md">
              <div className="text-muted-foreground text-sm mb-1">Total Check-ins</div>
              <div className="text-2xl font-bold">{stats.totalEntries}</div>
            </div>
          </div>
          
          <div className="mb-4 flex justify-between items-center">
            <Button variant="outline" size="sm" onClick={prevMonth}>
              Previous
            </Button>
            <div className="font-medium">
              {format(currentMonth, 'MMMM yyyy')}
            </div>
            <Button variant="outline" size="sm" onClick={nextMonth}>
              Next
            </Button>
          </div>
          
          <div className="grid grid-cols-7 gap-1 text-center text-sm mb-2">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>
          
          <div className="grid grid-cols-7 gap-1">
            {getDaysInMonth().map((day, i) => {
              const hasEntry = hasEntryForDay(day);
              const isPastDay = isPast(day) && !isToday(day);
              const isStartedDay = challenge?.start_date ? day >= new Date(challenge.start_date) : true;
              const isEndedDay = challenge?.end_date ? day > new Date(challenge.end_date) : false;
              const isClickable = isParticipant && isStartedDay && !isEndedDay;
              
              return (
                <div
                  key={i}
                  onClick={() => isClickable && handleDayClick(day)}
                  className={`aspect-square flex items-center justify-center rounded-md text-sm ${
                    isToday(day) 
                      ? 'border-2 border-primary' 
                      : 'border border-muted'
                  } ${
                    hasEntry 
                      ? 'bg-green-500 text-white' 
                      : isPastDay && isStartedDay && !isEndedDay
                        ? 'bg-red-100' 
                        : ''
                  } ${
                    isClickable ? 'cursor-pointer hover:bg-muted' : 'cursor-default'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <span>{format(day, 'd')}</span>
                    {hasEntry && <CheckCircle2 className="h-3 w-3 mt-1" />}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </>
  );
} 