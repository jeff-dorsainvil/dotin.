import { LucideIcon } from 'lucide-react';

interface FeatureItem {
  icon?: LucideIcon;
  title: string;
  description: string;
}

interface SectionContent {
  title: string;
  subtitle: string;
  features?: FeatureItem[];
}

const sectionContent: Record<string, SectionContent> = {
  habitTracking: {
    title: 'Discover the Power of Habit Tracking',
    subtitle: 'Did you know that nearly 40% of your daily actions are habits? By tracking and improving these habits, you can unlock personal growth and achieve more than you ever thought possible.'
  },
  differentiation: {
    title: 'Habit Tracking, Supercharged by AI and Community',
    subtitle: "You've tried habit trackers before, but Dotin is different. Here's why:"
  },
  features: {
    title: 'Why Choose Dotin?',
    subtitle: 'Features that set us apart from other habit tracking apps'
  },
  testimonials: {
    title: 'See What Our Users Are Saying',
    subtitle: 'Join a community of habit-builders who are achieving their dreams, one day at a time.'
  },
  pricing: {
    title: "Choose the Plan That's Right for You",
    subtitle: "Start with our free plan or get more features with our premium options"
  }
};

export const useSectionContent = (section: string): SectionContent => {
  return sectionContent[section] || { title: '', subtitle: '' };
}; 