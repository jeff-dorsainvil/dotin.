import Link from "next/link";
import { LogOut, User, Settings } from "lucide-react";
import { useAuth } from "@/lib/contexts/AuthContext";

interface UserSectionProps {
  onLogout: () => void;
}

export function UserSection({ onLogout }: Readonly<UserSectionProps>) {
  // Get the user data from auth context
  const { user } = useAuth();
  
  const email = user?.email ?? "";
  const displayName = user?.username
    
  return (
    <div className="p-3 mt-auto">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#1a1f30]/60 to-transparent mb-3"></div>
      <div className="flex items-center justify-between p-2 group relative rounded-xl hover:bg-[#1a1f30]/40 transition-all duration-200">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-200">
            @{displayName}
          </span>
          <span className="text-xs text-gray-400 truncate max-w-[170px]">
            {email}
          </span>
        </div>
        <div className="flex">
          {/* <Link href="/profile" className="p-1.5 rounded-md hover:bg-[#1a1f30] text-gray-400 mr-1 transition-colors duration-200 hover:text-gray-300">
            <User className="h-4 w-4" />
          </Link>
          <Link href="/settings" className="p-1.5 rounded-md hover:bg-[#1a1f30] text-gray-400 mr-1 transition-colors duration-200 hover:text-gray-300">
            <Settings className="h-4 w-4" />
          </Link> */}
          <button 
            className="p-1.5 rounded-md hover:bg-[#1a1f30] text-gray-400 transition-colors duration-200 hover:text-gray-300" 
            onClick={onLogout}
            title="Log out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
} 