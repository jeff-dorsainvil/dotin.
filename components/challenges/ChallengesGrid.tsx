"use client";

import React from 'react';
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Grid, List, ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ChallengeCard } from "./ChallengeCard";
import { LoadingState, ErrorState, EmptyState } from './states';
import { Challenge } from '@/types/challenge';

interface ChallengesGridProps {
  viewMode: 'grid' | 'list';
  setViewMode: (mode: 'grid' | 'list') => void;
  sortOption: string;
  challenges: Challenge[];
  loading: boolean;
  error: string | null;
  filter: 'all' | 'active' | 'completed' | 'joined';
  joinedCount: number;
  handleJoinChallenge: (e: React.MouseEvent, challengeId: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  handleTabChange: (value: 'all' | 'active' | 'completed' | 'joined') => void;
  handleSortChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  resetFilters: () => void;
  CATEGORIES: string[];
  sortedChallenges: Challenge[];
  shouldShowEmptyState: boolean;
  getTimeInfo: (challenge: Challenge) => {
    text: string;
    bgColor: string;
    formattedStartDate: string;
  };
}

export function ChallengesGrid({
  viewMode,
  setViewMode,
  sortOption,
  loading,
  error,
  filter,
  joinedCount,
  handleJoinChallenge,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  handleTabChange,
  handleSortChange,
  resetFilters,
  CATEGORIES,
  sortedChallenges,
  shouldShowEmptyState,
  getTimeInfo
}: Readonly<ChallengesGridProps>) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mt-8 backdrop-blur-sm rounded-2xl overflow-hidden"
    >
      {/* Header Section */}
      <div className="py-6 px-6 bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-indigo-900/30 border-b border-slate-700/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="bg-gradient-to-br from-blue-500/80 to-indigo-600/80 p-2 rounded-xl mr-3 shadow-md">
              <Grid className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Discover Challenges</h2>
              <p className="text-sm text-slate-400 mt-0.5">Find the perfect challenge to achieve your goals</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-3">
            <Button 
              size="sm" 
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md border-0"
              asChild
            >
              <a href="/challenges/create">
                <span className="flex items-center">
                  <span className="h-4 w-4 mr-1.5">+</span>
                  Create New
                </span>
              </a>
            </Button>
          </div>
        </div>
        
        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <div className="relative flex-1 w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input 
              placeholder="Search challenges..." 
              className="pl-9 bg-slate-900/50 border-slate-700/50 focus:border-slate-600 rounded-lg h-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <Tabs 
              defaultValue={filter} 
              value={filter}
              onValueChange={(value) => handleTabChange(value as 'all' | 'active' | 'completed' | 'joined')}
              className="w-full md:w-auto"
            >
              <TabsList className="bg-slate-900/50 border border-slate-700/50 p-1 h-10">
                <TabsTrigger 
                  value="all" 
                  className="rounded-md data-[state=active]:bg-slate-700 data-[state=active]:text-white h-8 px-3"
                >
                  All
                </TabsTrigger>
                <TabsTrigger 
                  value="active" 
                  className="rounded-md data-[state=active]:bg-slate-700 data-[state=active]:text-white h-8 px-3"
                >
                  Active
                </TabsTrigger>
                <TabsTrigger 
                  value="completed" 
                  className="rounded-md data-[state=active]:bg-slate-700 data-[state=active]:text-white h-8 px-3"
                >
                  Completed
                </TabsTrigger>
                <TabsTrigger 
                  value="joined" 
                  className="rounded-md data-[state=active]:bg-slate-700 data-[state=active]:text-white h-8 px-3"
                >
                  Joined {joinedCount > 0 && (
                    <span className="ml-1 px-1.5 py-0.5 bg-primary/20 text-primary rounded-full text-[10px]">
                      {joinedCount}
                    </span>
                  )}
                </TabsTrigger>
              </TabsList>
            </Tabs>
            
            <Button 
              variant="outline" 
              size="icon" 
              className="h-10 w-10 border-slate-700/50 bg-slate-900/50 hover:bg-slate-800/80"
              onClick={resetFilters}
              title="Reset Filters"
            >
              <SlidersHorizontal className="h-4 w-4 text-slate-400" />
            </Button>
          </div>
        </div>
        
        {/* Category Pills */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-2 hide-scrollbar">
          {CATEGORIES.map((category, index) => {
            // Generate different colors for each category
            const colors = [
              'from-blue-600 to-blue-400',
              'from-purple-600 to-purple-400',
              'from-indigo-600 to-indigo-400',
              'from-cyan-600 to-cyan-400',
              'from-sky-600 to-sky-400',
              'from-violet-600 to-violet-400'
            ];
            const colorIndex = index % colors.length;
            
            return (
              <Badge 
                key={category}
                className={`
                  text-white border-none py-1 px-3 cursor-pointer transition-all
                  ${selectedCategory === category 
                    ? `bg-gradient-to-r ${colors[colorIndex]} shadow-md` 
                    : 'bg-slate-700/70 hover:bg-slate-600/70'
                  }
                `}
                onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Badge>
            );
          })}
        </div>
      </div>
      
      {/* Sort and View Controls */}
      <div className="flex items-center justify-between px-6 py-3 bg-slate-900/80 border-b border-slate-700/30">
        <div className="text-sm text-slate-400">
          <span className="font-medium text-white">{sortedChallenges.length}</span> challenges found
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center text-sm">
            <span className="text-slate-400 mr-2">Sort:</span>
            <select 
              className="bg-transparent text-slate-300 border-none focus:outline-none cursor-pointer"
              value={sortOption}
              onChange={handleSortChange}
            >
              <option value="popularity">Popularity</option>
              <option value="newest">Newest</option>
              <option value="most-participants">Most Participants</option>
            </select>
          </div>
          
          <div className="flex border border-slate-700/50 rounded-md overflow-hidden">
            <Button 
              variant="ghost" 
              size="sm" 
              className={`h-8 px-2 rounded-none ${viewMode === 'grid' ? 'bg-slate-800/80 text-white' : 'text-slate-400 hover:text-white'}`}
              onClick={() => setViewMode('grid')}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className={`h-8 px-2 rounded-none ${viewMode === 'list' ? 'bg-slate-800/80 text-white' : 'text-slate-400 hover:text-white'}`}
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Challenge List */}
      <div className="bg-slate-900/40 p-6">
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} />
        ) : shouldShowEmptyState ? (
          <EmptyState 
            filter={filter} 
            hasSearchTerm={!!searchTerm} 
            hasSelectedCategory={!!selectedCategory} 
          />
        ) : (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
            : "flex flex-col gap-4"
          }>
            {sortedChallenges.map((challenge, index) => (
              <ChallengeCard 
                key={challenge.id}
                challenge={challenge}
                index={index}
                viewMode={viewMode}
                onJoin={handleJoinChallenge}
                timeInfo={getTimeInfo(challenge)}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Pagination Controls - Only show if we have enough challenges */}
      {sortedChallenges.length > 10 && (
        <div className="flex items-center justify-center py-4 px-6 bg-slate-900/70 border-t border-slate-700/30">
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-slate-700">
              <ArrowRight className="h-4 w-4 rotate-180" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-slate-700 text-white border-slate-700">1</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-slate-700">2</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-slate-700">3</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-slate-700">...</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-slate-700">12</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-slate-700">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </motion.div>
  );
} 