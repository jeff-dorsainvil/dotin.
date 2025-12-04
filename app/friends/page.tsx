'use client';

import React from 'react';
import { FriendsManager } from '@/components/friends/FriendsManager';
import Link from 'next/link';
import { Users, UserPlus } from 'lucide-react';
import { Layout } from '@/components/Layout';

export default function FriendsPage() {
  return (
    <Layout>
      <div className="relative min-h-screen w-full py-8 px-4 md:px-8">
        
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
              <li className="text-primary">Friends</li>
            </ol>
          </nav>
          
          {/* Page header with enhanced styling */}
          <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center space-x-3 mb-2">
              <div className="bg-primary/10 p-2.5 rounded-full shadow-glow-sm">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">Friends</h1>
            </div>
            <p className="text-muted-foreground ml-12 max-w-xl">Connect with others, manage your friendships, and expand your network</p>
          </div>
          
          {/* Stats overview cards - NEW SECTION */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 animate-fade-in" style={{ animationDelay: '0.15s' }}>
            <div className="backdrop-blur-sm bg-background-light/10 border border-white/10 shadow-lg rounded-xl p-4 transition-all duration-300 hover:border-primary/30 group">
              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-all">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Your Network</p>
                  <h3 className="text-lg font-semibold text-white">Friends</h3>
                </div>
              </div>
            </div>
            
            <div className="backdrop-blur-sm bg-background-light/10 border border-white/10 shadow-lg rounded-xl p-4 transition-all duration-300 hover:border-secondary/30 group">
              <div className="flex items-center space-x-3">
                <div className="bg-secondary/10 p-2 rounded-full group-hover:bg-secondary/20 transition-all">
                  <UserPlus className="h-4 w-4 text-secondary" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Connection Requests</p>
                  <h3 className="text-lg font-semibold text-white">Pending</h3>
                </div>
              </div>
            </div>
            
            <div className="backdrop-blur-sm bg-background-light/10 border border-white/10 shadow-lg rounded-xl p-4 transition-all duration-300 hover:border-pink-500/30 group">
              <div className="flex items-center space-x-3">
                <div className="bg-pink-500/10 p-2 rounded-full group-hover:bg-pink-500/20 transition-all">
                  <UserPlus className="h-4 w-4 text-pink-500" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Find Others</p>
                  <h3 className="text-lg font-semibold text-white">Add Friends</h3>
                </div>
              </div>
            </div>
          </div>
          
          {/* Friends manager container with enhanced glass effect */}
          <div className="animate-fade-in backdrop-blur-sm bg-background-light/10 border border-white/10 shadow-xl rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/15 hover:bg-background-light/15 relative"
              style={{ animationDelay: '0.2s' }}>
            {/* Decorative top accent bar */}
            <div className="h-1 w-full bg-gradient-to-r from-primary via-secondary to-pink-500"></div>
            
            <div className="p-6 md:p-8 lg:p-10">
              <FriendsManager />
            </div>
          </div>
          
          {/* Enhanced visual indicator */}
          <div className="mt-10 flex justify-center">
            <div className="relative">
              <div className="h-1.5 w-28 rounded-full bg-gradient-to-r from-primary/40 via-secondary/40 to-pink-500/40 animate-pulse-slow" />
              <div className="absolute -top-1 -left-1 h-3.5 w-3.5 rounded-full bg-primary/40 animate-pulse-slow" style={{ animationDelay: '1s' }} />
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-secondary/40 animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
              <div className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-pink-500/40 animate-pulse-slow" style={{ animationDelay: '2s' }} />
            </div>
          </div>
          
          {/* Footer note */}
          <div className="mt-6 text-center text-xs text-muted-foreground/60 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            Connect with friends to share experiences and participate in challenges together
          </div>
        </div>
      </div>
    </Layout>
  );
} 