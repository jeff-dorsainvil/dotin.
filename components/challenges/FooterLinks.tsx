import React from 'react';
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FooterLinks() {
  return (
    <>
      {/* Enhanced visual indicator */}
      <div className="mt-10 flex justify-center">
        <div className="relative">
          <div className="h-1.5 w-24 rounded-full bg-gradient-to-r from-primary/40 via-secondary/40 to-primary/40 animate-pulse-slow" />
          <div className="absolute -top-1 -left-1 h-3.5 w-3.5 rounded-full bg-primary/40 animate-pulse-slow" style={{ animationDelay: '1s' }} />
          <div className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-secondary/40 animate-pulse-slow" style={{ animationDelay: '2s' }} />
        </div>
      </div>
      
      {/* Footer link */}
      <div className="mt-6 text-center animate-fade-in flex flex-col items-center justify-center space-y-2" style={{ animationDelay: '0.4s' }}>
        <p className="text-sm text-muted-foreground/70">
          Need help with a challenge?
        </p>
        <Link href="/help" className="text-primary inline-flex items-center text-sm hover:text-primary/80 transition-colors">
          Visit our help center 
          <ArrowRight className="ml-1 h-3 w-3" />
        </Link>
      </div>
    </>
  );
} 