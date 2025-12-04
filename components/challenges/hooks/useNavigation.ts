import { useState } from 'react';

// Navigation type for type safety
export type NavigationOption = "all" | "ai-suggested" | "popular" | "my-challenges";

export function useNavigation() {
  const [activeNav, setActiveNav] = useState<NavigationOption>("all");
  
  // Handler for navigation pill clicks
  const handleNavClick = (nav: NavigationOption) => {
    setActiveNav(nav);
  };

  return {
    activeNav,
    handleNavClick
  };
} 