import { useSidebar } from "@/hooks/useSidebar";

export interface SubscriptionLimits {
  userTier: "free" | "standard" | "premium";
  challengeLimit: string;
  aiSuggestionsLeft: string;
  challengesLeft: string | number;
  tierProgress: number;
  showUpgradeLink: boolean;
}

export function useSubscriptionLimits(activeChallenges: number): SubscriptionLimits {
  const { userTier } = useSidebar();
  
  const challengeLimit = userTier === "free" ? 3 : userTier === "standard" ? "5 created" : "Unlimited";
  const aiSuggestionsLeft = userTier === "free" ? "3 total" : "Unlimited";
  const challengesLeft = userTier === "free" 
    ? Math.max(0, 3 - activeChallenges)
    : userTier === "standard"
    ? "Unlimited join"
    : "Unlimited";
    
  const tierProgress = userTier === "premium" ? 100 : userTier === "standard" ? 66 : 33;
  const showUpgradeLink = userTier === "free";
  
  return {
    userTier,
    challengeLimit: challengeLimit.toString(),
    aiSuggestionsLeft,
    challengesLeft,
    tierProgress,
    showUpgradeLink
  };
} 