"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

export function AnimatedBackground() {
  // Create stable blobs with pre-generated properties
  const blobs = useMemo(() => 
    Array.from({ length: 6 }).map(() => ({
      id: Math.random().toString(36).substring(2, 15),
      width: Math.random() * 30 + 10,
      height: Math.random() * 30 + 10,
      left: Math.random() * 100,
      top: Math.random() * 100,
      animX: Math.random() * 50 - 25,
      animY: Math.random() * 50 - 25,
      duration: Math.random() * 20 + 15
    })), []
  );

  // Create stable dots with pre-generated properties
  const dots = useMemo(() => 
    Array.from({ length: 20 }).map(() => ({
      id: Math.random().toString(36).substring(2, 15),
      width: Math.random() * 3 + 1,
      height: Math.random() * 3 + 1,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 2
    })), []
  );

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-0 opacity-80">
      {/* Animated blobs */}
      {blobs.map((blob) => (
        <motion.div
          key={blob.id}
          className="absolute opacity-10 rounded-full blur-3xl"
          style={{
            width: `${blob.width}%`,
            height: `${blob.height}%`,
            left: `${blob.left}%`,
            top: `${blob.top}%`,
            background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 70%)'
          }}
          animate={{
            x: [0, blob.animX, 0],
            y: [0, blob.animY, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {/* Animated dots */}
      {dots.map((dot) => (
        <motion.div
          key={dot.id}
          className="absolute bg-primary/20 rounded-full"
          style={{
            width: `${dot.width}px`,
            height: `${dot.height}px`,
            left: `${dot.left}%`,
            top: `${dot.top}%`,
            filter: "blur(0.5px)",
          }}
          animate={{
            opacity: [0.1, 0.4, 0.1],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: dot.delay,
          }}
        />
      ))}
    </div>
  );
} 