import React from 'react';
import ChallengeDetail from '@/components/challenges/ChallengeDetail';
import Link from 'next/link';
import { Trophy } from 'lucide-react';

type PageParams = Promise<{ id: string }>;

export default async function ChallengePage({ params }: Readonly<{ params: PageParams }>) {
  const { id } = await params;
  
  return (
    <div className="relative min-h-screen w-full py-8 px-4 md:px-8">

      
      {/* Subtle dot pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] bg-[size:20px_20px] opacity-20 -z-10" />
      
      {/* Content container */}
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Breadcrumb navigation */}
        <nav className="mb-6 animate-fade-in">
          <ol className="flex items-center text-sm text-muted-foreground">
            <li className="flex items-center">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mx-2 text-muted-foreground/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="flex items-center">
              <Link href="/challenges" className="hover:text-primary transition-colors">Challenges</Link>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mx-2 text-muted-foreground/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="text-primary">Challenge Details</li>
          </ol>
        </nav>
        
        {/* Page header with icon */}
        <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-primary/10 p-2 rounded-full">
              <Trophy className="h-5 w-5 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-white">Challenge Details</h1>
          </div>
          <p className="text-muted-foreground ml-12">View complete information and track your progress</p>
        </div>
        
        {/* Challenge details container with enhanced glass effect */}
        <div className="animate-fade-in bg-background-light/10 border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/15 hover:bg-background-light/15 relative"
             style={{ animationDelay: '0.2s' }}>
          
          <div className="p-6 md:p-8 lg:p-10">
            <ChallengeDetail id={id} />
          </div>
        </div>
        
        {/* Enhanced visual indicator */}
        <div className="mt-10 flex justify-center">
          <div className="relative">
            <div className="h-1.5 w-24 rounded-full bg-gradient-to-r from-primary/40 via-secondary/40 to-primary/40 animate-pulse-slow" />
            <div className="absolute -top-1 -left-1 h-3.5 w-3.5 rounded-full bg-primary/40 animate-pulse-slow" style={{ animationDelay: '1s' }} />
            <div className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-secondary/40 animate-pulse-slow" style={{ animationDelay: '2s' }} />
          </div>
        </div>
        
        {/* Footer note */}
        <div className="mt-6 text-center text-xs text-muted-foreground/60 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          Complete challenges to earn rewards and track your progress
        </div>
      </div>
    </div>
  );
} 