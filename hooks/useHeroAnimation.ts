import { useState, useEffect, useRef, MutableRefObject } from 'react';

export const useHeroAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const featureRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Add animation on component mount with a small delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    
    return () => {
      clearTimeout(timer);
    };
  }, []);
  
  return {
    isVisible,
    featureRef,
    appRef,
    ctaRef
  };
}; 