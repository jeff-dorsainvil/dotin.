import Link from "next/link";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
  isActive: boolean;
  shortcut?: string;
  badge?: {
    count: number;
    color: string;
  };
  isPremium?: boolean;
}

export function NavLink({
  href,
  icon: Icon,
  label,
  isActive,
  shortcut,
  badge,
  isPremium
}: Readonly<NavLinkProps>) {
  return (
    <Link
      href={href}
      className={cn(
        "flex w-full items-center rounded-xl px-3 py-2.5 text-gray-300 transition-all duration-200 relative overflow-hidden group",
        isActive 
          ? "bg-[#1a1f30] text-white font-medium shadow-sm shadow-[#1a1f30]/50" 
          : "hover:bg-[#1a1f30]/50 hover:pl-4",
        isPremium && "bg-gradient-to-r from-amber-900/10 to-amber-800/5 hover:from-amber-900/20 hover:to-amber-800/10 border border-amber-800/20 hover:shadow-sm"
      )}
    >
      {isActive && !isPremium && (
        <motion.div
          layoutId="active-nav-item"
          className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 rounded-full"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      <Icon className={cn(
        "h-5 w-5 mr-3 transition-all duration-200",
        isActive 
          ? "text-indigo-400" 
          : "text-indigo-400/60 group-hover:text-indigo-400",
        isPremium && "text-amber-400/80 group-hover:text-amber-400"
      )} />
      <span className="flex-1">{label}</span>
      
      {shortcut && (
        <kbd className="inline-flex items-center px-1.5 py-0.5 text-xs font-medium text-gray-400 bg-[#0d111d] border border-[#1a1f30] rounded">
          {shortcut}
        </kbd>
      )}
      
      {badge && (
        <span className={`${badge.color} text-xs px-1.5 py-0.5 rounded-full font-medium text-white ml-2`}>
          {badge.count}
        </span>
      )}
      
      {isPremium && (
        <span className="flex items-center px-1.5 py-0.5 rounded-md bg-gradient-to-r from-amber-800/40 to-amber-700/30 border border-amber-700/30 shadow-sm">
          <svg className="h-3.5 w-3.5 mr-1 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <span className="text-xs font-medium text-amber-300">Premium</span>
        </span>
      )}
    </Link>
  );
} 