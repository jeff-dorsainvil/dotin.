import React from 'react';
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FilterType } from '@/hooks/useChallenges';

// Loading State Component
export const LoadingState: React.FC = () => (
  <div className="flex items-center justify-center py-20">
    <div className="flex flex-col items-center space-y-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
      <p className="text-slate-400">Loading your challenges...</p>
    </div>
  </div>
);

// Error State Component
interface ErrorStateProps {
  error: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ error }) => (
  <div className="flex flex-col items-center justify-center py-20">
    <p className="text-rose-400 mb-2">{error}</p>
    <Button 
      variant="outline" 
      size="sm"
      className="border-rose-500/30 text-rose-400 hover:bg-rose-500/10"
      onClick={() => window.location.reload()}
    >
      Try Again
    </Button>
  </div>
);

// Empty State Component
interface EmptyStateProps {
  searchQuery: string;
  filter: FilterType;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ searchQuery, filter }) => (
  <div className="flex flex-col items-center justify-center py-20">
    <p className="text-slate-400 mb-4">
      {searchQuery.length > 0 
        ? "No challenges match your search" 
        : filter === 'created' 
          ? "You haven't created any challenges yet" 
          : `You don't have any ${filter} challenges`}
    </p>
    <Link href={filter === 'created' ? "/challenges/create" : "/challenges"}>
      <Button className="bg-gradient-to-r from-blue-600/80 to-purple-600/80 hover:from-blue-500/80 hover:to-purple-500/80 text-white px-6 py-2 h-auto rounded-full shadow-md transition-all hover:scale-[1.02]">
        {filter === 'created' ? (
          <>
            <Plus className="h-4 w-4 mr-2" /> Create Your Challenge
          </>
        ) : (
          <>Find New Challenges</>
        )}
      </Button>
    </Link>
  </div>
);

// Create Button Component
export const CreateButton: React.FC = () => (
  <div className="flex justify-center mt-8">
    <Link href="/challenges/create">
      <Button className="bg-gradient-to-r from-blue-600/80 to-purple-600/80 hover:from-blue-500/80 hover:to-purple-500/80 text-white px-6 py-2 h-auto rounded-full shadow-md transition-all hover:scale-[1.02]">
        <Plus className="h-4 w-4 mr-2" /> Create Another Challenge
      </Button>
    </Link>
  </div>
); 