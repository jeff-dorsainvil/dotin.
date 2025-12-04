'use client';

import { useFriends } from '@/hooks/useFriends';
import { useState } from 'react';
import { FriendsList } from './FriendsList';
import { FriendRequests } from './FriendRequests';
import { AddFriend } from './AddFriend';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { UserPlus, Users, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

export function FriendsManager() {
  const { 
    friends, 
    pendingRequests, 
    receivedRequests, 
    stats, 
    isLoading, 
    error,
    sendFriendRequest,
    respondToFriendRequest,
    removeFriend,
    blockUser,
    refreshFriends,
  } = useFriends();

  const [activeTab, setActiveTab] = useState('friends');
  const [actionInProgress, setActionInProgress] = useState(false);

  const handleRespondToRequest = async (userId: string, friendId: string, accept: boolean) => {
    setActionInProgress(true);
    try {
      const response = await respondToFriendRequest(userId, friendId, accept);
      
      if (response.success) {
        await refreshFriends();
        
        if (accept) {
          toast({
            title: "Friend request accepted",
            description: "You are now friends with this user",
            variant: "default",
            duration: 3000,
          });
          
          // Switch to friends tab
          setActiveTab('friends');
        } else {
          toast({
            title: "Friend request declined",
            variant: "destructive",
            duration: 3000,
          });
        }
      } else {
        toast({
          title: "Error",
          description: response.error || "Failed to respond to friend request",
          variant: "destructive",
          duration: 3000,
        });
      }
    } catch (error) {
      console.error("Error handling friend request:", error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
        duration: 3000,
      });
    } finally {
      setActionInProgress(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card className="backdrop-blur-sm bg-background-light/5 border border-white/10 shadow-lg rounded-xl overflow-hidden transition-all duration-300 hover:border-white/15 hover:bg-background-light/10">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-primary/10 p-2 rounded-full">
              <UserPlus className="h-4 w-4 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-white">Add New Friend</h2>
          </div>
          <AddFriend onAddFriend={sendFriendRequest} />
        </div>
      </Card>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 p-1 bg-background-light/5 backdrop-blur-sm border border-white/10 rounded-lg">
          <TabsTrigger 
            value="friends" 
            className="flex items-center justify-center space-x-2 data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
          >
            <Users className="h-4 w-4 mr-2" />
            <span>Friends ({stats.totalFriends})</span>
          </TabsTrigger>
          <TabsTrigger 
            value="requests"
            className="flex items-center justify-center space-x-2 data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
          >
            <Clock className="h-4 w-4 mr-2" />
            <span>Requests ({stats.receivedRequests})</span>
          </TabsTrigger>
          <TabsTrigger 
            value="pending"
            className="flex items-center justify-center space-x-2 data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
          >
            <Clock className="h-4 w-4 mr-2" />
            <span>Pending ({stats.pendingRequests})</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="friends" className="mt-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="backdrop-blur-sm bg-background-light/5 border border-white/10 shadow-lg rounded-xl overflow-hidden">
            <FriendsList 
              friends={friends} 
              isLoading={isLoading || actionInProgress} 
              onRemoveFriend={removeFriend}
              onBlockUser={blockUser}
            />
          </div>
        </TabsContent>
        
        <TabsContent value="requests" className="mt-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="backdrop-blur-sm bg-background-light/5 border border-white/10 shadow-lg rounded-xl overflow-hidden">
            <FriendRequests 
              requests={receivedRequests} 
              type="received"
              isLoading={isLoading || actionInProgress} 
              onRespondToRequest={handleRespondToRequest}
            />
          </div>
        </TabsContent>
        
        <TabsContent value="pending" className="mt-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="backdrop-blur-sm bg-background-light/5 border border-white/10 shadow-lg rounded-xl overflow-hidden">
            <FriendRequests 
              requests={pendingRequests} 
              type="pending"
              isLoading={isLoading || actionInProgress} 
              onCancelRequest={removeFriend}
            />
          </div>
        </TabsContent>
      </Tabs>
      
      {error && (
        <div className="backdrop-blur-sm bg-red-500/10 border border-red-500/30 text-red-400 px-6 py-4 rounded-xl flex items-center space-x-3 animate-fade-in">
          <AlertTriangle className="h-5 w-5 text-red-400" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
} 