'use client';

import { Friend } from '@/types/friend';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Skeleton } from '@/components/ui/skeleton';
import { UserX, MoreVertical, ShieldAlert } from 'lucide-react';

type FriendsListProps = {
  friends: Friend[];
  isLoading: boolean;
  onRemoveFriend: (friendId: string) => Promise<any>;
  onBlockUser: (userId: string) => Promise<any>;
};

export function FriendsList({ friends, isLoading, onRemoveFriend, onBlockUser }: Readonly<FriendsListProps>) {
  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        {Array(3).fill(0).map((_, index) => (
          <div key={index} className="flex items-center justify-between p-4 border border-white/5 rounded-lg backdrop-blur-sm">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (friends.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-10 text-center">
        <UserX className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold text-white mb-2">No Friends Yet</h3>
        <p className="text-muted-foreground max-w-md">
          Add your first friend using the form above to connect and share experiences.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-white/5">
      {friends.map((friend) => (
        <div 
          key={friend.friendId}
          className="flex items-center justify-between p-5 hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Avatar className="h-12 w-12 border-2 border-background">
                <AvatarImage src={friend.profilePictureUrl} alt={friend.username} />
                <AvatarFallback className="bg-primary/20 text-primary">
                  {(friend.displayName ?? friend.username)?.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {/* Online status indicator would go here */}
            </div>
            
            <div>
              <h3 className="font-medium text-white">{friend.displayName ?? friend.username}</h3>
              <p className="text-xs text-muted-foreground">
                Last interaction: {friend.lastInteractionAt ? new Date(friend.lastInteractionAt).toLocaleDateString() : 'Never'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {/* <Button 
              variant="ghost" 
              size="icon"
              className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary"
              asChild
            >
              <Link href={`/messages/${friend.friendId}`}>
                <MessageSquare className="h-4 w-4" />
                <span className="sr-only">Message</span>
              </Link>
            </Button> */}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="h-8 w-8 rounded-full hover:bg-white/10"
                >
                  <MoreVertical className="h-4 w-4" />
                  <span className="sr-only">More options</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-background-light/90 backdrop-blur-md border-white/10">
                <DropdownMenuItem 
                  className="text-destructive focus:text-destructive"
                  onClick={() => onRemoveFriend(friend.friendId)}
                >
                  <UserX className="h-4 w-4 mr-2" />
                  <span>Remove Friend</span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="text-destructive focus:text-destructive" 
                  onClick={() => onBlockUser(friend.friendId)}
                >
                  <ShieldAlert className="h-4 w-4 mr-2" />
                  <span>Block User</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      ))}
    </div>
  );
} 