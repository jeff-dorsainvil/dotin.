import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Zap, BrainCircuit } from "lucide-react";

interface AIFeatureHighlightProps {
  children: React.ReactNode;
  featureId: string;
  title: string;
  description: string;
  delay?: number;
}

export function AIFeatureHighlight({
  children,
  featureId,
  title,
  description,
  delay = 0,
}: AIFeatureHighlightProps) {
  const [showHighlight, setShowHighlight] = useState(false);
  const [hasSeenFeature, setHasSeenFeature] = useState(true);
  const [orbs] = useState(Array.from({ length: 6 }, () => ({
    size: Math.random() * 10 + 5,
    x: Math.random() * 40 - 20,
    y: Math.random() * 40 - 20,
    duration: Math.random() * 3 + 2,
  })));
  
  // Use refs to avoid animation restarts
  const elementRef = useRef<HTMLDivElement>(null);
  const elementRect = useRef<DOMRect | null>(null);
  
  useEffect(() => {
    // Check if the user has seen this feature before
    const hasSeenFeatureInStorage = localStorage.getItem(`hasSeenAIFeature_${featureId}`);
    
    if (!hasSeenFeatureInStorage) {
      setHasSeenFeature(false);
      
      // Show the highlight after a delay
      const timer = setTimeout(() => {
        setShowHighlight(true);
        // Store the element's position for the spotlight effect
        if (elementRef.current) {
          elementRect.current = elementRef.current.getBoundingClientRect();
        }
      }, delay);
      
      return () => clearTimeout(timer);
    }
  }, [featureId, delay]);
  
  const handleDismiss = () => {
    setShowHighlight(false);
    localStorage.setItem(`hasSeenAIFeature_${featureId}`, "true");
    setHasSeenFeature(true);
  };
  
  return (
    <div className="relative" ref={elementRef}>
      {/* The actual children being wrapped */}
      <div className={hasSeenFeature ? "" : "relative z-20"}>
        {children}
      </div>
      
      {/* Highlight overlay */}
      <AnimatePresence>
        {showHighlight && (
          <>
            {/* Darkened background with radial spotlight on the component */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="fixed inset-0 bg-black/90 z-50"
              style={{
                background: elementRect.current 
                  ? `radial-gradient(circle at ${
                      (elementRect.current.left + elementRect.current.width / 2) / window.innerWidth * 100
                    }% ${
                      (elementRect.current.top + elementRect.current.height / 2) / window.innerHeight * 100
                    }%, transparent 20%, rgba(0, 0, 0, 0.9) 70%)`
                  : "rgba(0, 0, 0, 0.9)"
              }}
              onClick={handleDismiss}
            />
            
            {/* Neural network background effect around the component */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="absolute -inset-16 z-30 pointer-events-none overflow-hidden"
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={`line-${i}`}
                  className="absolute h-px bg-primary"
                  style={{
                    width: 20 + Math.random() * 40,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    transform: `rotate(${Math.random() * 360}deg)`,
                    opacity: 0.3 + Math.random() * 0.4,
                  }}
                  animate={{
                    opacity: [0.2, 0.7, 0.2],
                    width: ["20%", "60%", "20%"],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    repeatType: "mirror",
                    delay: Math.random(),
                  }}
                />
              ))}
            </motion.div>
            
            {/* Highlight glow effect around the component */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ 
                type: "spring", 
                stiffness: 300, 
                damping: 30,
                delay: 0.2 
              }}
              className="absolute -inset-6 rounded-xl z-10 pointer-events-none"
            >
              {/* Multiple layered glows for more dramatic effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-xl blur-xl" />
              <div className="absolute inset-1 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-xl blur-lg" />
              <div className="absolute inset-2 bg-gradient-to-tl from-secondary/10 to-primary/10 rounded-xl blur-md" />
              
              {/* Animated floating orbs around the component */}
              {orbs.map((orb, i) => (
                <motion.div
                  key={`orb-${i}`}
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    width: orb.size,
                    height: orb.size,
                    x: orb.x,
                    y: orb.y,
                    background: i % 2 === 0 
                      ? "radial-gradient(circle, var(--primary) 0%, transparent 70%)" 
                      : "radial-gradient(circle, var(--secondary) 0%, transparent 70%)",
                  }}
                  animate={{
                    x: [orb.x, orb.x + 20, orb.x - 10, orb.x],
                    y: [orb.y, orb.y - 15, orb.y + 10, orb.y],
                    opacity: [0.4, 0.7, 0.4],
                    scale: [1, 1.2, 0.9, 1],
                  }}
                  transition={{
                    duration: orb.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </motion.div>
            
            {/* Info popup */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-6 bg-background-main/95 p-5 rounded-xl shadow-[0_0_25px_rgba(0,0,0,0.3)] border border-white/10 w-72 z-50 backdrop-blur-sm"
            >
              {/* Decorative elements */}
              <motion.div 
                className="absolute -top-3 -right-3"
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <BrainCircuit className="w-6 h-6 text-secondary/80" />
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-2 -left-2"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Zap className="w-5 h-5 text-amber-400/80" />
              </motion.div>
              
              <div className="flex items-center gap-3 mb-3">
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
                    }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <Sparkles className="w-5 h-5 text-primary relative" />
                </div>
                <h3 className="font-bold text-lg text-text-primary">{title}</h3>
              </div>
              
              <motion.p 
                className="text-sm text-text-secondary mb-4 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                {description}
              </motion.p>
              
              <motion.button 
                onClick={handleDismiss}
                className="w-full bg-gradient-to-r from-primary/80 to-secondary/80 hover:from-primary hover:to-secondary text-white font-medium py-2 rounded-lg text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Got it</span>
                <motion.div
                  animate={{
                    rotate: [0, 15, -15, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                </motion.div>
              </motion.button>
              
              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <motion.div
                  className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg]"
                  animate={{ x: ["100%", "-100%"] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                    delay: 1,
                  }}
                />
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
} 