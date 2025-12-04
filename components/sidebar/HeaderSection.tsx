import { X } from "lucide-react";
import { Logo } from "./Logo";
import { NotificationBadge } from "./NotificationBadge";
import { Avatar } from "@/components/ui/avatar";
import { motion } from "framer-motion";

interface HeaderSectionProps {
  userEmail: string;
  userTier: "free" | "standard" | "premium";
  onClose: () => void;
  notificationCount: number;
}

export function HeaderSection({ 
  userEmail, 
  userTier, 
  onClose,
  notificationCount
}: HeaderSectionProps) {
  return (
    <div className="flex items-center justify-between p-4 mb-2">
      <Logo userTier={userTier} />
      
      <motion.div 
        className="flex items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <NotificationBadge count={notificationCount} />
        <Avatar className="h-9 w-9 border border-[#1a1f30] shadow-md overflow-hidden">
          <div className="rounded-full bg-gradient-to-br from-indigo-900/60 to-indigo-800/80 flex items-center justify-center w-full h-full text-sm font-medium text-gray-200">
            {userEmail.substring(0, 2).toUpperCase()}
          </div>
        </Avatar>
      </motion.div>
      
      {/* Close button for mobile */}
      <button
        className="absolute right-4 top-4 p-2 rounded-full hover:bg-[#1a1f30] text-gray-400 transition-colors lg:hidden z-10"
        onClick={onClose}
      >
        <X className="h-5 w-5" />
      </button>
    </div>
  );
} 