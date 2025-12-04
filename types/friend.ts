export type FriendStatus = 'pending' | 'accepted' | 'rejected' | 'blocked' | 'muted';
export type VisibilityLevel = 'all' | 'some' | 'none';

export interface Friend {
  userId: string;
  friendId: string;
  username: string;
  displayName?: string;
  profilePictureUrl?: string;
  status: FriendStatus;
  createdAt: string;
  updatedAt?: string;
  initiatedBy?: string;
  friendshipLevel?: number;
  friendshipScore?: number;
  visibilityLevel?: VisibilityLevel;
  visibilitySettings?: {
    challenges: boolean;
    habits: boolean;
    entries: boolean;
  };
  friendGroups?: string[];
  friendTags?: string[];
  lastInteractionAt?: string;
  lastInteractionType?: string;
  totalInteractions?: number;
  notes?: string;
}

export interface FriendRequest {
  userId: string;
  friendId: string;
  status: FriendStatus;
  createdAt: string;
  updatedAt?: string;
  initiatedBy?: string;
}

export interface FriendshipStats {
  totalFriends: number;
  pendingRequests: number;
  receivedRequests: number;
} 