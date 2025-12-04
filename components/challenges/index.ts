// Component exports
export { default as NavigationPills } from './NavigationPills';
export { default as PageHeader } from './PageHeader';
export { default as FooterLinks } from './FooterLinks';
export { default as ChallengesList } from './ChallengesList';
export { default as SearchBar } from './SearchBar';
export { default as SearchResults } from './SearchResults';
export { default as TrendingChallenges } from './TrendingChallenges';
export { default as AISuggestedChallenges } from './AISuggestedChallenges';
export { default as CreateChallengeCallout } from './CreateChallengeCallout';

// View exports
export { default as AllChallengesView } from './views/AllChallengesView';
export { default as AISuggestedView } from './views/AISuggestedView';
export { default as PopularChallengesView } from './views/PopularChallengesView';
export { default as MyChallengesView } from './views/MyChallengesView';
export { default as SearchResultsView } from './views/SearchResultsView';

// Hook exports
export { useNavigation } from './hooks/useNavigation';
export { useChallenges } from './hooks/useChallenges';
export { useSearchChallenges } from './hooks/useSearchChallenges';

// Components
export { ChallengeCard } from './ChallengeCard';
export { ChallengesGrid } from './ChallengesGrid';

// Hooks
export { useFilters } from './hooks/useFilters';
export { useChallengesView } from './hooks/useChallengesView';

// My Challenges Components
export { JourneyHeader } from './JourneyHeader';
export { FilterButton } from './FilterButton';
export { ChallengeSearch } from './ChallengeSearch';
export { MyChallengeCard, StatusBadge } from './MyChallengeCard';
export { 
  LoadingState, 
  ErrorState, 
  EmptyState, 
  CreateButton 
} from './MyChallengesStates'; 