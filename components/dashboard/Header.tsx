"use client";

import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { useAuth } from "@/lib/contexts/AuthContext";
import { format } from "date-fns";
import { Sparkles } from "lucide-react";

interface DashboardHeaderProps {
  subtitle?: string;
  activeView?: "overview" | "stats" | "feed";
  onViewChange?: (view: "overview" | "stats" | "feed") => void;
}

export const DashboardHeader = ({ 
  subtitle = "What is your goal today?",
  activeView = "overview",
  onViewChange = () => {},
}: DashboardHeaderProps) => {
  const { user } = useAuth();
  const username = user?.username ?? "Anonymous";
  const today = new Date();
  const dateString = format(today, "EEE, MMM d");
  
  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = today.getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };
  
  const greeting = getGreeting();

  return (
    <div className="flex flex-col space-y-2 pb-8 relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl -z-10"></div>
      
      <p className="text-sm text-gray-600">{dateString}</p>
      <h1 className="text-2xl font-bold">{greeting}, {username}</h1>
      <div className="flex justify-between items-center">
        <p className="text-xl bg-gradient-to-r from-indigo-500 to-purple-600 inline-block text-transparent bg-clip-text">{subtitle}</p>
        <div className="flex items-center space-x-3">
          <Button 
            size="sm" 
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 rounded-full px-4 py-1 text-sm flex items-center gap-2 shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-shadow"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Ask AI
          </Button>
          <GradientButton 
            gradientFrom={activeView === "overview" ? "from-indigo-500" : "from-gray-600"} 
            gradientTo={activeView === "overview" ? "to-purple-600" : "to-gray-600"}
            onClick={() => onViewChange("overview")}
            className={activeView === "overview" ? "shadow-sm shadow-indigo-500/20" : ""}
          >
            Overview
          </GradientButton>
          <GradientButton 
            gradientFrom={activeView === "stats" ? "from-indigo-500" : "from-gray-600"} 
            gradientTo={activeView === "stats" ? "to-purple-600" : "to-gray-600"}
            onClick={() => onViewChange("stats")}
            className={activeView === "stats" ? "shadow-sm shadow-indigo-500/20" : ""}
          >
            Stats
          </GradientButton>
          <GradientButton 
            gradientFrom={activeView === "feed" ? "from-indigo-500" : "from-gray-600"} 
            gradientTo={activeView === "feed" ? "to-purple-600" : "to-gray-600"}
            onClick={() => onViewChange("feed")}
            className={activeView === "feed" ? "shadow-sm shadow-indigo-500/20" : ""}
          >
            Feed
          </GradientButton>
        </div>
      </div>
    </div>
  );
}; 