export interface BentoFeature {
  id: string;
  title: string;
  iconName?: string;
  colorAccent: string;
  size: 'sm' | 'md' | 'lg' | 'xl';
}

export const useBentoFeatures = () => {
  const features: BentoFeature[] = [
    {
      id: 'habit-tracking',
      title: 'Habit Tracking',
      iconName: 'Calendar',
      colorAccent: 'indigo',
      size: 'xl'
    },
    {
      id: 'challenge-system',
      title: 'Challenges',
      iconName: 'Trophy',
      colorAccent: 'amber',
      size: 'lg'
    },
    {
      id: 'ai-suggestions',
      title: 'AI Assistant',
      iconName: 'Sparkles',
      colorAccent: 'purple',
      size: 'lg'
    },
    {
      id: 'notifications',
      title: 'Notifications',
      iconName: 'Bell',
      colorAccent: 'blue',
      size: 'md'
    },
    {
      id: 'privacy-controls',
      title: 'Privacy',
      iconName: 'Lock',
      colorAccent: 'green',
      size: 'md'
    },
    {
      id: 'detailed-analytics',
      title: 'Analyze',
      iconName: 'LineChart',
      colorAccent: 'orange',
      size: 'md'
    },
    {
      id: 'streaks',
      title: 'Streaks',
      iconName: 'Flame',
      colorAccent: 'rose',
      size: 'md'
    },
    {
      id: 'friends',
      title: 'Connect',
      iconName: 'Users',
      colorAccent: 'cyan',
      size: 'md'
    },
    {
      id: 'leaderboards',
      title: 'Leaderboards',
      iconName: 'Medal',
      colorAccent: 'yellow',
      size: 'md'
    },
    {
      id: 'progress-tracking',
      title: 'Progress',
      iconName: 'BarChart2',
      colorAccent: 'blue',
      size: 'md'
    }
  ];

  return { features };
}; 