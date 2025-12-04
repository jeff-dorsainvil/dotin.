import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Globe, 
  Lock, 
  Info, 
  Users, 
  Trophy, 
  Calendar,
  Clock,
  Target,
  Tag,
  ChevronRight,
  Flame,
  Sparkles,
  CheckCircle,
  UserCircle2,
  Star
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type AboutTabProps = {
  challenge: any;
  isParticipant: boolean;
  joining: boolean;
  handleJoinChallenge: () => void;
};

export function AboutTab({
  challenge,
  isParticipant,
  joining,
  handleJoinChallenge
}: AboutTabProps) {
  // Format dates
  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid date';
    }
  };

  // Calculate duration if both start and end dates are available
  const getDuration = () => {
    if (!challenge?.start_date || !challenge?.end_date) return null;
    
    try {
      const start = new Date(challenge.start_date);
      const end = new Date(challenge.end_date);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) return '1 day';
      if (diffDays < 7) return `${diffDays} days`;
      if (diffDays === 7) return '1 week';
      if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks`;
      if (diffDays < 60) return '1 month';
      return `${Math.floor(diffDays / 30)} months`;
    } catch (error) {
      return null;
    }
  };

  const duration = getDuration();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="space-y-6"
    >
      {/* Join Challenge CTA (only for non-participants) */}
      {!isParticipant && (
        <Card className="border-border/40 bg-background shadow-sm overflow-hidden">
          <div className="h-1 bg-primary"></div>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
              <div className="space-y-3">
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                  <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                  Join Challenge
                </Badge>
                
                <h3 className="text-xl font-semibold text-text-primary">Ready to take on this challenge?</h3>
                <p className="text-muted-foreground text-sm max-w-xl">
                  Join {challenge?.participant_count || '0'} others who are already tracking their progress and building their streaks.
                </p>
              </div>
              
              <Button
                onClick={handleJoinChallenge}
                disabled={joining}
                className="text-sm"
              >
                <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                {joining ? 'Joining...' : 'Join Challenge'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Main About Content */}
      <div className="space-y-6">
        {/* Description Section */}
        <Card className="border-border/40 bg-background shadow-sm overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-md bg-primary/10 text-primary">
                <Info className="h-4 w-4" />
              </div>
              <h2 className="text-lg font-semibold text-text-primary">About This Challenge</h2>
            </div>
            
            <div className="prose max-w-none text-muted-foreground">
              {challenge?.description ? (
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {challenge.description}
                </p>
              ) : (
                <p className="text-muted-foreground italic">No description provided for this challenge.</p>
              )}
            </div>
          </CardContent>
        </Card>
        
        {/* Stats Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard 
            icon={<Users className="h-4 w-4 text-primary" />}
            label="Participants"
            value={challenge?.participant_count || '0'}
          />
          
          <StatCard 
            icon={<Calendar className="h-4 w-4 text-primary" />}
            label="Duration"
            value={duration || 'Ongoing'}
          />
          
          <StatCard 
            icon={<Star className="h-4 w-4 text-secondary" />}
            label="Frequency"
            value={challenge?.frequency || 'Daily'}
          />
          
          <StatCard 
            icon={challenge?.is_public ? 
              <Globe className="h-4 w-4 text-green-500" /> : 
              <Lock className="h-4 w-4 text-orange-500" />
            }
            label="Visibility"
            value={challenge?.is_public ? 'Public' : 'Private'}
            highlight={!challenge?.is_public}
          />
        </div>
        
        {/* Challenge Details & Community */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column: Challenge Details */}
          <Card className="border-border/40 bg-background shadow-sm overflow-hidden">
            <CardContent className="p-0">
              <div className="px-6 py-4 border-b border-border/40">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <h2 className="text-base font-medium text-text-primary">Challenge Details</h2>
                </div>
              </div>
              
              <div className="divide-y divide-border/40">
                <DetailRow 
                  icon={<Tag className="h-4 w-4 text-muted-foreground" />}
                  label="Category"
                  value={
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      {challenge?.category || 'General'}
                    </Badge>
                  }
                />
                
                <DetailRow 
                  icon={<Calendar className="h-4 w-4 text-muted-foreground" />}
                  label="Start Date"
                  value={challenge?.start_date ? formatDate(challenge.start_date) : 'Not specified'}
                />
                
                {challenge?.end_date && (
                  <DetailRow 
                    icon={<Clock className="h-4 w-4 text-muted-foreground" />}
                    label="End Date"
                    value={formatDate(challenge.end_date)}
                  />
                )}
                
                <DetailRow 
                  icon={<Target className="h-4 w-4 text-muted-foreground" />}
                  label="Goal"
                  value={challenge?.goal || 'Daily completion'}
                />
              </div>
            </CardContent>
          </Card>
          
          {/* Right Column: Community Info */}
          <Card className="border-border/40 bg-background shadow-sm overflow-hidden">
            <CardContent className="p-0">
              <div className="px-6 py-4 border-b border-border/40">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <Users className="h-4 w-4" />
                  </div>
                  <h2 className="text-base font-medium text-text-primary">Community</h2>
                </div>
              </div>
              
              <div className="divide-y divide-border/40">
                {challenge?.created_at && (
                  <DetailRow 
                    icon={<Calendar className="h-4 w-4 text-muted-foreground" />}
                    label="Created On"
                    value={formatDate(challenge.created_at)}
                  />
                )}
                
                {challenge?.creator && (
                  <DetailRow 
                    icon={<UserCircle2 className="h-4 w-4 text-muted-foreground" />}
                    label="Creator"
                    value={
                      <div className="flex items-center space-x-2">
                        <Avatar className="w-6 h-6">
                          {challenge.creator.avatar_url ? (
                            <AvatarImage src={challenge.creator.avatar_url} alt={challenge.creator.display_name || 'Creator'} />
                          ) : null}
                          <AvatarFallback className="bg-background-light text-xs text-text-primary">
                            {(challenge.creator.display_name || 'U').charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-text-primary text-sm font-medium">
                          {challenge.creator.display_name || challenge.creator.username || 'Anonymous'}
                        </span>
                      </div>
                    }
                  />
                )}
                
                {challenge?.reward && (
                  <DetailRow 
                    icon={<Trophy className="h-4 w-4 text-secondary" />}
                    label="Reward"
                    value={
                      <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/20">
                        <Trophy className="h-3.5 w-3.5 mr-1.5" />
                        {challenge.reward}
                      </Badge>
                    }
                  />
                )}
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Rules & Guidelines Section */}
        {challenge?.rules && (
          <Card className="border-border/40 bg-background shadow-sm overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-md bg-primary/10 text-primary">
                  <CheckCircle className="h-4 w-4" />
                </div>
                <h2 className="text-lg font-semibold text-text-primary">Rules & Guidelines</h2>
              </div>
              
              <div className="prose max-w-none text-muted-foreground">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {challenge.rules}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </motion.div>
  );
}

// Helper component for stat cards
function StatCard({ 
  icon, 
  label, 
  value, 
  highlight = false 
}: { 
  icon: React.ReactNode; 
  label: string; 
  value: string | number; 
  highlight?: boolean;
}) {
  return (
    <Card className={`border-border/40 shadow-sm ${highlight ? 'bg-orange-500/5' : 'bg-background'} hover:bg-muted/20 transition-colors`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="text-lg font-semibold mt-1">{value}</p>
          </div>
          <div className={`p-2 rounded-md ${highlight ? 'bg-orange-500/10 text-orange-500' : 'bg-primary/10'}`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Helper component for detail rows
function DetailRow({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="px-6 py-3 flex justify-between items-center">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-muted-foreground text-sm">{label}</span>
      </div>
      <div className="text-text-primary text-sm font-medium">
        {value}
      </div>
    </div>
  );
} 