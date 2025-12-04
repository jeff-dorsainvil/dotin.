import Link from "next/link";
import { Shield } from "lucide-react";
import { motion } from "framer-motion";

interface PremiumBannerProps {
  userTier: "free" | "standard" | "premium";
}

export function PremiumBanner({ userTier }: PremiumBannerProps) {
  if (userTier === "premium") return null;
  
  return (
    <motion.div 
      className="mt-10 px-4 py-4 rounded-xl relative overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.9 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900/30 to-amber-800/10 border border-amber-700/30 rounded-xl"></div>
      <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-br from-amber-500/20 to-orange-500/10 rounded-full blur-2xl transform translate-x-8 -translate-y-8"></div>
      <div className="absolute left-0 bottom-0 w-20 h-20 bg-gradient-to-br from-amber-500/10 to-red-500/5 rounded-full blur-xl transform -translate-x-6 translate-y-6"></div>
      
      <div className="relative z-10">
        <div className="flex items-center mb-2">
          <Shield className="h-4 w-4 text-amber-400 mr-2" />
          <p className="text-sm font-medium text-amber-300">Upgrade to {userTier === "standard" ? "Premium" : "Standard"}</p>
        </div>
        <p className="text-xs text-gray-400 mb-3">
          {userTier === "free" 
            ? "Create challenges and get unlimited AI suggestions." 
            : "Get unlimited challenges and advanced analytics."}
        </p>
        <Link 
          href="/upgrade" 
          className="block w-full text-center py-2.5 bg-gradient-to-r from-amber-500 to-orange-400 hover:from-amber-400 hover:to-orange-300 text-white text-sm font-medium rounded-lg transition-colors shadow-md"
        >
          Upgrade Now
        </Link>
      </div>
    </motion.div>
  );
} 