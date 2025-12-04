import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Trophy, BarChart2, Target, CheckCircle2, Flame, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: Calendar,
    title: "Visual Calendar",
    description: "Track your habits with an intuitive calendar view that shows your progress at a glance.",
    color: "from-[#3b82f6] to-[#1d4ed8]"
  },
  {
    icon: Trophy,
    title: "Achievement System",
    description: "Earn badges and rewards as you build consistent habits and reach milestones.",
    color: "from-[#8b5cf6] to-[#6d28d9]"
  },
  {
    icon: BarChart2,
    title: "Detailed Analytics",
    description: "Get insights into your progress with beautiful charts and statistics.",
    color: "from-[#3b82f6] to-[#1d4ed8]"
  },
  {
    icon: Target,
    title: "Goal Setting",
    description: "Set specific goals and track your progress towards achieving them.",
    color: "from-[#8b5cf6] to-[#6d28d9]"
  }
];

const stats = [
  {
    icon: CheckCircle2,
    label: "Daily Check-ins",
    value: "100%",
    color: "text-[#60a5fa]"
  },
  {
    icon: Trophy,
    label: "Achievement Rate",
    value: "85%",
    color: "text-[#a78bfa]"
  },
  {
    icon: Flame,
    label: "Average Streak",
    value: "7 days",
    color: "text-[#60a5fa]"
  }
];

export const ProgressTrackingSection = () => {
  return (
    <div className="w-full pt-16 relative">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] -z-10" />

      <div className="text-center mb-16">
        <p className="text-sm font-medium text-[#60a5fa] mb-4">Introducing</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
          Progress Tracking
        </h2>
        <p className="text-lg text-[#8b9cb0] max-w-xl mx-auto">
          Monitor and improve your daily habits with our intuitive tracking system
        </p>
      </div>

      {/* Main showcase card */}
      <div className="max-w-5xl mx-auto px-4 mb-24">
        <Card className="border border-white/10 bg-[#0c0c12]/80 backdrop-blur-xl overflow-hidden">
          <CardContent className="p-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <div className="p-6 rounded-xl bg-[#1a1a24]/50 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg bg-[#1a1a24]`}>
                        <stat.icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <div>
                        <p className="text-sm text-[#8b9cb0]">{stat.label}</p>
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <div className="p-6 rounded-xl bg-[#1a1a24]/50 border border-white/5 hover:border-white/10 transition-all duration-300 group">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${feature.color}`}>
                        <feature.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-[#60a5fa] transition-colors">
                          {feature.title}
                        </h3>
                        <p className="text-[#8b9cb0] leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* CTA */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7 }}
        className="text-center"
      >
        <Button 
          size="lg" 
          className="bg-[#1a1a24] border border-white/10 hover:border-white/20 text-white px-8 py-6 rounded-xl font-medium flex items-center gap-2 group transition-all duration-300"
        >
          Start Tracking Your Progress
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </motion.div>
    </div>
  );
}; 