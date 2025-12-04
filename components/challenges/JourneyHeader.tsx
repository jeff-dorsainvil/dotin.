import React from 'react';
import { UserCircle } from "lucide-react";
import { FilterType } from '@/hooks/useChallenges';
import { FilterButton } from '@/components/challenges/FilterButton';

interface JourneyHeaderProps {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
}

export const JourneyHeader: React.FC<JourneyHeaderProps> = ({ filter, setFilter }) => (
  <div className="relative overflow-hidden p-6">
    <div className="flex items-center justify-between relative z-10">
      <div className="flex items-center space-x-3">
        <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-2 rounded-full shadow-md ring-1 ring-blue-500/20">
          <UserCircle className="h-5 w-5 text-blue-300" />
        </div>
        <h3 className="text-lg font-semibold text-white">Your Journey</h3>
      </div>
      
      <div className="flex space-x-2">
        <FilterButton 
          active={filter === 'active'} 
          onClick={() => setFilter('active')}
          activeColor="border-blue-400/30"
        >
          Ongoing
        </FilterButton>
        <FilterButton 
          active={filter === 'completed'} 
          onClick={() => setFilter('completed')}
          activeColor="border-green-400/30"
        >
          Achieved
        </FilterButton>
        <FilterButton 
          active={filter === 'created'} 
          onClick={() => setFilter('created')}
          activeColor="border-purple-400/30"
        >
          Created
        </FilterButton>
      </div>
    </div>
    <p className="text-slate-400 text-sm mt-2 ml-10">
      {filter === 'active' 
        ? "Challenges you're currently conquering" 
        : filter === 'completed' 
          ? "Challenges you've successfully completed" 
          : "Challenges you've created for yourself and others"}
    </p>
  </div>
); 