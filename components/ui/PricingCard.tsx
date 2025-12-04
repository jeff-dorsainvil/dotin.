import React from 'react';
import Link from 'next/link';
import { PricingPlan } from '@/hooks/usePricingPlans';

interface PricingCardProps {
  plan: PricingPlan;
  isPopular?: boolean;
  delay?: string;
}

export const PricingCard = ({
  plan,
  isPopular = false,
  delay = '0s'
}: PricingCardProps) => {
  const { name, price, yearlyPrice, features, cta } = plan;
  
  return (
    <div 
      className={`backdrop-blur-sm bg-background-light/10 border ${isPopular ? 'border-primary/30' : 'border-white/10'} rounded-xl p-8 transition-all hover:bg-background-light/15 ${isPopular ? 'hover:border-primary/40 shadow-lg shadow-primary/5' : 'hover:border-white/15'} relative animate-fade-in`} 
      style={{ animationDelay: delay }}
    >
      {isPopular && (
        <div className="absolute top-0 right-0 bg-primary text-xs font-bold text-white py-1 px-3 rounded-bl-lg rounded-tr-lg">
          POPULAR
        </div>
      )}
      <h3 className="text-xl font-bold mb-2">{name}</h3>
      <p className="text-3xl font-bold mb-1">{price}<span className="text-sm font-normal text-muted-foreground">/month</span></p>
      {yearlyPrice && <p className="text-muted-foreground text-sm mb-6">or {yearlyPrice}</p>}
      {!yearlyPrice && <div className="mb-6" />}
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="text-primary">✓</span>
            <span className="text-muted-foreground">{feature.text}</span>
          </li>
        ))}
      </ul>
      <Link 
        href={cta.href} 
        className={`block w-full text-center ${isPopular ? 'bg-primary hover:bg-primary/90' : 'bg-background-light/20 hover:bg-background-light/30 border border-white/10'} text-white font-medium py-2 px-4 rounded-lg transition-all`}
      >
        {cta.text}
      </Link>
    </div>
  );
}; 