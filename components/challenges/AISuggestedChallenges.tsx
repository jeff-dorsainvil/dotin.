"use client";

import React, { useRef } from 'react';
import { useAISuggestedChallenges } from './hooks/useAISuggestedChallenges';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Sparkles, 
  ArrowRight, 
  ThumbsUp, 
  ThumbsDown, 
  Calendar,
  Info,
  Star,
  TrendingUp,
  Zap
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { motion } from 'framer-motion';
import { Challenge } from '@/types/challenge';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';

export default function AISuggestedChallenges() {
  const { suggestions, loading, error } = useAISuggestedChallenges();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  if (loading) return <LoadingState />;
  if (error) return null; // Silently fail if there's an error
  if (suggestions.length === 0) return null;

  return (
    <div className="space-y-6 max-w-full p-4 bg-gradient-to-br  border-indigo-500/15 rounded-2xl overflow-visible">

      <div className="relative w-full overflow-x-auto overflow-y-visible pt-4 px-2 -my-4">
        <div 
          className="flex gap-6 overflow-x-auto overflow-y-visible no-scrollbar py-4" 
          ref={scrollContainerRef}
          style={{ 
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {suggestions.map((challenge, index) => (
            <SuggestionCard 
              key={challenge.id} 
              challenge={challenge} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function SuggestionCard({ challenge, index }: Readonly<{ challenge: Challenge; index: number }>) {
  const router = useRouter();
  const [feedback, setFeedback] = React.useState<'liked' | 'disliked' | null>(null);
  const [isHovered, setIsHovered] = React.useState(false);
  const [feedbackAnimation, setFeedbackAnimation] = React.useState(false);
  
  const handleCardClick = () => {
    router.push(`/challenges/${challenge.id}`);
  };

  const handleJoinClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    router.push(`/challenges/${challenge.id}`);
  };

  const handleFeedback = (e: React.MouseEvent, type: 'liked' | 'disliked') => {
    e.stopPropagation(); // Prevent card click
    setFeedback(type);
    // Add animation
    setFeedbackAnimation(true);
    setTimeout(() => setFeedbackAnimation(false), 500);
    // In a real implementation, you would send this feedback to an API
    console.log(`User ${type} challenge: ${challenge.id}`);
  };

  const formattedStartDate = challenge.start_date 
    ? format(new Date(challenge.start_date), 'MMM d, yyyy')
    : 'Flexible start';
    
  // Background gradients based on category
  const gradients = {
    fitness: "from-indigo-500/10 to-violet-700/30 border-indigo-500/15",
    mindfulness: "from-indigo-500/10 to-violet-700/30 border-indigo-500/15", 
    learning: "from-indigo-500/10 to-violet-700/30 border-indigo-500/15",
    reading: "from-indigo-500/10 to-violet-700/30 border-indigo-500/15",
    default: "from-indigo-500/10 to-violet-700/30 border-indigo-500/15"
  };
  
  const categoryColors = {
    fitness: "bg-indigo-500/30 text-indigo-300",
    mindfulness: "bg-indigo-500/30 text-indigo-300",
    learning: "bg-indigo-500/30 text-indigo-300",
    reading: "bg-indigo-500/30 text-indigo-300",
    default: "bg-indigo-500/30 text-indigo-300"
  };
  
  const categoryIcons = {
    fitness: <TrendingUp className="h-3.5 w-3.5 mr-1.5" />,
    mindfulness: <Sparkles className="h-3.5 w-3.5 mr-1.5" />,
    learning: <Zap className="h-3.5 w-3.5 mr-1.5" />,
    reading: <Star className="h-3.5 w-3.5 mr-1.5" />,
    default: <Star className="h-3.5 w-3.5 mr-1.5" />
  };
  
  const categoryKey = challenge.category as keyof typeof gradients || 'default';
  const gradient = gradients[categoryKey] || gradients.default;
  const categoryColor = categoryColors[categoryKey] || categoryColors.default;
  const categoryIcon = categoryIcons[categoryKey] || categoryIcons.default;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      className="relative z-10 transform-gpu"
    >
      <motion.div
        whileHover={{ y: -10, scale: 1.03 }}
        animate={feedbackAnimation ? { scale: [1, 1.06, 1] } : {}}
        transition={{ type: "spring", stiffness: 300 }}
        className={`flex-none w-[320px] rounded-2xl overflow-hidden border border-indigo-500/50 cursor-pointer relative group transform-gpu`}
        style={{ willChange: 'transform' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleCardClick}
      >
        
        <div className="p-6 flex flex-col h-full relative z-10">
          {/* Category Badge */}
          <div className="flex justify-between items-start mb-4">
            {challenge.category && (
              <Badge 
                variant="secondary" 
                className={`font-medium ${categoryColor} border-none px-3 py-1 flex items-center`}
              >
                {categoryIcon}
                {challenge.category}
              </Badge>
            )}
            
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild onClick={(e) => e.stopPropagation()}>
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-slate-800/40 text-slate-300 hover:text-white hover:bg-slate-700/60">
                    <Info className="h-3.5 w-3.5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top" className="bg-slate-900 border-slate-700">
                  <p className="text-xs">AI suggested based on your interests</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          
          {/* Title */}
          <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-indigo-200 transition-colors duration-300">{challenge.title}</h3>
          
          {/* Description
          <p className="text-sm text-slate-300 mb-5 flex-grow overflow-hidden text-ellipsis line-clamp-3 group-hover:text-slate-200 transition-colors duration-300">
            {challenge.description}
          </p> */}
          
          {/* Stats */}
          <div className="flex flex-col gap-2 text-xs text-slate-400 mb-5">
            <div className="flex items-center bg-slate-800/40 rounded-full px-3 py-1.5">
              <Users className="h-3.5 w-3.5 mr-2 text-indigo-400" />
              <span>{challenge.participant_count} participants</span>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-3 justify-between">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 bg-gradient-to-r from-indigo-600/90 to-purple-600/90 border-0 text-white hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 font-medium"
              onClick={handleJoinClick}
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Join Challenge
            </Button>
            
            {/* Feedback Buttons */}
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                className={`h-9 w-9 rounded-full ${feedback === 'liked' ? 'bg-green-600/30 text-green-400 border border-green-500/30' : 'bg-slate-800/60 hover:bg-slate-700 text-slate-400 hover:text-white'} transition-all duration-300`}
                onClick={(e) => handleFeedback(e, 'liked')}
                disabled={feedback === 'disliked'}
              >
                <ThumbsUp className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={`h-9 w-9 rounded-full ${feedback === 'disliked' ? 'bg-red-600/30 text-red-400 border border-red-500/30' : 'bg-slate-800/60 hover:bg-slate-700 text-slate-400 hover:text-white'} transition-all duration-300`}
                onClick={(e) => handleFeedback(e, 'disliked')}
                disabled={feedback === 'liked'}
              >
                <ThumbsDown className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Reflection effect */}
      <div className="h-[15px] w-[80%] mx-auto mt-1 rounded-full bg-gradient-to-r from-transparent via-slate-500/10 to-transparent blur-sm"></div>
    </motion.div>
  );
}

function LoadingState() {
  return (
    <div className="mb-12 space-y-6 max-w-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-slate-700 animate-pulse rounded-lg" />
          <div>
            <div className="h-6 w-48 bg-slate-700 animate-pulse rounded mb-1" />
            <div className="h-3 w-64 bg-slate-800 animate-pulse rounded" />
          </div>
        </div>
        <div className="h-9 w-24 bg-slate-700 animate-pulse rounded-md" />
      </div>
      
      <div className="relative max-w-full">
        <div className="flex gap-6 overflow-hidden">
          {[1, 2, 3].map((i) => (
            <div key={i} className="relative">
              <div className="flex-none w-[320px] h-[260px] bg-gradient-to-br from-slate-800/50 to-slate-900/30 rounded-2xl border border-slate-700/30 animate-pulse">
                <div className="p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="h-6 w-28 bg-slate-700/50 animate-pulse rounded-full" />
                    <div className="h-8 w-8 bg-slate-700/50 animate-pulse rounded-full" />
                  </div>
                  <div className="h-6 w-full bg-slate-700/50 animate-pulse rounded mb-3" />
                  <div className="h-4 w-full bg-slate-700/50 animate-pulse rounded mb-2" />
                  <div className="h-4 w-3/4 bg-slate-700/50 animate-pulse rounded mb-2" />
                  <div className="h-4 w-5/6 bg-slate-700/50 animate-pulse rounded mb-5" />
                  <div className="h-7 w-36 bg-slate-700/50 animate-pulse rounded-full mb-5" />
                  <div className="flex gap-3 justify-between">
                    <div className="h-9 w-full bg-slate-700/50 animate-pulse rounded-md" />
                    <div className="flex gap-2">
                      <div className="h-9 w-9 bg-slate-700/50 animate-pulse rounded-full" />
                      <div className="h-9 w-9 bg-slate-700/50 animate-pulse rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-[15px] w-[80%] mx-auto mt-1 bg-slate-800/20 animate-pulse rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 