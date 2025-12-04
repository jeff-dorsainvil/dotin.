"use client";

import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface DetailCardProps {
  title: string;
  icon: ReactNode;
  iconColor: string;
  iconBgColor: string;
  children: ReactNode;
}

export function DetailCard({
  title,
  icon,
  iconColor,
  iconBgColor,
  children
}: Readonly<DetailCardProps>) {
  return (
    <Card className="border-border/40 shadow-sm bg-background">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          <div className={`p-2 rounded-md ${iconBgColor} ${iconColor}`}>
            {icon}
          </div>
        </div>
        
        <div className="space-y-4">
          {children}
        </div>
      </CardContent>
    </Card>
  );
} 