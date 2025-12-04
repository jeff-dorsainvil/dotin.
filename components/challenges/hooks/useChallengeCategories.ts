// Type definition for a category
export type Category = {
  value: string;
  label: string;
};

/**
 * Hook for providing challenge categories
 * Can be expanded to fetch categories from an API in the future
 */
export const useChallengeCategories = () => {
  // Pre-defined categories for challenges
  const categories: Category[] = [
    { value: "fitness", label: "Fitness" },
    { value: "health", label: "Health" },
    { value: "productivity", label: "Productivity" },
    { value: "education", label: "Education" },
    { value: "creativity", label: "Creativity" },
    { value: "mindfulness", label: "Mindfulness" },
    { value: "social", label: "Social" },
    { value: "other", label: "Other" },
  ];

  return {
    categories
  };
}; 