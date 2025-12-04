import React, { useMemo, memo } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GradientButton } from '@/components/ui/gradient-button';
import { useHeroContent } from '@/hooks/useHeroContent';
import { useHeroAnimation } from '@/hooks/useHeroAnimation';
import Header from '@/components/landing/Header';
import Link from 'next/link';
import { ProgressTrackingSection } from './ProgressTrackingSection';
import { ChallengeYourselfSection } from './ChallengeYourselfSection';
import BentoGrid from '@/components/landing/BentoGrid';

// Memoized avatar component to prevent unnecessary re-renders
const Avatar = memo(({ emoji, color, delay, index }: { emoji: string; color: string; delay: number; index: number }) => (
  <div 
    className={`w-12 h-12 rounded-full bg-gradient-to-br from-${color}-500/70 to-${color}-600/70 flex items-center justify-center text-xl font-medium border-2 border-background-main shadow-lg transform`}
    style={{ 
      animationDelay: `${delay}ms`,
      zIndex: 5-index 
    }}
  >
    {emoji}
  </div>
));
Avatar.displayName = 'Avatar';

// Memoized emoji component
const AnimatedEmoji = memo(({ emoji, duration, delay }: { emoji: string; duration: string; delay: string }) => (
  <span className="text-3xl" style={{ animationDuration: duration, animationDelay: delay }}>
    {emoji}
  </span>
));
AnimatedEmoji.displayName = 'AnimatedEmoji';

// Memoized background gradient component
const BackgroundGradient = memo(({ position, duration, delay }: { position: string; duration: string; delay?: string }) => (
  <div 
    className={`absolute ${position} w-[34rem] h-[34rem] bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-transparent rounded-full blur-3xl -z-10`} 
    style={{ 
      transform: 'translateZ(0)', // Force GPU acceleration
      willChange: 'transform', // Hint for browser optimization
    }} 
  />
));
BackgroundGradient.displayName = 'BackgroundGradient';

export const HeroSection = () => {
  const { title, subtitle } = useHeroContent();
  const { isVisible, featureRef, ctaRef } = useHeroAnimation();
  
  // Memoize avatar data to prevent recreating on each render
  const avatars = useMemo(() => [
    { emoji: "👨‍💼", color: "indigo", delay: 0 },
    { emoji: "👩‍💻", color: "purple", delay: 150 },
    { emoji: "🧑‍🎨", color: "blue", delay: 300 },
    { emoji: "👩‍🔬", color: "violet", delay: 450 },
    { emoji: "👨‍🚀", color: "indigo", delay: 600 }
  ], []);
  
  // Memoized emoji list
  const emojis = useMemo(() => [
    { emoji: "🚀", duration: "2s", delay: "0.3s" },
    { emoji: "💪", duration: "2.2s", delay: "0.5s" },
    { emoji: "🌟", duration: "1.8s", delay: "0.7s" }
  ], []);
  
  return (
    <section className="relative min-h-screen w-full pt-24 pb-16 overflow-hidden flex flex-col justify-center">
      {/* Navigation component */}
      <Header />
      
      {/* Static background elements instead of animated ones */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-background-main/90 via-background-main to-background-main/95 -z-20" />
      
      {/* Simplified dot pattern - removed animation */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] bg-[size:20px_20px] opacity-20 -z-10" />
      
      {/* Reduced number of gradients */}
      <BackgroundGradient position="top-20 -left-20" duration="15s" />
      
      {/* Main content container - simplified animation */}
      <div className="container mx-auto px-4 max-w-6xl z-10 flex flex-col items-center gap-16 mt-12">
        {/* Hero text content */}
        <div 
          id="hero"
          ref={ctaRef}
          className={`w-full max-w-3xl mx-auto text-center transition-opacity duration-500 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Badge indicator - simplified animation */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-xs font-medium text-indigo-300 mb-6 backdrop-blur-sm shadow-lg">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Just launched: AI-powered habit insights
          </div>
          
          {/* Simplified emoji decorations */}
          <div className="flex justify-center gap-6 mb-4">
            {emojis.map((emoji, index) => (
              <AnimatedEmoji 
                key={index} 
                emoji={emoji.emoji} 
                duration={emoji.duration} 
                delay={emoji.delay} 
              />
            ))}
          </div>
          
          {/* Main headline - simplified gradient */}
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
            <span className="text-white">{title}</span>
          </h1>
          
          {/* Subtitle - simplified */}
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
            {subtitle}
          </p>
          
          {/* Call to action buttons - simplified hover effects */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 w-full">
            <GradientButton 
              size="md" 
              gradientFrom="from-indigo-500" 
              gradientTo="to-purple-600" 
              className="w-[95%] sm:w-auto mx-auto sm:mx-0 shadow-xl flex items-center justify-center backdrop-blur-sm"
            >
              Start Building Habits
              <ArrowRight className="ml-2 h-4 w-4" />
            </GradientButton>
            
            <Button 
              variant="outline" 
              size="default"
              className="border-white/10 hover:bg-white/10 transition-colors text-muted-foreground hover:text-indigo-300 group backdrop-blur-sm"
            >
              <div className="w-6 h-6 mr-2 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/15 transition-colors">
                <Play className="h-3.5 w-3.5 text-white" />
              </div>
              Watch Demo
            </Button>
          </div>
          
          {/* Social proof - simplified effects */}
          <div className="mt-8 py-5 px-4 sm:px-6 backdrop-blur-md bg-gradient-to-r from-background-light/10 via-background-light/15 to-background-light/10 border border-white/10 rounded-2xl shadow-lg">
            {/* Mobile version */}
            <div className="sm:hidden flex flex-col items-center gap-6">
              {/* Title and text */}
              <div className="text-center">
                <h4 className="text-white text-2xl font-bold mb-1 tracking-tight">Join 10,000+ users</h4>
                <p className="text-sm text-muted-foreground">Building better habits every day</p>
              </div>
              
              {/* Avatar stack centered - memoized avatars */}
              <div className="flex -space-x-4 relative justify-center">
                {avatars.map((avatar, i) => (
                  <Avatar
                    key={i}
                    emoji={avatar.emoji}
                    color={avatar.color}
                    delay={avatar.delay}
                    index={i}
                  />
                ))}
              </div>
            </div>
            
            {/* Desktop version */}
            <div className="hidden sm:flex sm:flex-row items-center justify-between gap-6">
              {/* Avatar stack with memoized components */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-4 relative">
                  {avatars.map((avatar, i) => (
                    <Avatar
                      key={i}
                      emoji={avatar.emoji}
                      color={avatar.color}
                      delay={avatar.delay}
                      index={i}
                    />
                  ))}
                </div>
                
                <div className="flex flex-col">
                  <h4 className="text-white text-xl font-bold mb-0.5 tracking-tight">Join 10,000+ users</h4>
                  <p className="text-sm text-muted-foreground">
                    Building better habits every day
                  </p>
                </div>
              </div>
              
              {/* Stats section */}
              <div className="hidden lg:flex divide-x divide-white/10">
                <div className="px-6 flex flex-col items-center">
                  <p className="text-2xl font-bold">14 days</p>
                  <p className="text-xs text-muted-foreground">Free Trial</p>
                </div>
                <div className="px-6 flex flex-col items-center">
                  <p className="text-2xl font-bold">1M+</p>
                  <p className="text-xs text-muted-foreground">Habits Tracked</p>
                </div>
                <div className="px-6 flex flex-col items-center">
                  <p className="text-2xl font-bold">100%</p>
                  <p className="text-xs text-muted-foreground">Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Feature cards - Using the new reusable BentoGrid component */}
        <div className="w-full relative py-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 mb-4 inline-block drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]">
              Powerful Features
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to build lasting habits and achieve your goals</p>
          </div>
          
          <BentoGrid animationRef={featureRef} isVisible={isVisible} />
        </div>
        
        {/* Progress Tracking Section */}
        <ProgressTrackingSection />
        
        {/* Challenge Yourself Section */}
        <ChallengeYourselfSection />
      </div>
    </section>
  );
}; 