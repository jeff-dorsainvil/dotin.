"use client";

import React, { Suspense, lazy, useEffect } from 'react';
import { usePageOptimization } from '@/hooks/usePageOptimization';

// Replace direct imports with lazy imports
const HeroSection = lazy(() => import('@/components/landing/HeroSection').then(mod => ({ default: mod.HeroSection })));
const IntroductionSection = lazy(() => import('@/components/landing/IntroductionSection').then(mod => ({ default: mod.IntroductionSection })));
const HabitTrackingSection = lazy(() => import('@/components/landing/HabitTrackingSection').then(mod => ({ default: mod.HabitTrackingSection })));
const DifferentiationSection = lazy(() => import('@/components/landing/DifferentiationSection').then(mod => ({ default: mod.DifferentiationSection })));
const FeaturesSection = lazy(() => import('@/components/landing/FeaturesSection').then(mod => ({ default: mod.FeaturesSection })));
const TestimonialsSection = lazy(() => import('@/components/landing/TestimonialsSection').then(mod => ({ default: mod.TestimonialsSection })));
const PricingSection = lazy(() => import('@/components/landing/PricingSection').then(mod => ({ default: mod.PricingSection })));
const CTASection = lazy(() => import('@/components/landing/CTASection').then(mod => ({ default: mod.CTASection })));
const Footer = lazy(() => import('@/components/landing/Footer').then(mod => ({ default: mod.Footer })));

// Fallback loading component
const SectionLoader = () => (
  <div className="w-full py-12 flex justify-center items-center min-h-[200px]">
    <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
  </div>
);

export default function LandingPage() {
  // Use the optimization hook
  usePageOptimization();
  
  // Remove all mousemove and scroll event listeners that might be causing performance issues
  useEffect(() => {
    const disableHeavyEventHandlers = () => {
      // Store original methods
      const originalAddEventListener = EventTarget.prototype.addEventListener;
      
      // Override addEventListener to intercept heavy events
      EventTarget.prototype.addEventListener = function(type, listener, options) {
        if (type === 'mousemove' || type === 'scroll') {
          // For heavy events, throttle them or disable if not critical
          const throttledListener = throttle(listener as EventListener, 100);
          return originalAddEventListener.call(this, type, throttledListener, options);
        }
        
        // For all other events, proceed normally
        return originalAddEventListener.call(this, type, listener, options);
      };
      
      // Throttle function to limit execution
      function throttle(func: EventListener, wait: number) {
        let lastCall = 0;
        return function(this: any, event: Event) {
          const now = Date.now();
          if (now - lastCall >= wait) {
            lastCall = now;
            func.call(this, event);
          }
        } as EventListener;
      }
    };
    
    disableHeavyEventHandlers();
  }, []);
  
  return (
    <div className="relative min-h-screen w-full">
      {/* Static background pattern - reduced opacity */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 -z-10" />
      
      <div className="flex flex-col gap-4 sm:gap-8 md:gap-12 lg:gap-16 overflow-x-hidden">
        {/* Implement prioritized loading with Suspense */}
        <Suspense fallback={<SectionLoader />}>
          <HeroSection />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <IntroductionSection />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <HabitTrackingSection />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <DifferentiationSection />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <FeaturesSection />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <TestimonialsSection />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <PricingSection />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <CTASection />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}
