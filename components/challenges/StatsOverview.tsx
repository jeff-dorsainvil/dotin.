"use client";

import React from 'react';
import { Card } from '@/components/ui/card';
import { Trophy, Users, Flame, Award } from 'lucide-react';

interface StatsProps {
  totalChallenges: number;
  totalParticipants: number;
  activeChallenges: number;
  userCompletedChallenges: number;
}

export default function StatsOverview({
  totalChallenges = 1240,
  totalParticipants = 8750,
  activeChallenges = 835,
  userCompletedChallenges = 12
}: Readonly<Partial<StatsProps>>) {
  return (
    <div className="mb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<Trophy className="h-5 w-5 text-amber-400" />}
          title="Total Challenges"
          value={totalChallenges.toLocaleString()}
          description="Challenges created on the platform"
          gradient="from-amber-600/5 to-amber-400/10"
          iconGradient="from-amber-500/50 to-amber-600/50"
        />
        
        <StatCard 
          icon={<Users className="h-5 w-5 text-blue-400" />}
          title="Total Participants"
          value={totalParticipants.toLocaleString()}
          description="Users participating in challenges"
          gradient="from-blue-600/5 to-blue-400/10" 
          iconGradient="from-blue-500/50 to-blue-600/50"
        />
        
        <StatCard 
          icon={<Flame className="h-5 w-5 text-orange-400" />}
          title="Active Challenges"
          value={activeChallenges.toLocaleString()}
          description="Challenges currently in progress"
          gradient="from-orange-600/5 to-orange-400/10"
          iconGradient="from-orange-500/50 to-orange-600/50" 
        />
        
        <StatCard 
          icon={<Award className="h-5 w-5 text-emerald-400" />}
          title="Your Completed"
          value={userCompletedChallenges.toLocaleString()}
          description="Challenges you've completed"
          gradient="from-emerald-600/5 to-emerald-400/10"
          iconGradient="from-emerald-500/50 to-emerald-600/50"
        />
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
  gradient: string;
  iconGradient: string;
}

function StatCard({ icon, title, value, description, gradient, iconGradient }: Readonly<StatCardProps>) {
  return (
    <Card className={`p-6 border-0 bg-gradient-to-br ${gradient} backdrop-blur-sm`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <h4 className="text-2xl font-bold text-white">{value}</h4>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        </div>
        <div className={`p-2.5 rounded-lg bg-gradient-to-br ${iconGradient}`}>
          {icon}
        </div>
      </div>
    </Card>
  );
} 