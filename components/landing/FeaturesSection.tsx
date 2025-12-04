import { useMemo, memo } from 'react';
import { useSectionContent } from '@/hooks/useSectionContent';
import { 
  BarChart3, 
  CalendarDays, 
  LineChart, 
  Target, 
  Trophy, 
  TrendingUp, 
  Users, 
  Zap
} from 'lucide-react';

// Feature interface for type safety
interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
}

// Memoized feature list
const featuresList: Feature[] = [
  {
    icon: Target,
    title: "Goal Setting",
    description: "Set SMART goals that are specific, measurable, achievable, relevant, and time-bound.",
    gradient: "from-blue-500 to-indigo-600"
  },
  {
    icon: CalendarDays,
    title: "Habit Tracking",
    description: "Visual calendar views to track your daily habits and build streaks.",
    gradient: "from-indigo-500 to-purple-600"
  },
  {
    icon: BarChart3,
    title: "Progress Analytics",
    description: "Visualize your progress with beautiful charts and insightful metrics.",
    gradient: "from-purple-500 to-pink-600"
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Connect with like-minded individuals who share your goals and habits.",
    gradient: "from-pink-500 to-rose-600"
  },
  {
    icon: Zap,
    title: "AI Recommendations",
    description: "Get personalized suggestions for habits that align with your goals.",
    gradient: "from-amber-500 to-orange-600"
  },
  {
    icon: Trophy,
    title: "Achievement System",
    description: "Earn badges and rewards as you reach milestones and build consistency.",
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    icon: LineChart,
    title: "Trend Analysis",
    description: "Identify patterns in your habit formation and performance over time.",
    gradient: "from-teal-500 to-cyan-600"
  },
  {
    icon: TrendingUp,
    title: "Performance Insights",
    description: "Understand what's working and what's not to optimize your habits.",
    gradient: "from-cyan-500 to-blue-600"
  }
];

// Memoized Feature Card component
const FeatureCard = memo(({ feature }: { feature: Feature }) => {
  const Icon = feature.icon;
  
  return (
    <div className="group relative transform transition-all duration-300 hover:translate-x-1">
      <div className="absolute inset-0 bg-gradient-to-r from-background-light/5 to-background-light/10 rounded-2xl blur-lg" />
      <div className="relative p-6 rounded-2xl border border-white/10 bg-background-light/5 backdrop-blur-sm hover:bg-background-light/10 transition-all duration-300">
        <div className="flex items-start gap-6">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center transform transition-transform duration-300 group-hover:scale-110`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-muted-foreground text-sm">{feature.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
});
FeatureCard.displayName = 'FeatureCard';

export const FeaturesSection = () => {
  const { title, subtitle } = useSectionContent('features');
  
  // Memoize features to prevent recreation on each render
  const features = useMemo(() => featuresList, []);
  
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Static background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-background-main/90 via-background-main to-background-main/95 -z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] bg-[size:20px_20px] opacity-20 -z-10" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header section with simplified animation */}
        <div className="text-center mb-16 opacity-0 animate-fade-in" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-300 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Powerful Features
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>
        
        {/* Features list with CSS animations */}
        <div className="space-y-6">
          {features.map((feature, index) => (
            <div 
              key={feature.title} 
              className="opacity-0 animate-fade-in"
              style={{ 
                animationDelay: `${0.2 + index * 0.1}s`, 
                animationFillMode: 'forwards'
              }}
            >
              <FeatureCard feature={feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}; 