"use client";

import { useAuth } from "@/lib/contexts/AuthContext";
import { useChallenges } from "@/components/challenges/hooks/useChallenges";
import { useSearchChallenges } from "@/components/challenges/hooks/useSearchChallenges";
import { useNavigation } from "@/components/challenges/hooks/useNavigation";

// Components
import PageHeader from "@/components/challenges/PageHeader";
import NavigationPills from "@/components/challenges/NavigationPills";
import AllChallengesView from "@/components/challenges/views/AllChallengesView";
import AISuggestedView from "@/components/challenges/views/AISuggestedView";
import PopularChallengesView from "@/components/challenges/views/PopularChallengesView";
import MyChallengesView from "@/components/challenges/views/MyChallengesView";
import SearchResultsView from "@/components/challenges/views/SearchResultsView";
import FooterLinks from "@/components/challenges/FooterLinks";

export default function ChallengesPage() {
  const { user } = useAuth();
  const { challenges, loading } = useChallenges("all");
  const { activeNav, handleNavClick } = useNavigation();
  const { 
    searchQuery, 
    setSearchQuery, 
    isSearchExpanded, 
    isSearchActive, 
    filteredChallenges,
    searchInputRef,
    handleExpandSearch,
    handleCloseSearch,
    clearSearch
  } = useSearchChallenges(challenges);
  
  if (!user) return null;

  return (
    <div className="relative min-h-screen">

      <div className="container mx-auto pb-16 relative z-10 px-4 md:px-8 pt-8">
        {/* Header section */}
        <div className="mb-10 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <PageHeader 
            searchQuery={searchQuery}
            isSearchExpanded={isSearchExpanded}
            searchInputRef={searchInputRef}
            onQueryChange={(e) => setSearchQuery(e.target.value)}
            onExpandSearch={handleExpandSearch}
            onCloseSearch={handleCloseSearch}
          />
          
          {/* Navigation */}
          <NavigationPills 
            activeNav={activeNav}
            onNavClick={handleNavClick}
          />
        </div>

        {/* Main content */}
        {(isSearchActive && isSearchExpanded) ? (
          <SearchResultsView 
            loading={loading}
            filteredChallenges={filteredChallenges}
            searchQuery={searchQuery}
            clearSearch={clearSearch}
          />
        ) : (
          <div className="space-y-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {/* Content based on navigation */}
            {activeNav === "all" && <AllChallengesView onNavClick={handleNavClick} />}
            {activeNav === "ai-suggested" && <AISuggestedView />}
            {activeNav === "popular" && <PopularChallengesView />}
            {activeNav === "my-challenges" && <MyChallengesView />}
            
            {/* Footer */}
            <FooterLinks />
          </div>
        )}
      </div>
    </div>
  );
} 