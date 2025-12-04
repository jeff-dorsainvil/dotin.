"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface HabitProgressProps {
  habitId: string;
  progress: number;
}

export default function HabitProgress({
  habitId,
  progress,
}: Readonly<HabitProgressProps>) {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  
  useEffect(() => {
    // Animate the progress when the component mounts or progress changes
    setAnimatedProgress(0);
    const timer = setTimeout(() => setAnimatedProgress(progress), 100);
    return () => clearTimeout(timer);
  }, [progress]);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedProgress / 100) * circumference;
  
  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      <svg 
        className="w-12 h-12 -rotate-90"
      >
        {/* Background circle */}
        <circle
          className="text-background-light/60 stroke-current"
          strokeWidth="3"
          fill="transparent"
          r={radius}
          cx="24"
          cy="24"
        />
        
        {/* Progress circle */}
        <motion.circle
          className="text-primary stroke-current"
          strokeWidth="3"
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx="24"
          cy="24"
          style={{
            strokeDasharray: circumference,
          }}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      
      {/* Percentage text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
          className="flex flex-col items-center justify-center"
        >
          <motion.span 
            className="text-sm font-medium text-text-primary"
            initial={{ y: 3 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.7, duration: 0.3 }}
          >
            {Math.round(animatedProgress)}
          </motion.span>
          <motion.span 
            className="text-[8px] text-text-secondary -mt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.9, duration: 0.3 }}
          >
            %
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
}
