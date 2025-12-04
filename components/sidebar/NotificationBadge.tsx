import { Bell } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

interface NotificationBadgeProps {
  count: number;
}

export function NotificationBadge({ count }: NotificationBadgeProps) {
  return (
    <Link 
      href="/notifications" 
      className="relative p-1.5 rounded-lg hover:bg-[#1a1f30] text-gray-400 mr-2.5 transition-all duration-200 group"
    >
      <Bell className="h-5 w-5 transition-transform group-hover:scale-110 duration-200" />
      {count > 0 && (
        <motion.span 
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-medium text-white shadow-lg shadow-indigo-500/30"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ 
            type: "spring",
            stiffness: 300,
            damping: 15,
            delay: 0.6 
          }}
        >
          {count}
        </motion.span>
      )}
    </Link>
  );
} 