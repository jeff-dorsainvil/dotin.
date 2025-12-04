export interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

export const useTestimonials = (): Testimonial[] => {
  // In a real application, this could fetch from an API or CMS
  return [
    {
      quote: "Dotin helped me finally stick to my fitness routine. The challenges kept me accountable, and the AI suggestions were spot-on!",
      name: "Sarah",
      title: "Premium User"
    },
    {
      quote: "I love the community aspect. It's like having a support group in my pocket.",
      name: "Mark", 
      title: "Standard User"
    },
    {
      quote: "The AI really understands my goals. It's like having a personal coach.",
      name: "Emma",
      title: "Free User"
    }
  ];
}; 