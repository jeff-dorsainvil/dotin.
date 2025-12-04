import { useIntroContent } from '@/hooks/useIntroContent';
import { motion } from 'framer-motion';
import { Sparkles, Target, Users, ArrowRight, LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useMemo } from 'react';

// Define feature interface for type safety
interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

// Move features outside component to prevent recreation on render
const featuresList: Feature[] = [
  {
    icon: Target,
    title: "Set Clear Goals",
    description: "Define your objectives and track your progress with precision"
  },
  {
    icon: Users,
    title: "Join Community",
    description: "Connect with like-minded individuals and share your journey"
  },
  {
    icon: Sparkles,
    title: "Achieve More",
    description: "Transform your aspirations into reality with guided support"
  }
];

// Optimize feature card with memo to prevent unnecessary rerenders
const FeatureCard = ({ feature, index }: { feature: Feature; index: number }) => (
  <motion.div
    key={feature.title}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay: index * 0.15 }}
    className="group p-7 rounded-xl bg-background-light/5 hover:bg-background-light/15 transition-all duration-300 border border-white/5 hover:border-white/10 hover:shadow-lg hover:-translate-y-1"
  >
    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/30 to-purple-500/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
      <feature.icon className="h-6 w-6 text-indigo-300" />
    </div>
    <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
  </motion.div>
);

export const IntroductionSection = () => {
  const { heading, description } = useIntroContent();
  
  // Memoize features to prevent recreation on each render
  const features = useMemo(() => featuresList, []);
  
  return (
    <section className="py-20 md:py-28 relative overflow-hidden" id="introduction">
      {/* Background elements - Enhanced with subtle animation */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-background-main/90 via-background-main to-background-main/95 -z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] bg-[size:20px_20px] opacity-20 -z-10 animate-pulse-slow" />
      
      {/* Enhanced side gradient accents */}
      <div className="absolute top-1/4 -right-20 w-[30rem] h-[30rem] bg-gradient-to-bl from-purple-500/10 via-indigo-500/5 to-transparent rounded-full blur-3xl -z-10 animate-float" style={{ animationDuration: '20s' }} />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="backdrop-blur-lg bg-background-light/10 border border-white/10 shadow-2xl rounded-2xl overflow-hidden hover:border-white/15 transition-all duration-500"
        >
          {/* Header section - Enhanced with better spacing and effects */}
          <div className="p-10 md:p-14 text-center relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-gradient-to-r from-indigo-500/40 via-purple-500/60 to-indigo-500/40 rounded-full"></div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-white animate-gradient bg-300%">
              {heading}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
              {description}
            </p>
            
            <Button
              variant="outline"
              size="lg"
              className="border-white/10 hover:bg-white/10 text-muted-foreground hover:text-indigo-300 group shadow-lg backdrop-blur-sm hover:scale-105 transition-all duration-300 hover:border-white/20"
              asChild
            >
              <Link href="/auth">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
          
          {/* Features grid - Enhanced with better visuals */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 md:p-10 bg-background-light/5 border-t border-white/10">
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} feature={feature} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}; 