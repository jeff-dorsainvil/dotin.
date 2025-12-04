import { Zap } from "lucide-react";
import { motion } from "framer-motion";
import { NavLink } from "./NavLink";
import { LucideIcon } from "lucide-react";

interface FeatureItem {
  href: string;
  icon: LucideIcon;
  label: string;
  id: string;
  isPremium?: boolean;
  badge?: {
    count: number;
    color: string;
  };
}

interface FeaturesSectionProps {
  features: FeatureItem[];
  activeSection: string;
}

export function FeaturesSection({ features, activeSection }: FeaturesSectionProps) {
  return (
    <motion.div 
      className="mt-8"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.7 }}
    >
      <div className="mb-3 flex items-center">
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-xs text-white mr-2 shadow-md shadow-indigo-600/20">
          <Zap className="h-3.5 w-3.5" />
        </div>
        <p className="text-sm font-medium text-gray-200">
          Premium Features
        </p>
      </div>
      
      <div className="space-y-2 pl-1">
        {features.map((item) => (
          <NavLink
            key={item.id}
            href={item.href}
            icon={item.icon}
            label={item.label}
            isActive={activeSection === item.id}
            isPremium={item.isPremium}
            badge={item.badge}
          />
        ))}
      </div>
    </motion.div>
  );
} 