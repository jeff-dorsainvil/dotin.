import React from "react";
import { format } from "date-fns";
import { CalendarIcon, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { cn } from "@/lib/utils";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

/**
 * Label component with optional tooltip
 */
type LabelWithTooltipProps = {
  htmlFor: string;
  label: string;
  tooltip?: string;
};

export const LabelWithTooltip = ({ htmlFor, label, tooltip }: LabelWithTooltipProps) => {
  if (!tooltip) {
    return (
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
    );
  }
  
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Info className="h-4 w-4 text-muted-foreground cursor-help" />
          </TooltipTrigger>
          <TooltipContent>
            <p className="max-w-xs">{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};

// Custom Popover components styled to match shadcn/ui
const Popover = PopoverPrimitive.Root;

const PopoverTrigger = PopoverPrimitive.Trigger;

const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        "z-50 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )}
      {...props}
    />
  </PopoverPrimitive.Portal>
));
PopoverContent.displayName = PopoverPrimitive.Content.displayName;

/**
 * Date picker field component
 */
type DatePickerFieldProps = {
  label: string;
  id: string;
  value?: Date;
  onChange: (date?: Date) => void;
};

export const DatePickerField = ({ label, id, value, onChange }: DatePickerFieldProps) => {
  // Get current date at midnight to use as minimum date
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium">{label}</Label>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id={id}
            className={cn(
              "w-full justify-between text-left font-normal py-6 group relative overflow-hidden",
              !value && "text-muted-foreground",
              value && "bg-primary/5 border-primary/40"
            )}
          >
            <div className="flex items-center space-x-2">
              <CalendarIcon className={cn(
                "h-4 w-4", 
                value ? "text-primary" : "text-muted-foreground"
              )} />
              <span className={cn(
                value ? "font-medium" : "text-muted-foreground"
              )}>
                {value ? format(value, "EEEE, MMMM d, yyyy") : "Select date"}
              </span>
            </div>
            
            {value && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-7 px-2 opacity-0 group-hover:opacity-100 transition-opacity absolute right-9"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(undefined);
                }}
              >
                Clear
              </Button>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 shadow-lg rounded-lg border" align="start">
          <div className="p-3 border-b bg-primary/5">
            <h4 className="font-medium flex items-center">
              <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
              {value ? format(value, "MMMM yyyy") : "Select a date"}
            </h4>
            {value && (
              <p className="text-sm text-muted-foreground mt-1">
                You selected {format(value, "EEEE, MMMM d, yyyy")}
              </p>
            )}
          </div>
          <DayPicker
            mode="single"
            selected={value}
            onSelect={onChange}
            autoFocus
            className="p-3"
            // hidden={{ before: today }}
            disabled={[{ before: today }]}
            modifiers={{
              today: today
            }}
            classNames={{
              months: "flex flex-col space-y-4",
              month: "space-y-4",
              caption: "flex justify-center pt-1 relative items-center",
              caption_label: "text-sm font-medium",
              nav: "space-x-1 flex items-center",
              nav_button: cn(
                "h-7 w-7 bg-transparent p-0 hover:bg-accent rounded-full transition-colors",
                "flex items-center justify-center"
              ),
              nav_button_previous: "absolute left-1",
              nav_button_next: "absolute right-1",
              table: "w-full border-collapse space-y-1",
              head_row: "flex",
              head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
              row: "flex w-full mt-2",
              cell: cn(
                "h-9 w-9 text-center text-sm p-0 relative",
                "[&:has([aria-selected])]:bg-accent rounded-full",
                "first:[&:has([aria-selected])]:rounded-l-full",
                "last:[&:has([aria-selected])]:rounded-r-full"
              ),
              day: cn(
                "h-9 w-9 p-0 font-normal aria-selected:opacity-100 rounded-full",
                "hover:bg-accent hover:text-accent-foreground transition-colors",
                "focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-primary/50"
              ),
              day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
              day_today: "bg-accent/50 text-accent-foreground font-semibold",
              day_outside: "text-muted-foreground opacity-50",
              day_disabled: "text-muted-foreground opacity-50 cursor-not-allowed",
            }}
            footer={
              <div className="p-3 border-t text-xs text-muted-foreground bg-muted/30">
                <p className="flex items-center">
                  <Info className="h-3 w-3 mr-1 text-primary/70" />
                  Dates before today are disabled
                </p>
              </div>
            }
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}; 