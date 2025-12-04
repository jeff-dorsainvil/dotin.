"use client";

import React from 'react';
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Users } from "lucide-react";
import { Challenge } from '@/types/challenge';
import { useRouter } from 'next/navigation';

interface ChallengeCardProps {
  challenge: Challenge;
  index: number;
  viewMode: 'grid' | 'list';
  onJoin: (e: React.MouseEvent, challengeId: string) => void;
  timeInfo: {
    text: string;
    bgColor: string;
    formattedStartDate: string;
  };
}

export function ChallengeCard({ challenge, index, viewMode, onJoin, timeInfo }: ChallengeCardProps) {
  const router = useRouter();
  
  const handleCardClick = () => {
    router.push(`/challenges/${challenge.id}`);
  };
  
  const handleJoinClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onJoin(e, challenge.id);
  };
  
  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className="group"
        onClick={handleCardClick}
      >
        <Card className="cursor-pointer border-0 bg-slate-800/30 hover:bg-slate-800/50 transition-all duration-300 overflow-hidden relative group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/70 to-purple-500/70 group-hover:opacity-100 opacity-80"></div>
          <div className="flex flex-col sm:flex-row items-start p-4 gap-4">
            <div className="w-full sm:w-2/3">
              <div className="flex justify-between items-start mb-2">
                {challenge.category && (
                  <Badge className="bg-slate-700/80 text-slate-300 py-1 px-2 text-xs">
                    {challenge.category.charAt(0).toUpperCase() + challenge.category.slice(1)}
                  </Badge>
                )}
                
                <div className={`flex items-center rounded-full px-2 py-0.5 text-xs ${timeInfo.bgColor}`}>
                  <Calendar className="h-3.5 w-3.5 mr-1" />
                  <span>{timeInfo.text}</span>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-500 transition-colors duration-300">
                {challenge.title}
              </h3>
              
              {challenge.description && (
                <p className="text-sm text-slate-400 mb-3 line-clamp-2">
                  {challenge.description}
                </p>
              )}
              
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6 border border-slate-700">
                  {challenge.creator?.avatar_url ? (
                    <AvatarImage src={challenge.creator.avatar_url} />
                  ) : (
                    <AvatarFallback className="bg-slate-800 text-xs">
                      {challenge.creator?.username?.substring(0, 2).toUpperCase() || 'U'}
                    </AvatarFallback>
                  )}
                </Avatar>
                <span className="text-xs text-slate-400">
                  by @{challenge.creator?.username || 'anonymous'}
                </span>
              </div>
            </div>
            
            <div className="flex flex-col w-full sm:w-1/3 gap-3 sm:items-end">
              <div className="flex items-center gap-2 text-sm w-full sm:justify-end">
                <div className="flex items-center text-slate-400">
                  <Users className="h-4 w-4 mr-1.5 text-slate-500" />
                  <span>{challenge.participant_count || 0} participants</span>
                </div>
              </div>
              
              <Button
                variant={challenge.joined ? "secondary" : "default"}
                size="sm"
                className={challenge.joined 
                  ? "bg-slate-700/50 hover:bg-slate-700/70 text-slate-200" 
                  : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border-0"
                }
                onClick={handleJoinClick}
                disabled={challenge.joined}
              >
                {challenge.joined ? 'Joined' : 'Join Challenge'}
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    );
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
      onClick={handleCardClick}
    >
      <Card className="h-full cursor-pointer border-0 bg-slate-800/30 hover:bg-slate-800/50 transition-all duration-300 overflow-hidden relative group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/70 to-purple-500/70 group-hover:opacity-100 opacity-80"></div>
        <div className="p-5">
          <div className="flex justify-between items-start mb-4">
            {challenge.category && (
              <Badge className="bg-slate-700/80 text-slate-300 py-1 px-2 text-xs">
                {challenge.category.charAt(0).toUpperCase() + challenge.category.slice(1)}
              </Badge>
            )}
            
            <div className={`flex items-center rounded-full px-2 py-0.5 text-xs ${timeInfo.bgColor}`}>
              <Calendar className="h-3.5 w-3.5 mr-1" />
              <span>{timeInfo.text}</span>
            </div>
          </div>
          
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-500 transition-colors duration-300">
            {challenge.title}
          </h3>
          
          {challenge.description && (
            <p className="text-sm text-slate-400 mb-6 line-clamp-2">
              {challenge.description}
            </p>
          )}
          
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-1.5">
              <Avatar className="h-6 w-6 border border-slate-700">
                {challenge.creator?.avatar_url ? (
                  <AvatarImage src={challenge.creator.avatar_url} />
                ) : (
                  <AvatarFallback className="bg-slate-800 text-xs">
                    {challenge.creator?.username?.substring(0, 2).toUpperCase() || 'U'}
                  </AvatarFallback>
                )}
              </Avatar>
              <span className="text-xs text-slate-400">
                @{challenge.creator?.username || 'anonymous'}
              </span>
            </div>
            
            <div className="flex items-center text-xs text-slate-400">
              <Users className="h-3.5 w-3.5 mr-1 text-slate-500" />
              <span>{challenge.participant_count || 0}</span>
            </div>
          </div>
          
          <Button
            variant={challenge.joined ? "secondary" : "default"}
            className={`w-full ${challenge.joined 
              ? "bg-slate-700/50 hover:bg-slate-700/70 text-slate-200" 
              : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border-0"
            }`}
            size="sm"
            onClick={handleJoinClick}
            disabled={challenge.joined}
          >
            {challenge.joined ? 'Joined' : 'Join Challenge'}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
} 