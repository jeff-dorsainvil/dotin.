"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { createClient } from '@/lib/supabase';
import { User, Award } from 'lucide-react';

type ParticipantsListProps = {
  challengeId: string;
};

type Participant = {
  id: string;
  username: string;
  display_name: string | null;
  profile_picture_url: string | null;
  joined_at: string;
  current_streak: number;
  total_check_ins: number;
  is_creator: boolean;
};

export default function ParticipantsList({ challengeId }: ParticipantsListProps) {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    async function fetchParticipants() {
      try {
        setLoading(true);
        setError(null);
        
        const supabase = createClient();
        
        // First get the challenge to identify the creator
        const { data: challengeData, error: challengeError } = await supabase
          .from('challenges')
          .select('creator_id')
          .eq('id', challengeId)
          .single();
        
        if (challengeError) throw challengeError;
        
        const creatorId = challengeData?.creator_id;
        
        // Fetch participants with their stats
        const { data, error } = await supabase
          .from('user_challenges')
          .select(`
            user_id,
            joined_at,
            current_streak,
            total_check_ins,
            users:user_id (
              id,
              username,
              display_name,
              profile_picture_url
            )
          `)
          .eq('challenge_id', challengeId)
          .eq('status', 'active');
        
        if (error) throw error;
        
        // Transform the data and add is_creator flag
        const formattedParticipants: Participant[] = data?.map(item => ({
          id: item.users.id,
          username: item.users.username,
          display_name: item.users.display_name,
          profile_picture_url: item.users.profile_picture_url,
          joined_at: item.joined_at || new Date().toISOString(),
          current_streak: item.current_streak || 0,
          total_check_ins: item.total_check_ins || 0,
          is_creator: item.users.id === creatorId
        })) || [];
        
        // Sort by streak (descending)
        const sortedParticipants = formattedParticipants.sort((a, b) => 
          (b.current_streak || 0) - (a.current_streak || 0)
        );
        
        setParticipants(sortedParticipants);
        
      } catch (err: any) {
        console.error('Error fetching participants:', err);
        setError(err.message || 'Failed to load participants');
      } finally {
        setLoading(false);
      }
    }
    
    fetchParticipants();
  }, [challengeId]);
  
  const getInitials = (name: string) => {
    return name.substring(0, 2).toUpperCase();
  };
  
  if (loading) {
    return (
      <div>
        <h3 className="text-lg font-semibold mb-2">Participants</h3>
        <p className="text-sm text-muted-foreground">Loading participants...</p>
      </div>
    );
  }
  
  if (error) {
    return (
      <div>
        <h3 className="text-lg font-semibold mb-2">Participants</h3>
        <p className="text-sm text-red-500">{error}</p>
      </div>
    );
  }
  
  return (
    <div>
      <h3 className="text-base font-medium text-foreground/90 mb-3">Participants</h3>
      <p className="text-sm text-muted-foreground mb-4">
        {participants.length} {participants.length === 1 ? 'person' : 'people'} in this challenge
      </p>
      
      <div className="space-y-1.5">
        {participants.map((participant, index) => (
          <div 
            key={participant.id} 
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-muted/10 transition-colors duration-200"
          >
            <div className="relative">
              {index < 3 && (
                <div className={`absolute -top-1 -left-1 w-5 h-5 rounded-full border-2 border-card flex items-center justify-center z-10 ${
                  index === 0 ? 'bg-yellow-500/90' : 
                  index === 1 ? 'bg-gray-400/90' : 
                  'bg-amber-700/90'
                }`}>
                  <span className="text-white text-xs font-medium">{index + 1}</span>
                </div>
              )}
              <Avatar className="h-10 w-10 ring-2 ring-card">
                {participant.profile_picture_url ? (
                  <AvatarImage src={participant.profile_picture_url} alt={participant.display_name || participant.username} />
                ) : (
                  <AvatarFallback className="bg-gradient-to-br from-primary/20 to-primary/10 text-primary">
                    {getInitials(participant.display_name || participant.username)}
                  </AvatarFallback>
                )}
              </Avatar>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center">
                <span className="font-medium text-foreground truncate">
                  {participant.display_name || participant.username}
                </span>
                {participant.is_creator && (
                  <Badge variant="outline" className="ml-2 text-[10px] py-0 h-4 border-primary/20 text-primary bg-primary/5">Creator</Badge>
                )}
                <div className="ml-2 px-1.5 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 flex items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></div>
                  <span className="text-xs text-green-500 font-medium">{participant.current_streak}</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-0.5">
                <span className="text-xs text-muted-foreground">{participant.total_check_ins || 0} check-ins</span>
              </div>
            </div>
          </div>
        ))}
        
        {participants.length === 0 && (
          <div className="flex flex-col items-center justify-center py-10 text-muted-foreground bg-muted/5 rounded-xl border border-dashed border-border/30">
            <User className="h-8 w-8 mb-2 opacity-40" />
            <p className="text-sm">No participants yet</p>
          </div>
        )}
      </div>
    </div>
  );
} 