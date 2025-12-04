"use client";

import { ReactNode } from "react";

interface InfoItemProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
}

export function InfoItem({ label, value, icon }: Readonly<InfoItemProps>) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1">
        {icon && icon}
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
} 