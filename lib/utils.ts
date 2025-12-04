import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Normalizes a username by converting to lowercase and trimming whitespace
 * Use this function whenever handling usernames for consistency
 */
export function normalizeUsername(username: string): string {
  return username.toLowerCase().trim();
}

/**
 * Utility function to preload images for better performance
 * @param imageSources Array of image URLs to preload
 */
export function preloadImages(imageSources: string[]): void {
  // Skip preloading during server-side rendering
  if (typeof window === 'undefined') {
    return;
  }
  
  // Create a new image object for each source
  imageSources.forEach(src => {
    const img = new Image();
    img.src = src;
  });
}

/**
 * Utility to lazily load images with a fade-in effect
 * @param element DOM element to observe
 * @param threshold Visibility threshold to trigger loading (0-1)
 */
export function lazyLoadWithFade(element: HTMLElement, threshold = 0.1): void {
  // Skip during server-side rendering
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          const dataSrc = img.getAttribute('data-src');
          
          if (dataSrc) {
            img.src = dataSrc;
            img.classList.add('fade-in');
            observer.unobserve(img);
          }
        }
      });
    },
    { threshold }
  );

  observer.observe(element);
}
