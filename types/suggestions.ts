export interface Suggestion {
  id: string;
  title: string;
  description: string;
  type: 'habit' | 'challenge' | 'insight';
  actionUrl?: string;
  actionLabel?: string;
} 