import React from 'react';
import { Zap, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import AISuggestedChallenges from "@/components/challenges/AISuggestedChallenges";
import TrendingChallenges from "@/components/challenges/TrendingChallenges";
import CreateChallengeCallout from "@/components/challenges/CreateChallengeCallout";
import { NavigationOption } from '../hooks/useNavigation';
import { ChallengesGrid } from '../ChallengesGrid';
import { useChallengesView } from '../hooks/useChallengesView';

interface AllChallengesViewProps {
  onNavClick: (nav: NavigationOption) => void;
}

export default function AllChallengesView({ onNavClick }: Readonly<AllChallengesViewProps>) {
  const {
    viewMode,
    setViewMode,
    sortOption,
    challenges,
    loading,
    error,
    filter,
    joinedCount,
    handleJoinChallenge,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    resetFilters,
    CATEGORIES,
    sortedChallenges,
    getTimeInfo,
    handleTabChange,
    handleSortChange,
    shouldShowEmptyState
  } = useChallengesView();
  
  return (
    <>
      {/* AI Suggested Challenges Section */}
      <div className="backdrop-blur-sm bg-gradient-to-br rounded-2xl transition-all duration-300 hover:border-white/15 relative overflow-hidden group mt-16">
        <div className="relative overflow-hidden rounded-t-2xl px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-indigo-500/20 to-violet-500/20 p-2 rounded-full shadow-lg ring-1 ring-indigo-500/30">
                <Zap className="h-5 w-5 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">AI Suggested Challenges</h3>
            </div>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-xs text-muted-foreground hover:text-white hover:bg-white/10 px-3 py-1 h-auto rounded-full"
              onClick={() => onNavClick("ai-suggested")}
            >
              <span className="flex items-center">
                <span className="h-3 w-3 mr-1">→</span> View All
              </span>
            </Button>
          </div>
          <p className="text-muted-foreground text-sm mt-2 ml-10">Personalized recommendations based on your interests and goals</p>
        </div>
        
        <div>
          <AISuggestedChallenges />
        </div>
      </div>
      
      {/* Trending Challenges Section */}
      <div className="backdrop-blur-sm bg-gradient-to-br rounded-2xl transition-all duration-300 hover:border-white/15 relative overflow-hidden group">  
        <div className="relative overflow-hidden rounded-t-2xl px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-slate-600/20 to-slate-500/20 p-2 rounded-full">
                <TrendingUp className="h-5 w-5 text-slate-300" />
              </div>
              <h3 className="text-lg font-semibold text-white">Trending Challenges</h3>
            </div>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-xs text-muted-foreground hover:text-white hover:bg-white/10 px-3 py-1 h-auto rounded-full"
              onClick={() => onNavClick("popular")}
            >
              <span className="flex items-center">
                <span className="h-3 w-3 mr-1">→</span> View All
              </span>
            </Button>
          </div>
          <p className="text-muted-foreground text-sm mt-2 ml-10">Popular challenges that are gaining traction in the community</p>
        </div>
        
        <div>
          <TrendingChallenges />
        </div>
      </div>
      
      {/* Create Challenge Callout Section */}
      <div className="backdrop-blur-sm bg-gradient-to-br rounded-2xl transition-all duration-300 hover:border-white/15 relative overflow-hidden group">
        <div>
          <CreateChallengeCallout />
        </div>
      </div>
      
      {/* All Challenges Grid - Using the dedicated component */}
      <ChallengesGrid 
        viewMode={viewMode}
        setViewMode={setViewMode}
        sortOption={sortOption}
        challenges={challenges}
        loading={loading}
        error={error}
        filter={filter}
        joinedCount={joinedCount}
        handleJoinChallenge={handleJoinChallenge}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        handleTabChange={handleTabChange}
        handleSortChange={handleSortChange}
        resetFilters={resetFilters}
        CATEGORIES={CATEGORIES}
        sortedChallenges={sortedChallenges}
        shouldShowEmptyState={shouldShowEmptyState}
        getTimeInfo={getTimeInfo}
      />
    </>
  );
} 