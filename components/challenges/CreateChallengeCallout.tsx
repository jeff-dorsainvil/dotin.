"use client";

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Users, Trophy, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CreateChallengeCallout() {
  return (
    <div className="mb-12">
      <Card className="border-0 bg-gradient-to-br from-violet-500/5 to-fuchsia-500/10 overflow-hidden">
        <div className="px-6 py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="bg-gradient-to-br from-violet-500 to-fuchsia-600 p-4 rounded-xl">
              <Plus className="h-6 w-6 text-white" />
            </div>
            
            <div className="text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Create Your Own Challenge</h3>
              <p className="text-sm text-slate-300 max-w-md">
                Have a unique habit or goal? Start your own challenge and invite others to join you on the journey.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/challenges/create">
              <Button className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white border-0 px-4 py-2 h-auto">
                <Plus className="h-4 w-4 mr-2" />
                Create Challenge
              </Button>
            </Link>
            
            <Link href="/templates">
              <Button variant="outline" className="border-violet-500/50 text-violet-300 hover:text-white hover:bg-violet-700/30">
                <Star className="h-4 w-4 mr-2" />
                Browse Templates
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="bg-slate-900/60 border-t border-violet-500/20 px-6 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Users className="h-4 w-4 text-violet-400" />
                <span>820+ people created challenges</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Trophy className="h-4 w-4 text-amber-400" />
                <span>2,400+ active challenges</span>
              </div>
            </div>
            
            <Link 
              href="/how-to-create" 
              className="flex items-center gap-1 text-sm text-violet-300 hover:text-violet-200 transition-colors"
            >
              <span>Learn how to create effective challenges</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
} 