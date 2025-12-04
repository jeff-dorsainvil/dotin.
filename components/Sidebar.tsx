"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Calendar,
  Award,
  BarChart3,
  Sparkles,
  Compass,
  Menu,
  X,
  ChevronRight,
  Users,
  LucideIcon } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { AIIntroduction } from "./ui/AIIntroduction";
import { useSidebar, useAIHelp, useAuth } from "@/hooks";

// Define types for navigation items
interface NavigationItem {
  href: string;
  icon: LucideIcon;
  label: string;
  id: string;
  isPremium?: boolean;
  badge?: number;
  comingSoon?: boolean;
}

// Import sidebar components
import { UserSection } from "./sidebar/UserSection";

interface SidebarProps {}

export function Sidebar({}: Readonly<SidebarProps>) {
  const { 
    open,
    isOpen, 
    close, 
    isDesktop, 
    activeSection,
    userTier,
  } = useSidebar();
  
  const { 
    showAIIntro, 
    setShowAIIntro, 
    handleAIButtonClick, 
    handleStartAIChat 
  } = useAIHelp();
  
  const { handleLogout } = useAuth();

  // All navigation items grouped by category
  const navigationItems: {
    main: NavigationItem[];
    features: NavigationItem[];
  } = {
    main: [
      {
        href: "/dashboard",
        icon: LayoutDashboard,
        label: "Dashboard",
        id: "dashboard"
      },
      {
        href: "/habits",
        icon: Calendar,
        label: "Habit Tracking",
        id: "habits"
      },
      {
        href: "/milestones",
        icon: Award,
        label: "Milestones",
        id: "milestones",
        comingSoon: true
      }
    ],
    features: [
      {
        href: userTier === "free" ? "/upgrade" : "/analytics",
        icon: BarChart3,
        label: "Analytics",
        id: "analytics",
        // isPremium: userTier === "free"
        comingSoon: true
      },
      {
        href: "/ai-suggestions",
        icon: Sparkles,
        label: "AI Suggestions",
        id: "ai-suggestions",
        // badge: userTier === "free" ? 3 : undefined,
        comingSoon: true
      },
      {
        href: "/challenges",
        icon: Compass,
        label: "Challenges",
        id: "challenges"
      },
      {
        href: "/friends",
        icon: Users,
        label: "Friends",
        id: "friends"
      },
    ]
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && !isDesktop && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={close}
        />
      )}
      
      <motion.aside
        initial={{ x: 0 }}
        animate={{ x: (!isOpen && !isDesktop) ? "-100%" : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={cn(
          "fixed z-40 h-full lg:h-[calc(100vh-2rem)] w-64 transition-all duration-300",
          "lg:left-4 lg:top-4",
          isOpen
            ? "left-0 top-0 sm:w-72 lg:w-64"
            : "-left-full lg:left-4 lg:transform-none"
        )}
      >
        <div className="h-full rounded-none lg:rounded-xl border border-[#1a1f30]/40 shadow-xl bg-[#080b13] text-gray-200 relative overflow-hidden">
          <div className="flex h-full flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4">
              <Link href="/dashboard" className="flex items-center space-x-2 group">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                  <span className="font-bold text-white">D</span>
                </div>
                <span className="font-semibold text-xl group-hover:text-white transition-colors">Dotin</span>
              </Link>
              
              <button 
                onClick={close}
                className="lg:hidden p-1.5 rounded-md hover:bg-gray-800/70 transition-colors"
                aria-label="Close sidebar"
              >
                <X size={18} />
              </button>
            </div>
            
            <div className="px-3 mb-1">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-[#1a1f30]/60 to-transparent"></div>
            </div>
            
            <ScrollArea className="flex-1 px-3 py-2">
              {/* Main Navigation */}
              <nav className="space-y-1 mb-6">
                {navigationItems.main.map((item) => (
                  item.comingSoon ? (
                    <div
                      key={item.id}
                      className={cn(
                        "group flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all relative cursor-not-allowed opacity-80",
                        activeSection === item.id
                          ? "bg-gradient-to-r from-[#1a1f30] to-[#1a1f30]/80 text-white"
                          : "text-gray-400"
                      )}
                    >
                      <item.icon className="mr-3 h-5 w-5 text-gray-500" />
                      {item.label}
                      
                      {item.comingSoon && (
                        <span className="ml-2 text-xs px-1.5 py-0.5 rounded-md bg-gradient-to-r from-purple-500/90 to-blue-600/90 text-white">
                          SOON
                        </span>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={cn(
                        "group flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all relative",
                        activeSection === item.id
                          ? "bg-gradient-to-r from-[#1a1f30] to-[#1a1f30]/80 text-white"
                          : "hover:bg-[#1a1f30]/40 text-gray-300 hover:text-white"
                      )}
                    >
                      {activeSection === item.id && (
                        <motion.div 
                          layoutId="activeIndicator"
                          className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-full"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      <item.icon className={cn(
                        "mr-3 h-5 w-5 transition-colors",
                        activeSection === item.id ? "text-blue-400" : "text-gray-400 group-hover:text-gray-200"
                      )} />
                      {item.label}
                    </Link>
                  )
                ))}
              </nav>
              
              {/* Features & Tools */}
              <div className="mb-6 space-y-2">
                <h3 className="px-3 mb-1 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                  Features & Tools
                </h3>
                <nav className="space-y-1">
                  {navigationItems.features.map((item) => (
                    item.comingSoon ? (
                      <div
                        key={item.id}
                        className={cn(
                          "group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all relative cursor-not-allowed opacity-80",
                          "bg-[#1a1f30]/20 text-gray-400"
                        )}
                      >
                        <div className="flex items-center">
                          <item.icon className="mr-3 h-5 w-5 text-gray-500" />
                          {item.label}
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {item.comingSoon && (
                            <span className="text-xs px-1.5 py-0.5 rounded-md bg-gradient-to-r from-purple-500/90 to-blue-600/90 text-white">
                              SOON
                            </span>
                          )}
                        </div>
                      </div>
                    ) : (
                      <Link
                        key={item.id}
                        href={item.href}
                        className={cn(
                          "group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all relative",
                          activeSection === item.id
                            ? "bg-gradient-to-r from-[#1a1f30] to-[#1a1f30]/80 text-white" 
                            : "hover:bg-[#1a1f30]/40 text-gray-300 hover:text-white",
                          item.id === "challenges" && ""
                        )}
                      >
                        <div className="flex items-center">
                          {activeSection === item.id && (
                            <motion.div 
                              layoutId="activeIndicator"
                              className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-full"
                              transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                          )}
                          {item.id === "challenges" ? (
                            <div className="relative mr-3">
                              <item.icon className={cn(
                                "h-5 w-5 transition-colors",
                                activeSection === item.id ? "text-blue-400" : "text-blue-500"
                              )} />
                              
                            </div>
                          ) : (
                            <item.icon className={cn(
                              "mr-3 h-5 w-5 transition-colors",
                              activeSection === item.id ? "text-blue-400" : "text-gray-400 group-hover:text-gray-200"
                            )} />
                          )}
                          {item.id === "challenges" ? (
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 font-medium">
                              {item.label}
                            </span>
                          ) : (
                            item.label
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {item.badge && (
                            <span className="bg-amber-500/20 text-amber-400 text-xs px-1.5 py-0.5 rounded-full">
                              {item.badge}
                            </span>
                          )}
                          {item.isPremium && (
                            <span className="text-xs px-1.5 py-0.5 rounded-md bg-gradient-to-r from-amber-500/90 to-amber-600/90 text-white">
                              PRO
                            </span>
                          )}
                          {item.isPremium && (
                            <ChevronRight className="h-3.5 w-3.5 text-gray-500" />
                          )}
                        </div>
                      </Link>
                    )
                  ))}
                </nav>
              </div>
            </ScrollArea>
            
            {/* Bottom Action Buttons */}
            <div className="px-3 pt-2 pb-3 border-t border-[#1a1f30]/60">
              {/* AI Assistant Button */}
              <button
                onClick={handleAIButtonClick}
                className="w-full px-3 py-3 mb-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium text-sm flex items-center justify-center hover:from-blue-700 hover:to-indigo-800 transition-colors shadow-md hover:shadow-lg"
                aria-label="Open AI Assistant"
              >
                <Sparkles className="mr-2 h-4 w-4 text-blue-300" />
                AI Assistant
              </button>
              
              {/* Premium banner for free users */}
              {userTier === "free" && (
                <div className="p-3 rounded-xl bg-gradient-to-br from-[#1F2A3C] to-[#121A29] border border-[#1a1f30] shadow-lg">
                  <div className="flex items-center mb-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 flex items-center justify-center mr-2">
                      <Sparkles className="h-3.5 w-3.5 text-white" />
                    </div>
                    <h4 className="text-sm font-medium text-white">Unlock Premium</h4>
                  </div>
                  
                  <p className="text-xs text-gray-400 leading-relaxed mb-2">Get analytics, unlimited challenges, and premium features.</p>
                  
                  <Link
                    href="/upgrade"
                    className="block w-full py-2 text-center rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-medium hover:from-amber-600 hover:to-amber-700 transition-colors shadow-sm"
                  >
                    Upgrade Now
                  </Link>
                </div>
              )}
            </div>
            
            {/* User section */}
            <UserSection 
              onLogout={handleLogout} 
            />
          </div>
        </div>
      </motion.aside>
      
      {/* Mobile menu toggle button */}
      {!isOpen && !isDesktop && (
        <button
          onClick={() => {
            open();
          }}
          className="fixed left-4 top-4 z-30 p-2.5 rounded-lg bg-[#080b13] text-white shadow-lg border border-[#1a1f30]/40 hover:bg-[#0F1724] transition-colors"
          aria-label="Open sidebar menu"
        >
          <Menu size={22} />
        </button>
      )}
      
      {/* AI Introduction Modal */}
      <AIIntroduction 
        isOpen={showAIIntro} 
        onClose={() => {
          setShowAIIntro(false);
          if (typeof window !== 'undefined') {
            localStorage.setItem("hasSeenAIIntro", "true");
          }
        }} 
        onStartAIChat={handleStartAIChat} 
      />
    </>
  );
}
