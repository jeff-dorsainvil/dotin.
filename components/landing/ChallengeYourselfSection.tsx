import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Trophy, Target, Users, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const challenges = [
  {
    title: "30 Days of Meditation",
    description: "Build a daily meditation practice with guided sessions",
    participants: 1234,
    category: "Wellness",
    icon: Trophy,
    gradient: "from-emerald-500/20 to-teal-500/20"
  },
  {
    title: "Coding Streak",
    description: "Code every day for 100 days straight",
    participants: 856,
    category: "Development",
    icon: Target,
    gradient: "from-blue-500/20 to-indigo-500/20"
  },
  {
    title: "Fitness Journey",
    description: "Transform your body with daily workouts",
    participants: 2341,
    category: "Fitness",
    icon: Sparkles,
    gradient: "from-purple-500/20 to-pink-500/20"
  }
];

export const ChallengeYourselfSection = () => {
  return (
    <div className="w-full pt-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-4">Challenge Yourself</h2>
        <p className="text-muted-foreground max-w-xl mx-auto">Join community challenges or create your own to stay motivated</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {challenges.map((challenge, index) => (
          <motion.div
            key={challenge.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="h-full border-0 bg-gradient-to-br from-background-light/5 to-background-light/10 backdrop-blur-sm hover:from-background-light/10 hover:to-background-light/15 transition-all duration-300 group">
              <div className="p-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${challenge.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <challenge.icon className="h-6 w-6 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2">{challenge.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{challenge.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{challenge.participants.toLocaleString()} participants</span>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary hover:text-primary/80 hover:bg-primary/10"
                    asChild
                  >
                    <Link href="/challenges">
                      Join Challenge
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Button
          variant="outline"
          size="lg"
          className="border-white/10 hover:bg-white/5 text-muted-foreground hover:text-indigo-300"
          asChild
        >
          <Link href="/challenges">
            Browse All Challenges
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}; 