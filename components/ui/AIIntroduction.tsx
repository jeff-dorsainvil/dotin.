import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Bot, X, Sparkles, MessageSquare, BrainCircuit, Lightbulb, Zap, Stars } from "lucide-react";

interface AIIntroductionProps {
  isOpen: boolean;
  onClose: () => void;
  onStartAIChat: () => void;
}

export function AIIntroduction({ isOpen, onClose, onStartAIChat }: AIIntroductionProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [particleCount] = useState(40);
  const particles = useRef<Array<{x: number, y: number, size: number, speed: number, opacity: number}>>([]);
  
  // Initialize particles for background effect
  useEffect(() => {
    particles.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 0.3 + 0.1,
      opacity: Math.random() * 0.5 + 0.2,
    }));
  }, [particleCount]);
  
  // Memoize steps array to prevent recreation on each render
  const steps = useMemo(() => [
    {
      title: "Meet Your AI Assistant",
      content: "Hi there! I'm your personal AI assistant. I'm here to help you build better habits and achieve your goals.",
      icon: <Bot className="w-7 h-7 text-primary" />,
      color: "from-primary/60 to-primary/10",
      accentColor: "primary"
    },
    {
      title: "Personalized Habit Suggestions",
      content: "Tell me your goals, and I'll suggest habits tailored specifically to you. I learn from your preferences over time.",
      icon: <BrainCircuit className="w-7 h-7 text-secondary" />,
      color: "from-secondary/60 to-secondary/10", 
      accentColor: "secondary"
    },
    {
      title: "Interactive Conversations",
      content: "We can have natural conversations about your progress. Ask me questions anytime by pressing the '/' key.",
      icon: <MessageSquare className="w-7 h-7 text-blue-400" />,
      color: "from-blue-400/60 to-blue-400/10",
      accentColor: "blue-400"
    },
    {
      title: "Smart Insights",
      content: "As you track your habits, I'll provide insights and suggestions to keep you motivated and on track.",
      icon: <Lightbulb className="w-7 h-7 text-amber-400" />,
      color: "from-amber-400/60 to-amber-400/10",
      accentColor: "amber-400"
    },
  ], []);

  useEffect(() => {
    if (!isOpen) return;
    
    setTypedText("");
    setIsTyping(true);
    
    const currentContent = steps[currentStep].content;
    let index = 0;
    
    const typingInterval = setInterval(() => {
      if (index < currentContent.length) {
        setTypedText((prev) => prev + currentContent.charAt(index));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 25); // Slightly faster typing
    
    return () => clearInterval(typingInterval);
  }, [currentStep, isOpen, steps]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onStartAIChat();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
        >
          {/* Floating particles in background */}
          <div className="absolute inset-0 overflow-hidden">
            {particles.current.map((particle, index) => (
              <motion.div
                key={index}
                className="absolute rounded-full bg-white"
                style={{
                  width: particle.size,
                  height: particle.size,
                  x: `${particle.x}%`,
                  y: `${particle.y}%`,
                  opacity: particle.opacity,
                  backgroundColor: index % 5 === 0 ? "var(--primary)" : 
                                 index % 5 === 1 ? "var(--secondary)" : 
                                 index % 5 === 2 ? "#60a5fa" :
                                 index % 5 === 3 ? "#fbbf24" : "#ffffff"
                }}
                animate={{
                  y: [`${particle.y}%`, `${(particle.y - 10 * particle.speed) % 100}%`],
                  opacity: [particle.opacity, particle.opacity * 0.6, particle.opacity]
                }}
                transition={{
                  duration: 5 + particle.speed * 10,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            ))}
          </div>

          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg mx-auto bg-background-main/95 p-8 rounded-2xl shadow-2xl border border-white/10 backdrop-blur-md overflow-hidden"
          >
            {/* Animated background gradient */}
            <motion.div 
              className={`absolute inset-0 bg-gradient-to-br ${steps[currentStep].color} opacity-10`}
              animate={{ 
                opacity: [0.05, 0.15, 0.05],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 8, 
                repeat: Infinity,
                repeatType: "reverse" 
              }}
            />
            
            {/* Neural network background effect */}
            <div className="absolute inset-0 overflow-hidden opacity-20">
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div
                  key={`line-${i}`}
                  className={`absolute h-px bg-${steps[currentStep].accentColor}`}
                  style={{
                    width: 100 + Math.random() * 150,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    transform: `rotate(${Math.random() * 360}deg)`,
                    opacity: 0.3 + Math.random() * 0.3,
                  }}
                  animate={{
                    opacity: [0.1, 0.4, 0.1],
                    width: ["100%", "60%", "100%"],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 3,
                    repeat: Infinity,
                    repeatType: "reverse",
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>
            
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-background-light transition-colors z-10"
            >
              <X className="w-5 h-5 text-text-secondary" />
            </button>
            
            {/* Progress indicators */}
            <div className="flex justify-center space-x-2 mb-8">
              {steps.map((_, index) => (
                <motion.div
                  key={index}
                  className={`h-1.5 rounded-full transition-colors duration-300 ${
                    currentStep >= index 
                      ? `bg-${steps[currentStep >= index ? currentStep : index].accentColor}` 
                      : "bg-background-light"
                  }`}
                  style={{ 
                    width: currentStep === index ? "2rem" : "0.75rem",
                    backgroundColor: currentStep >= index 
                      ? `var(--${steps[Math.min(currentStep, index)].accentColor})`
                      : undefined
                  }}
                  animate={currentStep === index ? { 
                    width: ["0.75rem", "2rem"]
                  } : {}}
                  transition={{ 
                    duration: 0.4,
                    ease: "easeOut" 
                  }}
                />
              ))}
            </div>
            
            {/* Icon */}
            <div className="mb-6 flex justify-center">
              <motion.div
                key={`icon-${currentStep}`}
                initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.8, opacity: 0, rotate: 10 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <motion.div 
                  className={`absolute -inset-3 bg-gradient-to-r ${steps[currentStep].color} rounded-full blur-lg`}
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.7, 0.5, 0.7]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity
                  }}
                />
                <div className="relative bg-background-light p-5 rounded-full border border-white/10 shadow-lg">
                  {steps[currentStep].icon}
                  
                  {/* Decorative elements */}
                  <motion.div
                    className="absolute -top-1 -right-1"
                    animate={{
                      rotate: [0, 15, -5, 0],
                      scale: [1, 1.1, 0.9, 1]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "loop"
                    }}
                  >
                    <Sparkles className={`w-3.5 h-3.5 text-${steps[currentStep].accentColor}`} />
                  </motion.div>
                  
                  {currentStep === 1 && (
                    <motion.div
                      className="absolute -bottom-1 -left-1"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Zap className="w-3.5 h-3.5 text-purple-400" />
                    </motion.div>
                  )}
                  
                  {currentStep === 3 && (
                    <motion.div
                      className="absolute -bottom-1 -left-1"
                      animate={{ rotate: [0, 180, 360], scale: [1, 0.9, 1] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    >
                      <Stars className="w-3.5 h-3.5 text-amber-300" />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </div>
            
            {/* Title */}
            <motion.h2
              key={`title-${currentStep}`}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-2xl font-bold text-center text-text-primary mb-4"
              style={{ 
                background: `linear-gradient(to right, var(--${steps[currentStep].accentColor}), var(--text-primary))`, 
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              {steps[currentStep].title}
            </motion.h2>
            
            {/* Content with typing effect */}
            <div className="min-h-[100px] text-center text-text-secondary mb-8 px-4">
              <motion.div
                key={`text-container-${currentStep}`}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                className="relative inline"
              >
                {typedText}
                {isTyping && (
                  <motion.span 
                    className={`inline-block w-2 h-5 ml-0.5 bg-${steps[currentStep].accentColor}`}
                    style={{ 
                      backgroundColor: `var(--${steps[currentStep].accentColor})` 
                    }}
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                )}
              </motion.div>
            </div>
            
            {/* Action buttons */}
            <div className="flex justify-center gap-3">
              {currentStep < steps.length - 1 ? (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    onClick={handleNext} 
                    disabled={isTyping}
                    className="relative overflow-hidden group"
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-20"
                      style={{ backgroundSize: "200% 100%" }}
                      animate={{ 
                        backgroundPosition: ["0% 0%", "100% 0%"] 
                      }}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity, 
                        repeatType: "mirror" 
                      }}
                    />
                    Next
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    onClick={handleNext} 
                    disabled={isTyping}
                    className="gap-2 relative overflow-hidden group"
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-30"
                      style={{ backgroundSize: "200% 100%" }}
                      animate={{ 
                        backgroundPosition: ["0% 0%", "100% 0%"] 
                      }}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity, 
                        repeatType: "mirror" 
                      }}
                    />
                    <motion.div
                      animate={{ 
                        rotate: [0, 15, -15, 0],
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        delay: 1 
                      }}
                    >
                      <Sparkles className="w-4 h-4" />
                    </motion.div>
                    Get Started
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
} 