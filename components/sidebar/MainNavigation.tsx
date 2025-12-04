import { motion } from "framer-motion";
import { NavLink } from "./NavLink";
import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { PlusCircle } from "lucide-react";

interface NavItem {
  href: string;
  icon: LucideIcon;
  label: string;
  id: string;
  shortcut?: string;
  badge?: {
    count: number;
    color: string;
  };
}

interface MainNavigationProps {
  items: NavItem[];
  activeSection: string;
}

export function MainNavigation({ items, activeSection }: Readonly<MainNavigationProps>) {
  return (
    <div className="space-y-6">
      <motion.nav 
        className="space-y-1.5"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
      >
        {items.map((item) => (
          <NavLink 
            key={item.id}
            href={item.href}
            icon={item.icon}
            label={item.label}
            isActive={activeSection === item.id}
            shortcut={item.shortcut}
            badge={item.badge}
          />
        ))}
      </motion.nav>
      
      {/* Create new habit button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        <Link
          href="/habits/new"
          className="flex w-full items-center rounded-xl px-3 py-3 font-medium transition-all duration-200 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
          <div className="absolute inset-y-0 left-0 w-1 bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-full"></div>
          <div className="relative z-10 flex items-center">
            <div className="rounded-full bg-indigo-500/20 p-1.5 mr-3">
              <PlusCircle className="h-4 w-4 text-indigo-400" />
            </div>
            <span className="bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
              New Habit
            </span>
          </div>
        </Link>
      </motion.div>
    </div>
  );
} 