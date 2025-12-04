'use client';

import { FriendRequest } from '@/types/friend';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Check, Clock, X, UserPlus, UserX, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import { useChallenge } from '@/hooks/useChallenge';

// Define a minimal User type based on what we need
type User = {
  id: string;
  username: string;
  displayName?: string;
  profilePictureUrl?: string;
};

type FriendRequestsProps = {
  requests: FriendRequest[];
  type: 'received' | 'pending';
  isLoading: boolean;
  onRespondToRequest?: (userId: string, friendId: string, accept: boolean) => Promise<any>;
  onCancelRequest?: (friendId: string) => Promise<any>;
};

export function FriendRequests({ 
  requests, 
  type, 
  isLoading, 
  onRespondToRequest, 
  onCancelRequest 
}: FriendRequestsProps) {
  const [usersData, setUsersData] = useState<Record<string, User | null>>({});
  const [processingIds, setProcessingIds] = useState<string[]>([]);
  const { getUserById } = useChallenge();

  // Fetch user data for each request
  useEffect(() => {
    async function fetchUserData() {
      const userPromises = requests.map(async (request) => {
        const userId = type === 'received' ? request.userId : request.friendId;
        try {
          const userData = await getUserById(userId);
          return { id: userId, data: userData };
        } catch (error) {
          console.error(`Failed to fetch user ${userId}:`, error);
          return { id: userId, data: null };
        }
      });

      const results = await Promise.all(userPromises);
      const userMap = results.reduce<Record<string, User | null>>((acc, { id, data }) => {
        acc[id] = data;
        return acc;
      }, {});

      setUsersData(userMap);
    }

    if (requests.length > 0) {
      fetchUserData();
    }
  }, [requests, type, getUserById]);

  const handleResponse = async (userId: string, friendId: string, accept: boolean) => {
    if (!onRespondToRequest) return;
    
    const requestId = `${userId}-${friendId}`;
    setProcessingIds(prev => [...prev, requestId]);
    
    try {
      await onRespondToRequest(userId, friendId, accept);
    } finally {
      setProcessingIds(prev => prev.filter(id => id !== requestId));
    }
  };

  const handleCancelRequest = async (friendId: string) => {
    if (!onCancelRequest) return;
    
    setProcessingIds(prev => [...prev, friendId]);
    
    try {
      await onCancelRequest(friendId);
    } finally {
      setProcessingIds(prev => prev.filter(id => id !== friendId));
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        {Array(2).fill(0).map((_, index) => (
          <div key={index} className="flex items-center justify-between p-4 border border-white/5 rounded-lg backdrop-blur-sm">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
            <div className="flex space-x-2">
              <Skeleton className="h-8 w-20 rounded-md" />
              <Skeleton className="h-8 w-20 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (requests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-10 text-center">
        {type === 'received' ? (
          <>
            <UserPlus className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">No Friend Requests</h3>
            <p className="text-muted-foreground max-w-md">
              You don't have any pending friend requests to respond to at the moment.
            </p>
          </>
        ) : (
          <>
            <Clock className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">No Pending Requests</h3>
            <p className="text-muted-foreground max-w-md">
              You haven't sent any friend requests that are waiting for a response.
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="divide-y divide-white/5">
      {requests.map((request) => {
        const userId = type === 'received' ? request.userId : request.friendId;
        const userData = usersData[userId];
        const requestId = `${request.userId}-${request.friendId}`;
        const isProcessing = processingIds.includes(requestId) || processingIds.includes(request.friendId);
        
        return (
          <div 
            key={`${request.userId}-${request.friendId}`}
            className="flex items-center justify-between p-5 hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <Avatar className="h-12 w-12 border-2 border-background">
                <AvatarImage src={userData?.profilePictureUrl} alt={userData?.username || 'User'} />
                <AvatarFallback className="bg-primary/20 text-primary">
                  {userData?.displayName?.[0] || 
                  userData?.username?.[0]?.toUpperCase() || 
                  userId.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              
              <div>
                <h3 className="font-medium text-white">
                  {userData?.displayName || userData?.username || `User ${userId.substring(0, 8)}`}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {type === 'received' ? 'Sent you a request' : 'Request sent'} • {format(new Date(request.createdAt), 'MMM d, yyyy')}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {type === 'received' && onRespondToRequest && (
                <>
                  <Button 
                    onClick={() => handleResponse(request.userId, request.friendId, true)}
                    className="h-9 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/20"
                    size="sm"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                        <span>Processing</span>
                      </>
                    ) : (
                      <>
                        <Check className="h-4 w-4 mr-1" />
                        <span>Accept</span>
                      </>
                    )}
                  </Button>
                  
                  <Button 
                    onClick={() => handleResponse(request.userId, request.friendId, false)}
                    variant="outline"
                    size="sm"
                    className="h-9 bg-background-light/20 hover:bg-background-light/30 border-white/10 hover:border-white/20"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                        <span>Processing</span>
                      </>
                    ) : (
                      <>
                        <X className="h-4 w-4 mr-1" />
                        <span>Decline</span>
                      </>
                    )}
                  </Button>
                </>
              )}
              
              {type === 'pending' && onCancelRequest && (
                <Button 
                  onClick={() => handleCancelRequest(request.friendId)}
                  variant="outline"
                  size="sm"
                  className="h-9 bg-destructive/10 hover:bg-destructive/20 text-destructive border-destructive/20 hover:border-destructive/30"
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                      <span>Cancelling</span>
                    </>
                  ) : (
                    <>
                      <UserX className="h-4 w-4 mr-1" />
                      <span>Cancel</span>
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
} 