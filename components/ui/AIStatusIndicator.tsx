import { useState, useEffect, useRef, useMemo } from "react";
import { Bot, Sparkles, Brain, Zap } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { motion, AnimatePresence } from "framer-motion";

interface AIStatusIndicatorProps {
  onClick: () => void;
  pulseOnLoad?: boolean;
}

export function AIStatusIndicator({ onClick, pulseOnLoad = true }: Readonly<AIStatusIndicatorProps>) {
  const [isPulsing, setIsPulsing] = useState(pulseOnLoad);
  const [isHovered, setIsHovered] = useState(false);
  const [particleCount] = useState(8);
  const particles = useRef<Array<{x: number, y: number, size: number, speed: number, angle: number}>>([]);
  
  // Initialize particles
  useEffect(() => {
    particles.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * 40 - 20,
      y: Math.random() * 40 - 20,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 0.4 + 0.2,
      angle: Math.random() * Math.PI * 2
    }));
  }, [particleCount]);
  
  // Random AI thoughts to display in the tooltip
  const aiThoughts = useMemo(() => [
    "Analyzing your habit patterns...",
    "Ready to suggest improvements!",
    "Looking for patterns in your data...",
    "I have some habit ideas for you!",
    "Need help with your goals?",
    "Press / to chat with me anytime",
    "Let's optimize your habits together",
    "I'm learning from your progress",
    "Tracking your consistency trends",
    "Would you like AI suggestions?",
  ], []);
  
  const [currentThought, setCurrentThought] = useState(aiThoughts[0]);
  
  // Randomly cycle through AI thoughts when hovered
  useEffect(() => {
    if (!isHovered) return;
    
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * aiThoughts.length);
      setCurrentThought(aiThoughts[randomIndex]);
    }, 2000);
    
    return () => clearInterval(interval);
  }, [aiThoughts, isHovered]);
  
  // Stop initial pulsing after 10 seconds
  useEffect(() => {
    if (pulseOnLoad) {
      const timeout = setTimeout(() => {
        setIsPulsing(false);
      }, 10000);
      
      return () => clearTimeout(timeout);
    }
  }, [pulseOnLoad]);
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="relative">
            {/* Neural network background effect (visible when hovered) */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute -inset-3 z-0"
                >
                  {particles.current.map((particle, index) => (
                    <motion.div
                      key={index}
                      className="absolute rounded-full bg-primary"
                      style={{
                        width: particle.size,
                        height: particle.size,
                        top: "50%",
                        left: "50%",
                        backgroundColor: index % 3 === 0 ? "var(--primary)" : 
                                         index % 3 === 1 ? "var(--secondary)" : 
                                         "var(--accent, #7c3aed)"
                      }}
                      animate={{
                        x: [
                          particle.x,
                          particle.x + Math.cos(particle.angle) * 15 * particle.speed,
                          particle.x
                        ],
                        y: [
                          particle.y,
                          particle.y + Math.sin(particle.angle) * 15 * particle.speed,
                          particle.y
                        ],
                        opacity: [0.7, 1, 0.7]
                      }}
                      transition={{
                        duration: 3 + particle.speed * 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                  {/* Neural network connections */}
                  {particles.current.slice(0, 5).map((_, index) => (
                    <motion.div
                      key={`line-${index}`}
                      className="absolute top-1/2 left-1/2 h-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary/20 to-secondary/40"
                      style={{
                        width: 15 + Math.random() * 10,
                        transform: `translate(-50%, -50%) rotate(${index * (360 / 5)}deg)`,
                      }}
                      animate={{
                        opacity: [0.2, 0.5, 0.2],
                        width: [15, 25, 15]
                      }}
                      transition={{
                        duration: 2 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random(),
                      }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClick}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-primary/20 via-secondary/20 to-purple-500/20 backdrop-blur-sm z-10 overflow-hidden"
            >
              {/* Animated gradient background */}
              <motion.div 
                className="absolute inset-0 opacity-80"
                style={{
                  background: "linear-gradient(45deg, var(--primary), var(--secondary), #7c3aed, var(--primary))",
                  backgroundSize: "300% 300%",
                }}
                animate={{
                  backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"]
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              {/* Pulsing effect */}
              <AnimatePresence>
                {isPulsing && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    animate={{ 
                      scale: [1, 1.3, 1],
                      opacity: [0.7, 0.3, 0.7]
                    }}
                    transition={{ 
                      duration: 2.5,
                      repeat: Infinity,
                      repeatType: "loop"
                    }}
                    className="absolute inset-0 rounded-full bg-primary/30"
                  />
                )}
              </AnimatePresence>
              
              {/* Animated electric border when hovered */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-[-1px] rounded-full overflow-hidden"
                  >
                    <svg width="100%" height="100%" className="absolute inset-0">
                      <motion.circle
                        cx="50%"
                        cy="50%"
                        r="49%"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="2"
                        strokeDasharray="10 15"
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="var(--primary)" />
                          <stop offset="50%" stopColor="var(--secondary)" />
                          <stop offset="100%" stopColor="var(--primary)" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Inner glow */}
              <div className="absolute inset-[3px] rounded-full bg-background-main/90 flex items-center justify-center overflow-hidden">
                {/* Central spinning particle effect */}
                <motion.div
                  className="absolute w-6 h-6 opacity-40 z-0"
                  style={{
                    background: "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
                  }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.2, 0.5, 0.2],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>
              
              {/* Animated icon */}
              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={isHovered ? "hovered" : "normal"}
                    initial={{ rotate: -10, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 10, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {isHovered ? (
                      <Brain className="w-5 h-5 text-secondary drop-shadow-[0_0_3px_rgba(var(--secondary-rgb),0.7)]" />
                    ) : (
                      <Bot className="w-5 h-5 text-primary drop-shadow-[0_0_3px_rgba(var(--primary-rgb),0.7)]" />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
              
              {/* Little sparkles around the icon */}
              <motion.div
                animate={{ 
                  rotate: [0, 10, -10, 0],
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "loop"
                }}
                className="absolute top-1 right-1"
              >
                <Sparkles className="w-3 h-3 text-secondary drop-shadow-[0_0_2px_rgba(var(--secondary-rgb),0.8)]" />
              </motion.div>
              
              {/* Extra zap effect when hovered */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="absolute bottom-1 left-0.5"
                  >
                    <Zap className="w-3 h-3 text-amber-400 drop-shadow-[0_0_2px_rgba(251,191,36,0.8)]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </TooltipTrigger>
        <TooltipContent 
          side="right" 
          className="bg-background-main border-0 shadow-lg p-2 px-3 backdrop-blur-sm bg-opacity-90"
        >
          <div className="flex items-center gap-2">
            <motion.span 
              className="w-2 h-2 rounded-full bg-primary"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop"
              }}
            />
            <motion.p 
              className="text-sm text-text-primary"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              key={currentThought}
            >
              {currentThought}
            </motion.p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
} 