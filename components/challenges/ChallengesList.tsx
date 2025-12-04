"use client";

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  Search, 
  Filter, 
  Tag, 
  Sparkles,
  Plus,
  Calendar,
  User,
  ChevronRight,
  ArrowRight,
  Award,
  Timer
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useChallenges } from './hooks/useChallenges';
import { useFilters, CATEGORIES } from './hooks/useFilters';
import { LoadingState, ErrorState, EmptyState } from './states';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { format, differenceInDays } from 'date-fns';
import { Challenge } from '@/types/challenge';

export default function ChallengesList() {
  const searchParams = useSearchParams();
  const filterParam = searchParams.get('filter');
  
  const { 
    challenges, 
    loading, 
    error, 
    filter, 
    setFilter, 
    joinedCount,
    handleJoinChallenge 
  } = useChallenges(filterParam);
  
  const {
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    filteredChallenges,
    resetFilters
  } = useFilters(challenges);

  // Early returns for loading/error states
  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;

  return (
    <div className="space-y-8">
      {/* Search and Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <Input 
            placeholder="Search challenges..." 
            className="pl-9 bg-slate-900/50 border-slate-700/50 focus:border-slate-600 rounded-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            className="border-slate-700 bg-slate-900/50"
            onClick={resetFilters}
          >
            <Filter className="h-4 w-4 mr-2" />
            Reset
          </Button>
          
          <div className="relative group">
            <Button 
              variant="outline" 
              size="sm"
              className="border-slate-700 bg-slate-900/50"
            >
              <Tag className="h-4 w-4 mr-2" />
              {selectedCategory ? selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1) : 'Categories'}
            </Button>
            
            <div className="absolute top-full right-0 mt-1 z-10 bg-slate-800 rounded-lg border border-slate-700 shadow-lg p-2 w-48 hidden group-hover:block">
              <div className="flex flex-col gap-1">
                {CATEGORIES.map(category => (
                  <Button 
                    key={category}
                    variant="ghost" 
                    size="sm"
                    className={`justify-start text-sm py-1 ${selectedCategory === category ? 'bg-slate-700/70 text-white' : 'text-slate-300'}`}
                    onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Category Pills on smaller screens */}
      <div className="flex flex-wrap gap-2 sm:hidden">
        {CATEGORIES.map(category => (
          <Badge 
            key={category}
            className={`
              cursor-pointer text-white border-none py-1 px-3
              ${selectedCategory === category 
                ? 'bg-primary' 
                : 'bg-slate-700/70 hover:bg-slate-600/70'
              }
            `}
            onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </Badge>
        ))}
      </div>
      
      {/* Challenge Cards */}
      {filteredChallenges.length === 0 ? (
        <EmptyState 
          filter={filter} 
          hasSearchTerm={!!searchTerm} 
          hasSelectedCategory={!!selectedCategory} 
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredChallenges.map((challenge, index) => (
            <ChallengeCard 
              key={challenge.id} 
              challenge={challenge} 
              onJoin={handleJoinChallenge}
              index={index}
            />
          ))}
        </div>
      )}
      
      {/* Floating Action Button for Mobile */}
      <div className="fixed right-6 bottom-6 sm:hidden z-10">
        <Link href="/challenges/create">
          <Button size="icon" className="h-14 w-14 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg">
            <Plus className="h-6 w-6" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

interface ChallengeCardProps {
  challenge: Challenge;
  onJoin: (e: React.MouseEvent, challengeId: string) => void;
  index: number;
}

function ChallengeCard({ challenge, onJoin, index }: ChallengeCardProps) {
  // Get the time info
  const timeInfo = getTimeInfo(challenge);
  
  // Get random gradient based on category
  const gradient = getCategoryGradient(challenge.category);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
    >
      <Link href={`/challenges/${challenge.id}`} className="block h-full">
        <Card className="relative h-full overflow-hidden border-0 shadow-md transition-all duration-300 group-hover:shadow-xl">
          {/* Color bar at top for visual interest */}
          <div className={`h-1.5 w-full ${gradient.bar}`}></div>
          
          {/* Category badge and time status */}
          <div className="absolute top-4 left-4 right-4 flex justify-between">
            {challenge.category && (
              <Badge className={`${gradient.badge} text-xs font-medium`}>
                {challenge.category.charAt(0).toUpperCase() + challenge.category.slice(1)}
              </Badge>
            )}
            
            <div className={`flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${timeInfo.bgColor}`}>
              {timeInfo.icon}
              <span className="ml-1">{timeInfo.text}</span>
            </div>
          </div>
          
          {/* Main content */}
          <div className="p-6 pt-14">
            <h3 className="mb-3 text-xl font-bold text-white group-hover:text-primary transition-colors duration-300">
              {challenge.title}
            </h3>
            
            {challenge.description && (
              <p className="mb-6 text-sm text-slate-400 line-clamp-2 group-hover:text-slate-300 transition-colors duration-300">
                {challenge.description}
              </p>
            )}
            
            {/* Stats section */}
            <div className="mb-6 grid grid-cols-2 gap-3">
              <div className={`flex items-center rounded-lg ${gradient.statBg} p-2.5`}>
                <div className={`mr-3 rounded-full ${gradient.iconBg} p-1.5`}>
                  <Users className={`h-4 w-4 ${gradient.iconColor}`} />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Participants</div>
                  <div className="font-semibold text-white">{challenge.participant_count || 0}</div>
                </div>
              </div>
              
              <div className={`flex items-center rounded-lg ${gradient.statBg} p-2.5`}>
                <div className={`mr-3 rounded-full ${gradient.iconBg} p-1.5`}>
                  <Calendar className={`h-4 w-4 ${gradient.iconColor}`} />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Starts</div>
                  <div className="font-semibold text-white">{timeInfo.formattedStartDate}</div>
                </div>
              </div>
            </div>
            
            {/* Creator and action */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Avatar className="h-7 w-7 mr-2 border border-slate-700">
                  <AvatarImage 
                    src={challenge.creator?.avatar_url || ''}
                    alt={challenge.creator?.display_name || 'User'}
                  />
                  <AvatarFallback className="bg-slate-800 text-xs">
                    {challenge.creator?.display_name?.substring(0, 2).toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <span className="text-xs text-slate-400">
                  by <span className="text-slate-300">{challenge.creator?.display_name || 'Unknown'}</span>
                </span>
              </div>
              
              {challenge.joined ? (
                <Badge className="bg-primary/20 text-primary border-0 px-2.5 py-1">
                  <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                  Joined
                </Badge>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  className={`${gradient.joinButton} border-0`}
                  onClick={(e) => onJoin(e, challenge.id)}
                >
                  <Award className="h-3.5 w-3.5 mr-1.5" />
                  Join
                </Button>
              )}
            </div>
            
            {/* Visual indicator for interactive element */}
            <div className="absolute bottom-4 right-4 opacity-0 transform translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
              <ChevronRight className="h-5 w-5 text-primary" />
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

// Helper function to get time information
function getTimeInfo(challenge: Challenge) {
  const now = new Date();
  
  // Default values
  let text = 'Ongoing';
  let bgColor = 'bg-indigo-500/20 text-indigo-300';
  let icon = <Timer className="h-3.5 w-3.5" />;
  let formattedStartDate = 'Flexible start';
  
  // Only process dates if start_date is available
  if (challenge.start_date) {
    const startDate = new Date(challenge.start_date);
    const endDate = challenge.end_date ? new Date(challenge.end_date) : null;
    
    const daysUntilStart = differenceInDays(startDate, now);
    const daysRemaining = endDate ? differenceInDays(endDate, now) : null;
    
    if (daysUntilStart > 0) {
      text = `Starts in ${daysUntilStart} days`;
      bgColor = 'bg-amber-500/20 text-amber-300';
      icon = <Calendar className="h-3.5 w-3.5" />;
    } else if (daysRemaining && daysRemaining > 0) {
      text = `${daysRemaining} days left`;
      bgColor = 'bg-emerald-500/20 text-emerald-300';
      icon = <Timer className="h-3.5 w-3.5" />;
    } else if (daysRemaining && daysRemaining <= 0) {
      text = 'Completed';
      bgColor = 'bg-blue-500/20 text-blue-300';
      icon = <Award className="h-3.5 w-3.5" />;
    }
    
    // Format the start date
    formattedStartDate = format(startDate, 'MMM d');
  }
  
  return { text, bgColor, icon, formattedStartDate };
}

// Helper function to get category-based gradients
function getCategoryGradient(category?: string) {
  const gradients = {
    fitness: {
      bar: 'bg-gradient-to-r from-blue-500 to-cyan-400',
      badge: 'bg-blue-500/20 text-blue-300',
      statBg: 'bg-blue-500/10',
      iconBg: 'bg-blue-500/20',
      iconColor: 'text-blue-300',
      joinButton: 'bg-blue-500/20 text-blue-300 hover:bg-blue-500/30'
    },
    health: {
      bar: 'bg-gradient-to-r from-green-500 to-emerald-400',
      badge: 'bg-green-500/20 text-green-300',
      statBg: 'bg-green-500/10',
      iconBg: 'bg-green-500/20',
      iconColor: 'text-green-300',
      joinButton: 'bg-green-500/20 text-green-300 hover:bg-green-500/30'
    },
    productivity: {
      bar: 'bg-gradient-to-r from-amber-500 to-yellow-400',
      badge: 'bg-amber-500/20 text-amber-300',
      statBg: 'bg-amber-500/10',
      iconBg: 'bg-amber-500/20',
      iconColor: 'text-amber-300',
      joinButton: 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/30'
    },
    education: {
      bar: 'bg-gradient-to-r from-indigo-500 to-blue-400',
      badge: 'bg-indigo-500/20 text-indigo-300',
      statBg: 'bg-indigo-500/10',
      iconBg: 'bg-indigo-500/20',
      iconColor: 'text-indigo-300',
      joinButton: 'bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30'
    },
    creativity: {
      bar: 'bg-gradient-to-r from-purple-500 to-violet-400',
      badge: 'bg-purple-500/20 text-purple-300',
      statBg: 'bg-purple-500/10',
      iconBg: 'bg-purple-500/20',
      iconColor: 'text-purple-300',
      joinButton: 'bg-purple-500/20 text-purple-300 hover:bg-purple-500/30'
    },
    mindfulness: {
      bar: 'bg-gradient-to-r from-cyan-500 to-sky-400',
      badge: 'bg-cyan-500/20 text-cyan-300',
      statBg: 'bg-cyan-500/10',
      iconBg: 'bg-cyan-500/20',
      iconColor: 'text-cyan-300',
      joinButton: 'bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30'
    },
    social: {
      bar: 'bg-gradient-to-r from-pink-500 to-rose-400',
      badge: 'bg-pink-500/20 text-pink-300',
      statBg: 'bg-pink-500/10',
      iconBg: 'bg-pink-500/20',
      iconColor: 'text-pink-300',
      joinButton: 'bg-pink-500/20 text-pink-300 hover:bg-pink-500/30'
    },
    other: {
      bar: 'bg-gradient-to-r from-slate-500 to-slate-400',
      badge: 'bg-slate-500/20 text-slate-300',
      statBg: 'bg-slate-500/10',
      iconBg: 'bg-slate-500/20',
      iconColor: 'text-slate-300',
      joinButton: 'bg-slate-500/20 text-slate-300 hover:bg-slate-500/30'
    }
  };
  
  return gradients[category as keyof typeof gradients] || gradients.other;
}