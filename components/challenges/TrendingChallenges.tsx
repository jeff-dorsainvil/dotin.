"use client";

import React, { useRef } from 'react';
import { useTrendingChallenges } from './hooks/useTrendingChallenges';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  TrendingUp, 
  ArrowRight, 
  Calendar,
  Star,
  Sparkles,
  Zap,
  Award
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Challenge } from '@/types/challenge';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

function LoadingState() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin"></div>
        <p className="mt-4 text-sm text-muted-foreground">Loading trending challenges...</p>
      </div>
    </div>
  );
}

export default function TrendingChallenges() {
  const { trendingChallenges, loading, error } = useTrendingChallenges();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  if (loading) return <LoadingState />;
  if (error) return null; // Silently fail if there's an error
  if (trendingChallenges.length === 0) return null;

  return (
    <div className="space-y-6 max-w-full p-4 border-pink-500/15 rounded-2xl overflow-visible">

      <div className="relative w-full overflow-x-auto overflow-y-visible pt-4 px-2 -my-4">
        <div 
          className="flex gap-6 overflow-x-auto overflow-y-visible no-scrollbar py-4" 
          ref={scrollContainerRef}
          style={{ 
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {trendingChallenges.map((challenge, index) => (
            <TrendingCard 
              key={challenge.id} 
              challenge={challenge} 
              index={index} 
              rank={index + 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function TrendingCard({ challenge, index, rank }: Readonly<{ challenge: Challenge; index: number; rank: number }>) {
  const router = useRouter();
  
  const handleCardClick = () => {
    router.push(`/challenges/${challenge.id}`);
  };

  const handleJoinClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    router.push(`/challenges/${challenge.id}`);
  };

  const formattedStartDate = challenge.start_date 
    ? format(new Date(challenge.start_date), 'MMM d, yyyy')
    : 'Flexible start';
    
  // Background gradients based on category
  const gradients = {
    fitness: "from-slate-700/40 to-slate-800/50 border-slate-600/20",
    mindfulness: "from-slate-700/40 to-slate-800/50 border-slate-600/20", 
    learning: "from-slate-700/40 to-slate-800/50 border-slate-600/20",
    reading: "from-slate-700/40 to-slate-800/50 border-slate-600/20",
    default: "from-slate-700/40 to-slate-800/50 border-slate-600/20"
  };
  
  const categoryColors = {
    fitness: "bg-slate-700/50 text-slate-300",
    mindfulness: "bg-slate-700/50 text-slate-300",
    learning: "bg-slate-700/50 text-slate-300",
    reading: "bg-slate-700/50 text-slate-300",
    default: "bg-slate-700/50 text-slate-300"
  };
  
  const categoryIcons = {
    fitness: <TrendingUp className="h-3.5 w-3.5 mr-1.5" />,
    mindfulness: <Sparkles className="h-3.5 w-3.5 mr-1.5" />,
    learning: <Zap className="h-3.5 w-3.5 mr-1.5" />,
    reading: <Star className="h-3.5 w-3.5 mr-1.5" />,
    default: <Star className="h-3.5 w-3.5 mr-1.5" />
  };
  
  const categoryKey = challenge.category as keyof typeof gradients || 'default';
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
        transition={{ type: "spring", stiffness: 300 }}
        className={`flex-none w-[320px] rounded-2xl overflow-hidden border border-slate-700/40 cursor-pointer relative group transform-gpu`}
        style={{ willChange: 'transform' }}
        onClick={handleCardClick}
      >
        
        <div className="p-6 flex flex-col h-full relative z-10">
          {/* Trending Rank */}
          <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center text-white font-bold text-sm z-10">
            #{rank}
          </div>
          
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
          </div>
          
          {/* Title */}
          <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-slate-300 transition-colors duration-300">{challenge.title}</h3>
          
          {/* Creator */}
          <div className="flex items-center gap-2 mb-4">
            <Avatar className="h-6 w-6 border border-slate-700">
              {/* <AvatarImage src={challenge.creator.avatar_url} alt={challenge.creator.display_name} /> */}
              <AvatarFallback className="text-xs bg-slate-800">
                {challenge.creator?.username.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="text-xs text-slate-400">by @{challenge.creator?.username}</span>
          </div>
          
          {/* Stats */}
          <div className="flex flex-col gap-2 text-xs text-slate-400 mb-5">
            <div className="flex items-center bg-slate-800/40 rounded-full px-3 py-1.5">
              <Users className="h-3.5 w-3.5 mr-2 text-slate-400" />
              <span>{challenge.participant_count} participants</span>
            </div>
            <div className="flex items-center bg-slate-800/40 rounded-full px-3 py-1.5">
              <Calendar className="h-3.5 w-3.5 mr-2 text-slate-400" />
              <span>Starts {formattedStartDate}</span>
            </div>
          </div>
          
          {/* Action Button */}
          <Button
            variant="outline"
            size="sm"
            className="w-full bg-slate-700 hover:bg-slate-600 border-slate-600 text-white transition-all duration-300 font-medium"
            onClick={handleJoinClick}
          >
            <Award className="h-4 w-4 mr-2" />
            Join Challenge
          </Button>
        </div>
      </motion.div>
      
      {/* Reflection effect */}
      <div className="h-[15px] w-[80%] mx-auto mt-1 rounded-full bg-gradient-to-r from-transparent via-slate-500/10 to-transparent blur-sm"></div>
    </motion.div>
  );
} 