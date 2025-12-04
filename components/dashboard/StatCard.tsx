"use client";

import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  iconColor: string;
  iconBgColor: string;
  subtitle?: string;
}

export function StatCard({
  title,
  value,
  icon,
  iconColor,
  iconBgColor,
  subtitle
}: Readonly<StatCardProps>) {
  return (
    <Card className="border-border/40 shadow-sm bg-background hover:bg-muted/30 transition-colors">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-muted-foreground text-sm">{title}</p>
            <p className="text-2xl font-semibold mt-1">{value}</p>
          </div>
          <div className={`p-2 rounded-md ${iconBgColor} ${iconColor}`}>
            {icon}
          </div>
        </div>
        {subtitle && (
          <div className="text-xs text-muted-foreground mt-2 truncate">
            {subtitle}
          </div>
        )}
      </CardContent>
    </Card>
  );
} 