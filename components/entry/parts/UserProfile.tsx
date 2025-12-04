import { formatDistance } from 'date-fns';
import { Flame } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import type { Entry } from '@/types/entry';
import { getInitials } from '@/utils/entryUtils';

interface UserProfileProps {
  user: Entry['user'];
  createdAt: string;
  userStreak: number;
}

export const UserProfile = ({ user, createdAt, userStreak }: UserProfileProps) => (
  <div className="flex items-center p-4">
    <Avatar className="h-10 w-10 mr-3">
      {user.profile_picture_url ? (
        <AvatarImage src={user.profile_picture_url} alt={user.display_name || user.username} />
      ) : (
        <AvatarFallback className="bg-primary/10 text-primary">
          {getInitials(user.display_name || user.username)}
        </AvatarFallback>
      )}
    </Avatar>
    <div className="flex-1">
      <div className="flex items-center">
        <span className="font-medium">{user.display_name || user.username}</span>
        {userStreak > 0 && (
          <div className="ml-2 flex items-center bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full text-xs">
            <Flame className="h-3 w-3 mr-1" />
            <span>{userStreak} day{userStreak !== 1 ? 's' : ''}</span>
          </div>
        )}
      </div>
      <div className="text-xs text-muted-foreground">
        @{user.username} • {formatDistance(new Date(createdAt), new Date(), { addSuffix: true })}
      </div>
    </div>
  </div>
); 