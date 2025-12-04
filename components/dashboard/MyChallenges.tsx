"use client";

import { 
  Plus, 
  Users,
  Trophy
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMyChallenges, Challenge } from "@/hooks/useMyChallenges";
import Link from "next/link";

interface MyChallengesProps {
  userId: string;
}

export function MyChallenges({ userId }: Readonly<MyChallengesProps>) {
  const { challenges, isLoading, error } = useMyChallenges(userId);
  
  // Only show the first 3 challenges
  const displayedChallenges = challenges.slice(0, 3);
  const hasMoreChallenges = challenges.length > 3;
  
  // Render appropriate content based on state
  const renderContent = () => {
    if (isLoading) return <LoadingState />;
    if (error) return <ErrorState error={error} />;
    if (challenges.length === 0) return <EmptyState />;
    
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-1">
          <Link 
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground px-3 py-1 rounded-md bg-background hover:bg-muted transition-colors"
          >
            Recents
          </Link>
        </div>
        
        {/* Create new challenge item */}
        <Link 
          href="/challenges/create"
          className="flex items-center gap-3 p-3 rounded-lg border border-dashed border-primary/30 hover:border-primary/50 bg-transparent hover:bg-primary/5 transition-colors"
        >
          <div className="w-8 h-8 rounded-md border border-dashed border-primary/50 flex items-center justify-center text-primary">
            <Plus className="h-4 w-4" />
          </div>
          <div className="font-medium">Create new challenge</div>
        </Link>
        
        {/* Challenge rows - limited to 3 */}
        {displayedChallenges.map(challenge => (
          <ChallengeRow key={challenge.id} challenge={challenge} />
        ))}
        
        {/* View All link */}
        {hasMoreChallenges && (
          <Link 
            href="/challenges"
            className="flex justify-center items-center p-2 text-primary hover:text-primary/80 text-sm font-medium"
          >
            View all challenges
          </Link>
        )}
      </div>
    );
  };
  
  return (
    <div className="rounded-lg overflow-hidden border border-border/40 bg-background shadow-sm">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">My Challenges</h2>
          </div>
          
        </div>
        
        {renderContent()}
      </div>
    </div>
  );
}

function ChallengeRow({ challenge }: Readonly<{ challenge: Challenge }>) {
  return (
    <Link 
      href={`/challenges/${challenge.id}`}
      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/40 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div 
          className="w-8 h-8 rounded-md flex items-center justify-center text-white"
          style={{ backgroundColor: challenge.color ?? '#B68CE1' }}
        >
          {challenge.title.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-medium">{challenge.title}</div>
          <div className="mt-1 flex flex-col space-y-1">
            <div className="h-1.5 w-full bg-muted overflow-hidden rounded-full">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500 ease-in-out" 
                style={{ width: `${challenge.progress_percentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="flex items-center">
          <Users className="h-3.5 w-3.5 mr-1" />
          {challenge.participants_count} participants
        </span>
      </div>
    </Link>
  );
}

function LoadingState() {
  return (
    <div className="py-10 text-center">
      <div className="animate-pulse h-4 w-32 bg-muted rounded mx-auto"></div>
      <div className="mt-4 animate-pulse h-4 w-40 bg-muted rounded mx-auto"></div>
    </div>
  );
}

function ErrorState({ error }: Readonly<{ error: string }>) {
  return (
    <div className="py-10 text-center">
      <p className="text-destructive">{error}</p>
      <Button 
        variant="outline" 
        size="sm"
        className="mt-2"
        onClick={() => window.location.reload()}
      >
        Retry
      </Button>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="py-10 text-center">
      <p className="text-muted-foreground mb-2">You haven't joined any challenges yet</p>
      <Link href="/challenges">
        <Button size="sm">
          Browse Challenges
        </Button>
      </Link>
    </div>
  );
} 