"use client";

import { Shapes, Lightbulb, ArrowRight, TrendingUp, Users } from "lucide-react";
import AppLogo from "@/components/common/AppLogo";

const features = [
  {
    title: "Track Daily Habits",
    description: "Create and track personalized habits with flexible schedules.",
    icon: Shapes,
    color: "bg-blue-500/10",
    textColor: "text-blue-500",
  },
  {
    title: "Smart Insights",
    description: "Get data-driven insights to improve your consistency.",
    icon: Lightbulb,
    color: "bg-amber-500/10",
    textColor: "text-amber-500",
  },
  {
    title: "Achieve Goals",
    description: "Set and accomplish your personal and professional goals.",
    icon: TrendingUp,
    color: "bg-emerald-500/10",
    textColor: "text-emerald-500",
  },
  {
    title: "Social Accountability",
    description: "Connect with others for mutual growth and encouragement.",
    icon: Users,
    color: "bg-purple-500/10",
    textColor: "text-purple-500",
  },
];

export default function PromoSection() {
  return (
    <div className="order-2 md:order-1 w-full md:w-7/12 lg:w-1/2 bg-background-main relative overflow-hidden md:h-screen z-10 mt-6 md:mt-0">

      <div className="md:hidden w-full h-px bg-white/10 mb-8"></div>
      
      <div className="absolute top-0 left-0 w-full h-full bg-primary/5 opacity-20" />
      
      <div className="relative flex flex-col justify-start md:justify-center items-center px-5 pb-12 md:h-full md:py-0 md:px-12 lg:px-16">
        <div className="max-w-lg w-full text-center md:text-left">
          <div className="hidden md:flex md:mb-10 md:justify-start">
            <AppLogo />
          </div>
          
          <h1 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6 text-white">
            <span>Track habits,</span>{' '}
            <span className="inline-block">achieve goals,</span>{' '}
            <span className="relative">
              grow together
              <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-primary/50 rounded-full w-full" />
            </span>
          </h1>
          
          <p className="text-text-secondary text-sm sm:text-base md:text-lg mb-8 md:mb-10 leading-relaxed">
            Join our community of goal achievers building better habits through social accountability and data-driven insights.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 md:hidden">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="bg-background-light/10 backdrop-blur-sm rounded-xl p-4 border border-white/5 hover:border-white/10 transition-colors"
              >
                <div className="flex items-center mb-2">
                  <div className={`${feature.color} p-2 rounded-lg mr-3 flex-shrink-0 flex items-center justify-center`}>
                    <feature.icon className={`w-4 h-4 ${feature.textColor}`} />
                  </div>
                  <h3 className="text-white text-sm font-medium flex items-center">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-text-secondary text-xs">{feature.description}</p>
              </div>
            ))}
          </div>
          
          <div className="hidden md:block space-y-5 md:space-y-7 mb-12">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="flex items-start group"
              >
                <div className={`${feature.color} p-3 rounded-xl mr-4 flex-shrink-0 flex items-center justify-center`}>
                  <feature.icon className={`w-5 h-5 ${feature.textColor}`} />
                </div>
                <div>
                  <h3 className="text-white text-base font-medium mb-1 flex items-center">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary text-sm group-hover:text-text-primary transition-colors">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex gap-3 items-center justify-center md:justify-start">
            <span className="text-primary/70 text-xs font-medium">Start your journey</span>
            <ArrowRight className="w-3.5 h-3.5 text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
} 