import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface AIHelpButtonProps {
  onClick: () => void;
}

export function AIHelpButton({ onClick }: AIHelpButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className="mt-8 w-full rounded-xl px-3 py-3 text-gray-200 transition-all duration-200 relative group overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.8 }}
      whileHover={{ y: -2 }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/30 to-indigo-800/30 border border-indigo-500/40 rounded-xl"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYtMi42ODYgNi02cy0yLjY4Ni02LTYtNmMtMy4zMTQgMC02IDIuNjg2LTYgNnMyLjY4NiA2IDYgNnptMTIgMTJjMy4zMTQgMCA2LTIuNjg2IDYtNnMtMi42ODYtNi02LTZjLTMuMzE0IDAtNiAyLjY4Ni02IDZzMi42ODYgNiA2IDZ6TTI0IDYwYzMuMzE0IDAgNi0yLjY4NiA2LTZzLTIuNjg2LTYtNi02Yy0zLjMxNCAwLTYgMi42ODYtNiA2czIuNjg2IDYgNiA2eiIgZmlsbD0iI2ZmZmZmZiIgZmlsbC1vcGFjaXR5PSIuMDUiLz48L2c+PC9zdmc+')] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-indigo-600/0 via-indigo-600/20 to-indigo-600/0"
        animate={{ 
          x: ['-100%', '100%'],
        }}
        transition={{ 
          duration: 1.5, 
          ease: "easeInOut",
          repeat: Infinity,
          repeatDelay: 1
        }}
      />
      <div className="relative z-10 flex items-center justify-center">
        <Sparkles className="h-4 w-4 mr-2 text-indigo-400" />
        <span className="font-medium">AI Habit Help</span>
      </div>
    </motion.button>
  );
} 