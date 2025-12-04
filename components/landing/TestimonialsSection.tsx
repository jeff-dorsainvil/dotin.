import React from 'react';
import { useSectionContent } from '@/hooks/useSectionContent';
import { useTestimonials } from '@/hooks/useTestimonials';
import { TestimonialCard } from '@/components/ui/TestimonialCard';

export const TestimonialsSection = () => {
  const { title, subtitle } = useSectionContent('testimonials');
  const testimonials = useTestimonials();
  
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard 
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              title={testimonial.title}
              delay={`0.${index + 1}s`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}; 