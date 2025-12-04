import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface SectionItem {
  id: string;
  label: string;
  href: string;
  icon?: React.ReactNode;
}

interface CollapsibleSectionProps {
  title: string;
  id: string;
  items: SectionItem[];
  isCollapsed: boolean;
  onToggle: (id: string) => void;
}

export function CollapsibleSection({
  title,
  id,
  items,
  isCollapsed,
  onToggle
}: CollapsibleSectionProps) {
  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-2">
        <button 
          className="flex items-center text-sm text-gray-200 px-2 py-1 font-medium group"
          onClick={() => onToggle(id)}
        >
          <ChevronDown 
            className={cn(
              "h-4 w-4 mr-1.5 text-indigo-400 transition-transform duration-200", 
              !isCollapsed && "rotate-180"
            )} 
          />
          <span className="group-hover:text-indigo-300 transition-colors duration-200">{title}</span>
        </button>
      </div>
      
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="space-y-1 py-1 pl-2">
              {items.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="flex items-center px-3 py-2.5 text-gray-300 hover:bg-[#1a1f30]/50 rounded-xl transition-all duration-200 hover:pl-4 group"
                >
                  {item.icon && (
                    <div className="mr-3 transition-transform group-hover:scale-110 duration-200">
                      {item.icon}
                    </div>
                  )}
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
} 