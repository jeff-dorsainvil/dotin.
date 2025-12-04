import React from 'react';
import { JourneyHeader } from '@/components/challenges/JourneyHeader';
import { ChallengeSearch } from '@/components/challenges/ChallengeSearch';
import { MyChallengeCard } from '@/components/challenges/MyChallengeCard';
import { 
  LoadingState, 
  ErrorState, 
  EmptyState, 
  CreateButton 
} from '@/components/challenges/MyChallengesStates';
import { useMyChallengesView, getSectionTitle } from '@/components/challenges/hooks/useMyChallengesView';
import { ChallengeData } from '@/types/challenge';

// Main Component
export default function MyChallengesView() {
  const { 
    filter, 
    setFilter,
    searchQuery,
    setSearchQuery,
    filteredChallenges,
    loading,
    loadingStates,
    error
  } = useMyChallengesView();

  // Function to render the appropriate content based on state
  const renderContent = () => {
    // Show loading state while fetching initial challenges
    if (loading && loadingStates.challenges) {
      return <LoadingState />;
    }
    
    if (error) {
      return <ErrorState error={error} />;
    }
    
    if (filteredChallenges.length === 0) {
      return <EmptyState searchQuery={searchQuery} filter={filter} />;
    }
    
    return (
      <>
        <h4 className="text-xs uppercase tracking-wider text-blue-400/70 font-medium mb-4">
          {getSectionTitle(filter)}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {/* Show overlay loading indicator when fetching creator data */}
          {loadingStates.creators && (
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center rounded-lg z-10">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
            </div>
          )}
          {filteredChallenges.map((challenge: ChallengeData, index: number) => (
            <MyChallengeCard 
              key={challenge.id} 
              challenge={challenge} 
              filter={filter} 
              index={index} 
            />
          ))}
        </div>
      </>
    );
  };

  return (
    <div className="backdrop-blur-sm rounded-2xl transition-all duration-300 relative overflow-hidden shadow-lg">
      <JourneyHeader filter={filter} setFilter={setFilter} />
      
      <div className="p-6 rounded-b-2xl">
        <ChallengeSearch searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        
        {renderContent()}
        
        {!loading && !error && filter === 'created' && filteredChallenges.length > 0 && (
          <CreateButton />
        )}
      </div>
    </div>
  );
} 