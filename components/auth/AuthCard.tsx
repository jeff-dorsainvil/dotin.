"use client";

import { ReactNode } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import { Mail, User, Target, Sparkles } from "lucide-react";
import { AuthStep } from "@/lib/types";

interface AuthCardProps {
  authStep: AuthStep;
  children: ReactNode;
  title: string;
  description: string;
}

export default function AuthCard({ authStep, children, title, description }: Readonly<AuthCardProps>) {
  const getStepIcon = () => {
    switch (authStep) {
      case 'email':
        return (
          <motion.div
            animate={{ 
              rotate: [0, 10, 0, -10, 0],
            }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <Mail className="h-5 w-5 text-primary" />
          </motion.div>
        );
      case 'username':
        return (
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <User className="h-5 w-5 text-primary" />
          </motion.div>
        );
      case 'interests':
        return (
          <motion.div
            animate={{ 
              rotate: [0, 360],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <Target className="h-5 w-5 text-primary" />
          </motion.div>
        );
      case 'complete':
        return (
          <motion.div
            animate={{ 
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="h-5 w-5 text-primary" />
          </motion.div>
        );
    }
  };

  return (
    <Card className="border-white/5 bg-background/60 backdrop-blur-sm shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-4">
          <motion.div 
            className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
          >
            {getStepIcon()}
          </motion.div>
          <div>
            <CardTitle className="text-2xl font-bold">
              {title}
            </CardTitle>
            <CardDescription className="text-text-secondary text-base">
              {description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-6">
        {children}
      </CardContent>
    </Card>
  );
} 