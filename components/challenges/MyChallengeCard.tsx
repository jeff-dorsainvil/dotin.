import React from 'react';
import { Users, Award, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChallengeData } from '@/types/challenge';
import { FilterType } from '@/hooks/useChallenges';
import { useTimeInfo } from '@/hooks/useTimeInfo';

// Status Badge Component
interface StatusBadgeProps {
  filter: FilterType;
  timeInfo: string;
  bgColor: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ 
  filter, 
  timeInfo,
  bgColor
}) => (
  <div className={`flex items-center rounded-full px-2 py-0.5 text-xs ${bgColor}`}>
    {filter === 'completed' ? (
      <Award className="h-3.5 w-3.5 mr-1" />
    ) : (
      <Timer className="h-3.5 w-3.5 mr-1" />
    )}
    <span>{timeInfo}</span>
  </div>
);

// Challenge Card Component
interface ChallengeCardProps {
  challenge: ChallengeData;
  filter: FilterType;
  index: number;
}

export const MyChallengeCard: React.FC<ChallengeCardProps> = ({ 
  challenge, 
  filter, 
  index 
}) => {
  const { text, bgColor, formattedStartDate } = useTimeInfo(challenge);
  
  return (
    <motion.div
      key={challenge.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
    >
      <Link href={`/challenges/${challenge.id}`}>
        <Card className="h-full cursor-pointer border-0 bg-slate-800/50 hover:bg-slate-800/70 transition-all duration-300 overflow-hidden relative group backdrop-blur-sm shadow-md">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/40 via-purple-500/40 to-violet-500/40 group-hover:opacity-100 opacity-70"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="p-5 relative z-10">
            <div className="flex justify-between items-start mb-4">
              {challenge.category && (
                <Badge className="bg-slate-700/70 text-blue-200 py-1 px-2 text-xs border border-blue-500/20">
                  {challenge.category.charAt(0).toUpperCase() + challenge.category.slice(1)}
                </Badge>
              )}
              
              <StatusBadge filter={filter} timeInfo={text} bgColor={bgColor} />
            </div>
            
            <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-100 transition-colors duration-300">
              {challenge.title}
            </h3>
            
            {challenge.description && (
              <p className="text-sm text-slate-400 mb-6 line-clamp-2 group-hover:text-slate-300 transition-colors duration-300">
                {challenge.description}
              </p>
            )}
            
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-1.5">
                <Avatar className="h-6 w-6 border border-blue-500/20">
                  {challenge.creator?.profile_picture_url ? (
                    <AvatarImage src={challenge.creator.profile_picture_url} />
                  ) : (
                    <AvatarFallback className="bg-gradient-to-br from-blue-900/80 to-purple-900/80 text-xs text-blue-200">
                      {challenge.creator?.username?.substring(0, 2).toUpperCase() || 'U'}
                    </AvatarFallback>
                  )}
                </Avatar>
                <span className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                  {challenge.isCreator ? 'Your creation' : `@${challenge.creator?.username || 'anonymous'}`}
                </span>
              </div>
              
              <div className="flex items-center text-xs text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                <Users className="h-3.5 w-3.5 mr-1 text-blue-400/50" />
                <span>{challenge.start_date ? formattedStartDate : 'Flexible'}</span>
              </div>
            </div>
            
            <Button
              variant="outline"
              className="w-full bg-transparent border border-slate-700 hover:border-blue-500/30 hover:bg-blue-500/10 text-slate-300 hover:text-blue-300 transition-all duration-300"
              size="sm"
            >
              {filter === 'completed' 
                ? 'View Your Results' 
                : filter === 'active' 
                  ? 'Continue Challenge' 
                  : 'Manage Your Challenge'}
            </Button>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}; 