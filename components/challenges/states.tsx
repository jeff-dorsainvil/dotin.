import React from 'react';
import Link from 'next/link';
import { AlertCircle, Search, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Loading state component
export function LoadingState() {
  return (
    <div className="flex justify-center py-10">
      <div className="space-y-3">
        <div className="w-10 h-10 border-4 border-t-indigo-600 border-b-indigo-200/20 border-l-indigo-200/20 border-r-indigo-200/20 rounded-full animate-spin mx-auto"></div>
        <p className="text-slate-400 text-center">Loading challenges...</p>
      </div>
    </div>
  );
}

// Error state component
interface ErrorStateProps {
  message: string;
}

export function ErrorState({ message }: ErrorStateProps) {
  return (
    <div className="bg-rose-900/20 border border-rose-800 rounded-xl p-6 flex items-center justify-center text-rose-300">
      <AlertCircle className="mr-3 h-5 w-5" />
      <span>{message}</span>
    </div>
  );
}

// Empty state component
interface EmptyStateProps {
  filter: 'all' | 'active' | 'completed' | 'joined';
  hasSearchTerm: boolean;
  hasSelectedCategory: boolean;
}

export function EmptyState({ filter, hasSearchTerm, hasSelectedCategory }: EmptyStateProps) {
  const userId = true; // This would normally come from auth context or similar

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-950 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg border border-slate-800/80 p-8 text-center">
      <div className="inline-flex items-center justify-center p-4 bg-slate-800/50 border border-slate-700/50 rounded-full mb-4">
        <Search className="h-6 w-6 text-slate-400" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">No challenges found</h3>
      <p className="text-slate-400 max-w-md mx-auto mb-6">
        {hasSearchTerm || hasSelectedCategory 
          ? "Try changing your search criteria or removing filters"
          : filter === 'joined'
          ? userId 
            ? "You haven't joined any challenges yet. Browse active challenges and join one!"
            : "You need to sign in to see your joined challenges."
          : `There are no ${filter} challenges available at the moment.`}
      </p>
      {filter === 'joined' && userId ? (
        <Link href="/challenges?filter=active">
          <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium px-5 py-2 rounded-lg transition-all shadow-lg">
            <Search className="h-4 w-4 mr-2" />
            Find Challenges to Join
          </Button>
        </Link>
      ) : (
        <Link href="/challenges/create">
          <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium px-5 py-2 rounded-lg transition-all shadow-lg">
            <Plus className="h-4 w-4 mr-2" />
            Create Your First Challenge
          </Button>
        </Link>
      )}
    </div>
  );
} 