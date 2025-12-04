"use client";

import React from 'react';
import { useRecommendedChallenges } from './hooks/useRecommendedChallenges';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { 
  Users, 
  Calendar, 
  Target, 
  Star,
  ThumbsUp,
  Sparkles,
  Zap,
  TrendingUp
} from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { Challenge } from '@/types/challenge';

function LoadingState() {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="w-10 h-10 rounded-full border-4 border-teal-100 border-t-teal-600 animate-spin"></div>
    </div>
  );
}

export default function RecommendedChallenges() {
  const { recommendedChallenges, loading, error } = useRecommendedChallenges();
  
  if (loading) return <LoadingState />;
  if (error || recommendedChallenges.length === 0) return null;

  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-br from-teal-500 to-emerald-600 p-2 rounded-lg">
          <Target className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">Recommended For You</h3>
          <p className="text-xs text-slate-400 mt-0.5">Challenges that match your interests and goals</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {recommendedChallenges.map((challenge, index) => (
          <RecommendedCard 
            key={challenge.id} 
            challenge={challenge} 
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

function RecommendedCard({ challenge, index }: Readonly<{ challenge: Challenge; index: number }>) {
  const router = useRouter();
  
  const handleCardClick = () => {
    router.push(`/challenges/${challenge.id}`);
  };
    
  // Background gradients based on category
  const gradients = {
    fitness: "from-teal-500/10 to-emerald-700/20 border-teal-500/20",
    mindfulness: "from-teal-500/10 to-emerald-700/20 border-teal-500/20", 
    learning: "from-teal-500/10 to-emerald-700/20 border-teal-500/20",
    reading: "from-teal-500/10 to-emerald-700/20 border-teal-500/20",
    health: "from-teal-500/10 to-emerald-700/20 border-teal-500/20",
    default: "from-teal-500/10 to-emerald-700/20 border-teal-500/20"
  };
  
  const categoryIcons = {
    fitness: <TrendingUp className="h-3.5 w-3.5 mr-1.5" />,
    mindfulness: <Sparkles className="h-3.5 w-3.5 mr-1.5" />,
    learning: <Zap className="h-3.5 w-3.5 mr-1.5" />,
    reading: <Star className="h-3.5 w-3.5 mr-1.5" />,
    health: <ThumbsUp className="h-3.5 w-3.5 mr-1.5" />,
    default: <Star className="h-3.5 w-3.5 mr-1.5" />
  };
  
  const categoryKey = challenge.category as keyof typeof gradients || 'default';
  const gradient = gradients[categoryKey] || gradients.default;
  const categoryIcon = categoryIcons[categoryKey] || categoryIcons.default;

  // @ts-ignore - mock data includes match_score
  const matchScore = challenge.match_score || 85;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
    >
      <Card 
        className={`bg-gradient-to-br ${gradient} border border-slate-800 hover:border-teal-500/50 cursor-pointer transition-all duration-300 overflow-hidden relative group h-full flex flex-col`}
        onClick={handleCardClick}
      >
        {/* Match score indicator */}
        <div className="absolute top-3 right-3 flex items-center px-2 py-1 rounded-full bg-teal-500/30 text-xs font-semibold text-teal-300">
          <Target className="h-3 w-3 mr-1" />
          {matchScore}% match
        </div>
        
        <div className="p-5 flex flex-col h-full">
          {/* Title */}
          <h4 className="text-md font-semibold text-white mb-3 mt-4 group-hover:text-teal-200 transition-colors duration-300">{challenge.title}</h4>
          
          {/* Creator */}
          <div className="flex items-center gap-2 mb-3">
            <Avatar className="h-5 w-5 border border-slate-700">
              {/* <AvatarImage src={challenge.creator.avatar_url} alt={challenge.creator.display_name} /> */}
              <AvatarFallback className="text-xs bg-slate-800">
                {challenge.creator?.username.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="text-xs text-slate-400">by {challenge.creator?.username}</span>
          </div>
          
          {/* Category badge */}
          <div className="mb-3">
            <Badge 
              variant="secondary" 
              className="bg-slate-800/80 text-teal-300 border-none px-2 py-0.5 text-xs flex items-center w-fit"
            >
              {categoryIcon}
              {challenge.category}
            </Badge>
          </div>
          
          {/* Stats */}
          <div className="flex gap-3 mt-auto text-xs text-slate-400">
            <div className="flex items-center">
              <Users className="h-3 w-3 mr-1 text-teal-400" />
              {challenge.participant_count}
            </div>
            <div className="flex items-center">
              <Calendar className="h-3 w-3 mr-1 text-teal-400" />
              {challenge.start_date ? format(new Date(challenge.start_date), 'MMM d') : 'Flexible start'}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
} 