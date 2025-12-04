import { motion } from "framer-motion";

interface LogoProps {
  userTier: "free" | "standard" | "premium";
}

export function Logo({ userTier }: Readonly<LogoProps>) {
  return (
    <motion.div 
      className="flex items-center gap-2.5"
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <motion.div 
        className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl overflow-hidden relative shadow-lg"
        whileHover={{ 
          scale: 1.05,
          boxShadow: "0 0 20px rgba(79, 70, 229, 0.4)"
        }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        {/* Network logo with improved dots and connecting lines */}
        <svg width="40" height="40" viewBox="0 0 40 40" className="absolute inset-0">
          <defs>
            <linearGradient id="dotinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <radialGradient id="dotGlow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="softerGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          
          {/* Background */}
          <rect width="40" height="40" fill="url(#dotinGradient)" />
          
          {/* Subtle background patterns */}
          <motion.g 
            opacity="0.15"
            animate={{ 
              opacity: [0.1, 0.15, 0.1],
              rotate: [0, 360]
            }} 
            transition={{ 
              opacity: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 90, repeat: Infinity, ease: "linear" }
            }}
          >
            <circle cx="20" cy="20" r="15" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="1,3" />
            <circle cx="20" cy="20" r="10" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="1,3" />
          </motion.g>
          
          {/* Network connecting lines */}
          <motion.g 
            stroke="rgba(255,255,255,0.5)" 
            strokeWidth="0.8"
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <line x1="20" y1="20" x2="10" y2="12" />
            <line x1="20" y1="20" x2="30" y2="12" />
            <line x1="20" y1="20" x2="8" y2="28" />
            <line x1="20" y1="20" x2="32" y2="28" />
            <line x1="20" y1="20" x2="20" y2="7" />
            <line x1="20" y1="20" x2="20" y2="33" />
            <line x1="10" y1="12" x2="20" y2="7" />
            <line x1="30" y1="12" x2="20" y2="7" />
            <line x1="8" y1="28" x2="20" y2="33" />
            <line x1="32" y1="28" x2="20" y2="33" />
            
            {/* Additional cross lines for more network feel */}
            <motion.g 
              strokeWidth="0.5" 
              stroke="rgba(255,255,255,0.3)"
              animate={{ opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <line x1="10" y1="12" x2="30" y2="12" />
              <line x1="8" y1="28" x2="32" y2="28" />
            </motion.g>
          </motion.g>
          
          {/* Network dots with enhanced styling */}
          <g>
            {/* Central dot with pulsing animation */}
            <motion.circle
              cx="20"
              cy="20"
              r="3.5"
              fill="white"
              filter="url(#glow)"
              animate={{ 
                r: [3.5, 4, 3.5],
                opacity: [1, 0.9, 1]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            />
            <motion.circle
              cx="20"
              cy="20"
              r="6"
              fill="url(#dotGlow)"
              opacity="0.3"
              animate={{ 
                r: [6, 7, 6],
                opacity: [0.3, 0.4, 0.3]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            />
            
            {/* Outer dots with individual animations */}
            <motion.g
              initial={{ opacity: 0.8 }}
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.circle 
                cx="10" 
                cy="12" 
                r="2" 
                fill="rgba(255,255,255,0.9)" 
                filter="url(#softerGlow)"
                animate={{ y: [0, -0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
              />
              <motion.circle 
                cx="30" 
                cy="12" 
                r="2" 
                fill="rgba(255,255,255,0.85)" 
                filter="url(#softerGlow)"
                animate={{ y: [0, -0.5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />
              <motion.circle 
                cx="8" 
                cy="28" 
                r="1.8" 
                fill="rgba(255,255,255,0.8)" 
                filter="url(#softerGlow)"
                animate={{ y: [0, 0.5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              />
              <motion.circle 
                cx="32" 
                cy="28" 
                r="1.8" 
                fill="rgba(255,255,255,0.8)" 
                filter="url(#softerGlow)"
                animate={{ y: [0, 0.5, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              />
              <motion.circle 
                cx="20" 
                cy="7" 
                r="1.7" 
                fill="rgba(255,255,255,0.75)" 
                filter="url(#softerGlow)"
                animate={{ y: [0, -0.5, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              />
              <motion.circle 
                cx="20" 
                cy="33" 
                r="1.7" 
                fill="rgba(255,255,255,0.75)" 
                filter="url(#softerGlow)"
                animate={{ y: [0, 0.5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />
            </motion.g>
            
            {/* Additional smaller satellite dots */}
            <motion.g
              animate={{ 
                opacity: [0.5, 0.7, 0.5],
                rotate: [0, 360]
              }}
              transition={{ 
                opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 45, repeat: Infinity, ease: "linear" }
              }}
              style={{ transformOrigin: '20px 20px' }}
            >
              <circle cx="14" cy="16" r="1" fill="rgba(255,255,255,0.6)" />
              <circle cx="26" cy="16" r="1" fill="rgba(255,255,255,0.6)" />
              <circle cx="14" cy="24" r="1" fill="rgba(255,255,255,0.6)" />
              <circle cx="26" cy="24" r="1" fill="rgba(255,255,255,0.6)" />
            </motion.g>
          </g>
        </svg>
      </motion.div>
      
      <div className="flex flex-col">
        <span className="font-bold text-gray-100 text-xl leading-tight">Dotin</span>
        <motion.span 
          className="text-xs bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent font-semibold"
          animate={{ 
            opacity: [0.8, 1, 0.8],
            scale: [1, 1.02, 1] 
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {userTier === "premium" ? "Premium" : userTier === "standard" ? "Standard" : "Free"}
        </motion.span>
      </div>
    </motion.div>
  );
} 