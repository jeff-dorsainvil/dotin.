export interface PricingFeature {
  text: string;
}

export interface PricingPlan {
  name: string;
  price: number;
  yearlyPrice?: string;
  features: PricingFeature[];
  popular?: boolean;
  cta: {
    text: string;
    href: string;
  };
}

export const usePricingPlans = (): PricingPlan[] => {
  // In a real application, this could fetch from an API or CMS
  return [
    {
      name: 'Free',
      price: 0,
      features: [
        { text: 'Track unlimited habits' },
        { text: '3 AI-generated habits (one-time)' },
        { text: 'Join up to 3 challenges' }
      ],
      cta: {
        text: 'Sign Up Free',
        href: '/auth'
      }
    },
    {
      name: 'Standard',
      price: 5.99,
      yearlyPrice: '$59.99/year',
      popular: true,
      features: [
        { text: 'All Free features' },
        { text: 'Unlimited AI habits' },
        { text: 'Join unlimited challenges' },
        { text: 'Create up to 5 challenges' }
      ],
      cta: {
        text: 'Get Started',
        href: '/auth'
      }
    },
    {
      name: 'Premium',
      price: 9.99,
      yearlyPrice: '$99.99/year',
      features: [
        { text: 'All Standard features' },
        { text: 'Unlimited challenge creation' },
        { text: 'Advanced analytics' },
        { text: 'Exclusive premium challenges' }
      ],
      cta: {
        text: 'Try Free for 14 Days',
        href: '/auth'
      }
    }
  ];
}; 