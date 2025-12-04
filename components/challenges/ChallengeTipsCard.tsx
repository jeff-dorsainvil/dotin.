import React from "react";
import { Card } from "@/components/ui/card";
import { Trophy, Clock, Users, Eye, Info } from "lucide-react";

/**
 * Displays a single tip item with icon, title and description
 */
type TipItemProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const TipItem = ({ icon, title, description }: TipItemProps) => {
  return (
    <div className="flex gap-3">
      <div className="mt-0.5">{icon}</div>
      <div>
        <h4 className="font-medium text-base mb-1">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};

/**
 * Card component displaying tips for creating effective challenges
 */
export const ChallengeTipsCard = () => {
  return (
    <Card className="border bg-card shadow-sm">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Info className="h-5 w-5 text-blue-500" />
          <h3 className="text-lg font-medium">Challenge Tips</h3>
        </div>
        
        <div className="space-y-6">
          <TipItem 
            icon={<Trophy className="h-5 w-5 text-blue-500" />}
            title="Make it specific"
            description="Clear, specific challenges are easier to follow and more likely to succeed."
          />
          
          <TipItem 
            icon={<Clock className="h-5 w-5 text-purple-500" />}
            title="Set realistic timeframes"
            description="30-day challenges work well for habit formation. Too long might decrease motivation."
          />
          
          <TipItem 
            icon={<Users className="h-5 w-5 text-indigo-500" />}
            title="Invite friends"
            description="Social accountability dramatically increases completion rates."
          />
          
          <TipItem 
            icon={<Eye className="h-5 w-5 text-emerald-500" />}
            title="Public vs Private"
            description="Public challenges can attract more participants. Private ones are great for personal goals."
          />
        </div>
        
        <div className="mt-6 p-4 rounded-lg bg-muted border border-border">
          <p className="text-sm font-medium mb-1 flex items-center">
            <span className="mr-1.5">📊</span> Did you know?
          </p>
          <p className="text-xs text-muted-foreground">Challenges with clear goals and regular check-ins have a 72% higher completion rate!</p>
        </div>
      </div>
    </Card>
  );
}; 