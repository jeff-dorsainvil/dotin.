import React from 'react';
import { useSectionContent } from '@/hooks/useSectionContent';
import { usePricingPlans } from '@/hooks/usePricingPlans';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const PricingSection = () => {
  const { title, subtitle } = useSectionContent('pricing');
  const plans = usePricingPlans();
  
  return (
    <section id="pricing" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background elements - using CSS transforms for better performance */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-background-main/90 via-background-main to-background-main/95 -z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] bg-[size:20px_20px] opacity-20 -z-10" />
      
      {/* Gradient accents - reduced blur for better performance */}
      {/* <div className="absolute top-0 -left-20 w-[30rem] h-[30rem] bg-gradient-to-br from-violet-500/5 via-fuchsia-500/5 to-transparent rounded-full blur-2xl -z-10" />
      <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-gradient-to-tr from-blue-500/5 via-indigo-500/5 to-transparent rounded-full blur-2xl -z-10" /> */}
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-medium text-violet-300 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-violet-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            Simple, Transparent Pricing
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>
        
        {/* Pricing grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`group relative transform transition-all duration-300 hover:translate-y-[-4px]`}
              style={{ 
                animationDelay: `${index * 100}ms`,
                animation: 'fadeIn 0.5s ease-out forwards'
              }}
            >
              {/* Card background with gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-background-light/5 to-background-light/10 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-300" />
              
              {/* Main card content */}
              <div className={`relative p-8 rounded-2xl border ${
                plan.popular 
                  ? 'border-violet-500/50 bg-violet-500/5' 
                  : 'border-white/10 bg-background-light/5'
              } backdrop-blur-sm transition-all duration-300`}>
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="px-4 py-1 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-sm font-medium">
                      Most Popular
                    </div>
                  </div>
                )}
                
                {/* Plan name and price */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4">{plan.name}</h3>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-4xl font-bold text-white">${plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </div>
                
                {/* Features list */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                      <Check className="h-5 w-5 text-violet-400 flex-shrink-0" />
                      <span className="text-sm">{feature.text}</span>
                    </li>
                  ))}
                </ul>
                
                {/* CTA button */}
                <Button
                  variant={plan.popular ? "default" : "outline"}
                  size="lg"
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white' 
                      : 'border-white/10 hover:bg-white/5 text-muted-foreground hover:text-violet-300'
                  }`}
                  asChild
                >
                  <Link href={plan.cta.href}>
                    {plan.cta.text}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        {/* FAQ section */}
        <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <p className="text-muted-foreground">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
}; 