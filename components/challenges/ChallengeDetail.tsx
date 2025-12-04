"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { AnimatePresence } from 'framer-motion';

// Import our custom hooks and components
import { useChallengeData } from './hooks/useChallengeData';
import { useParticipantData } from './hooks/useParticipantData';
import { useProgressTracking } from './hooks/useProgressTracking';
import { ChallengeHeader } from './ChallengeHeader';
import { FeedTab } from './FeedTab';
import { AboutTab } from './AboutTab';
import { ProgressTab } from './ProgressTab';
import { LeaderboardTab } from './LeaderboardTab';
import { ScrollTopButton } from './ScrollTopButton';
import { Challenge, Participant } from '@/types/challenge';

type ChallengeDetailProps = {
  id: string;
};

export default function ChallengeDetail({ id }: Readonly<ChallengeDetailProps>) {
  const router = useRouter();
  
  // Use our custom hooks
  const { 
    challenge, 
    isParticipant, 
    isCreator, 
    loading, 
    error,
    joining,
    userId,
    handleJoinChallenge 
  } = useChallengeData(id);
  
  const {
    participants,
    participantsCount,
    longestStreak
  } = useParticipantData(id);
  
  const {
    daysWithEntries,
    progressPercentage,
    currentStreak
  } = useProgressTracking(id, userId, challenge);
  
  // Component state
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showEntryForm, setShowEntryForm] = useState(false);
  const [filterValue, setFilterValue] = useState<'all' | 'photos' | 'mine' | 'recent'>('all');
  
  // Refs
  const mainContainerRef = useRef<HTMLDivElement>(null);
  
  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Navigate back to challenges page when Escape key is pressed
      if (e.key === 'Escape') {
        router.push('/challenges');
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router]);
  
  // Handle scrolling UI
  React.useEffect(() => {
    const handleScroll = () => {
      if (mainContainerRef.current) {
        setShowScrollTop(mainContainerRef.current.scrollTop > 500);
      }
    };
    
    const container = mainContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);
  
  const scrollToTop = () => {
    if (mainContainerRef.current) {
      mainContainerRef.current.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };
  
  // Handle date selection
  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setShowEntryForm(true);
  };
  
  // Reset the entry form
  const resetEntryForm = () => {
    setShowEntryForm(false);
  };

  // Loading and error states
  if (loading) {
    return <div className="p-8 text-center">Loading challenge details...</div>;
  }
  
  if (error) {
    return (
      <div className="p-8 text-center">
        <div className="text-red-500 mb-4">{error}</div>
        <Button variant="outline" onClick={() => router.push('/challenges')}>
          Back to Challenges
        </Button>
      </div>
    );
  }
  
  if (!challenge) {
    return <div className="p-8 text-center">Challenge not found</div>;
  }
  
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden" ref={mainContainerRef}>
      <Tabs 
        defaultValue="feed" 
        className="w-full"
      >
        <ChallengeHeader 
          challenge={challenge}
          isParticipant={isParticipant}
          isCreator={isCreator}
          joining={joining}
          participantsCount={participantsCount}
          longestStreak={longestStreak}
          handleJoinChallenge={handleJoinChallenge}
        />

        <div className="container max-w-7xl px-4 py-6 md:py-8 lg:py-10">
          <AnimatePresence mode="wait" initial={false}>
            <TabsContent key="feed" value="feed">
              <FeedTab 
                challenge={challenge as Challenge}
                isParticipant={isParticipant}
                userId={userId}
                selectedDate={selectedDate}
                showEntryForm={showEntryForm}
                filterValue={filterValue}
                daysWithEntries={daysWithEntries}
                participants={participants as Participant[]}
                currentStreak={currentStreak}
                onDateClick={handleDateClick}
                onResetEntryForm={resetEntryForm}
                onFilterChange={setFilterValue}
                challengeId={id}
              />
            </TabsContent>
            
            <TabsContent key="about" value="about">
              <AboutTab 
                challenge={challenge as Challenge}
                isParticipant={isParticipant}
                joining={joining}
                handleJoinChallenge={handleJoinChallenge}
              />
            </TabsContent>
            
            {isParticipant && (
              <TabsContent key="progress" value="progress">
                <ProgressTab 
                  progressPercentage={progressPercentage}
                  currentStreak={currentStreak}
                  daysWithEntries={daysWithEntries}
                  userId={userId}
                  challengeId={id}
                  onCheckInClick={() => handleDateClick(new Date())}
                />
              </TabsContent>
            )}
            
            <TabsContent key="leaderboard" value="leaderboard">
              <LeaderboardTab 
                participants={participants as Participant[]}
                userId={userId}
                challengeId={id}
              />
            </TabsContent>
          </AnimatePresence>
        </div>
      </Tabs>
      
      <ScrollTopButton isVisible={showScrollTop} onClick={scrollToTop} />
    </div>
  );
} 