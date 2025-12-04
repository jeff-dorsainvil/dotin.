import { cn } from "@/lib/utils";
import { Button } from "./button";
import { CalendarDays, CalendarClock } from "lucide-react";

interface FrequencySelectorProps {
  value: "daily" | "weekly";
  onChange: (value: "daily" | "weekly") => void;
  className?: string;
}

export function FrequencySelector({
  value,
  onChange,
  className,
}: Readonly<FrequencySelectorProps>) {
  return (
    <div
      className={cn("flex rounded-lg gap-1 p-1 bg-background/50", className)}
    >
      <Button
        type="button"
        variant="ghost"
        onClick={() => onChange("daily")}
        className={cn(
          "flex items-center justify-center gap-2 px-2 py-0.5 h-auto rounded-xl transition-all duration-200",
          value === "daily"
            ? "bg-primary/20 text-primary shadow-lg hover:bg-primary/30"
            : "hover:bg-white/5 text-text-secondary hover:text-text-primary"
        )}
      >
        <CalendarDays className="h-4 w-4" />
        Daily
      </Button>
      <Button
        type="button"
        variant="ghost"
        onClick={() => onChange("weekly")}
        className={cn(
          "flex items-center justify-center gap-2 px-3 py-0.5 h-auto rounded-xl transition-all duration-200",
          value === "weekly"
            ? "bg-primary/20 text-primary shadow-lg hover:bg-primary/30"
            : "hover:bg-white/5 text-text-secondary hover:text-text-primary"
        )}
      >
        <CalendarClock className="h-4 w-4" />
        Weekly
      </Button>
    </div>
  );
}
