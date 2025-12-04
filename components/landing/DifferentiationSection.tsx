import React, { useMemo, memo } from 'react';
import { Sparkles, Trophy, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useSectionContent } from '@/hooks/useSectionContent';

// Define feature interface for better type safety
interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
}

// Memoized feature component
const FeatureCard = memo(({ feature }: { feature: Feature }) => {
  const Icon = feature.icon;
  
  return (
    <div className="group relative transition-transform duration-300 hover:translate-y-[-2px]">
      <div className="absolute inset-0 bg-gradient-to-br from-background-light/5 to-background-light/10 rounded-2xl blur-lg" />
      <div className="relative p-8 rounded-2xl border border-white/10 bg-background-light/5 backdrop-blur-sm hover:bg-background-light/10 transition-all duration-300 flex flex-col items-center text-center">
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="h-7 w-7 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
        <p className="text-muted-foreground text-sm">{feature.description}</p>
      </div>
    </div>
  );
});
FeatureCard.displayName = 'FeatureCard';

// Main component
export const DifferentiationSection = () => {
  const { title, subtitle } = useSectionContent('differentiation');
  
  // Memoize features data to prevent recreating on each render
  const features = useMemo(() => [
    {
      icon: Sparkles,
      title: "AI-Powered Suggestions",
      description: "Get personalized habit recommendations tailored to your goals, powered by cutting-edge AI.",
      gradient: "from-violet-500/20 to-fuchsia-500/20"
    },
    {
      icon: Trophy,
      title: "Challenge System",
      description: "Join or create challenges with friends or the public to stay accountable and motivated.",
      gradient: "from-blue-500/20 to-indigo-500/20"
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Engage in forums, share your journey, and celebrate wins with a like-minded community.",
      gradient: "from-emerald-500/20 to-teal-500/20"
    }
  ], []);
  
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Background elements - simplified to static */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-background-main/90 via-background-main to-background-main/95 -z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] bg-[size:20px_20px] opacity-20 -z-10" />
      
      {/* Main content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header section - replaced framer-motion with CSS animations */}
        <div className="text-center mb-16 opacity-0 animate-fade-in" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-medium text-violet-300 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            What Makes Us Different
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>
        
        {/* Features grid - replaced framer-motion with CSS animations */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={feature.title} className="opacity-0 animate-fade-in" style={{ animationDelay: `${0.2 + index * 0.1}s`, animationFillMode: 'forwards' }}>
              <FeatureCard feature={feature} />
            </div>
          ))}
        </div>
        
        {/* Quote section - replaced framer-motion with CSS animations */}
        <div className="mt-16 text-center opacity-0 animate-fade-in" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/5 via-fuchsia-500/5 to-blue-500/5 rounded-2xl blur-xl" />
            <div className="relative p-8 rounded-2xl border border-white/10 bg-background-light/5 backdrop-blur-sm">
              <p className="text-lg text-muted-foreground italic">
                With Dotin, you're not just tracking habits—you're part of a movement.
              </p>
            </div>
          </div>
        </div>
        
        {/* CTA section - replaced framer-motion with CSS animations */}
        <div className="mt-12 text-center opacity-0 animate-fade-in" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
          <Button
            variant="outline"
            size="lg"
            className="border-white/10 hover:bg-white/5 text-muted-foreground hover:text-violet-300 group"
            asChild
          >
            <Link href="/auth/signup">
              Join the Movement
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}; 