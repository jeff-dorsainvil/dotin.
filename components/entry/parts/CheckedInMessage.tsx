interface CheckedInMessageProps {
  username: string;
  userStreak: number;
}

export const CheckedInMessage = ({ username, userStreak }: CheckedInMessageProps) => (
  <div className="px-4 pb-3 flex items-center">
    <div className="flex-1">
      <div className="bg-primary/5 text-primary/80 py-2 px-3 rounded-lg text-sm">
        {userStreak > 1 ? (
          <p>
            <span className="font-medium">@{username}</span> checked in 
            <span className="ml-1 font-semibold">{userStreak} days in a row! 🔥</span>
          </p>
        ) : (
          <p><span className="font-medium">@{username}</span> checked in</p>
        )}
      </div>
    </div>
  </div>
); 