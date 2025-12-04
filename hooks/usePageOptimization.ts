import { useEffect } from 'react';
import { preloadImages } from '@/lib/utils';
import { onCLS, onFID, onLCP } from 'web-vitals';

/**
 * Hook to optimize page loading performance
 * - Preloads critical images
 * - Defers non-critical CSS and scripts
 * - Implements resource hints for improved loading
 * - Tracks performance metrics
 */
export function usePageOptimization() {
  useEffect(() => {
    // Skip during server-side rendering
    if (typeof window === 'undefined') {
      return;
    }
    
    // Track performance metrics
    const trackPerformance = () => {
      const perfData = window.performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      const domReadyTime = perfData.domComplete - perfData.domLoading;
      
      console.log('📊 Performance Metrics:');
      console.log(`📊 Page Load Time: ${pageLoadTime}ms`);
      console.log(`📊 DOM Ready Time: ${domReadyTime}ms`);
      
      // Track Core Web Vitals
      onCLS(metric => console.log(`📊 CLS: ${metric.value}`));
      onFID(metric => console.log(`📊 FID: ${metric.value}ms`));
      onLCP(metric => console.log(`📊 LCP: ${metric.value}ms`));
      
      // Report to analytics service if needed
      // sendMetricsToAnalytics({ pageLoadTime, domReadyTime });
    };
    
    // Set requestIdleCallback fallback for browsers that don't support it
    const requestIdleCallback = 
      window.requestIdleCallback || 
      ((callback) => setTimeout(callback, 1));
      
    // Preload critical images during idle time
    requestIdleCallback(() => {
      // Add important images that should be preloaded
      const criticalImages: string[] = [
        // Add paths to important images here
      ];
      
      preloadImages(criticalImages);
    });
    
    // Add resource hints for external domains
    const addResourceHint = (rel: string, href: string) => {
      const link = document.createElement('link');
      link.rel = rel;
      link.href = href;
      document.head.appendChild(link);
    };
    
    // Add DNS prefetch for external resources
    const externalDomains: string[] = [
      // Add external domains here if needed
    ];
    
    externalDomains.forEach(domain => {
      addResourceHint('dns-prefetch', domain);
      addResourceHint('preconnect', domain);
    });
    
    // Lazy load non-critical scripts
    const loadNonCriticalScripts = () => {
      const nonCriticalScripts: string[] = [
        // Add paths to non-critical scripts here if needed
      ];
      
      nonCriticalScripts.forEach(script => {
        const scriptEl = document.createElement('script');
        scriptEl.src = script;
        scriptEl.async = true;
        document.body.appendChild(scriptEl);
      });
    };
    
    // Load non-critical scripts after page load
    if (document.readyState === 'complete') {
      loadNonCriticalScripts();
      trackPerformance();
    } else {
      window.addEventListener('load', () => {
        loadNonCriticalScripts();
        trackPerformance();
      });
    }
    
    // Clean up event listener
    return () => {
      window.removeEventListener('load', loadNonCriticalScripts);
    };
  }, []);
} 