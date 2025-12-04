import { ButtonHTMLAttributes, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { VariantProps, cva } from "class-variance-authority";

const gradientVariants = cva(
  "relative bg-background-main border-0 rounded-full z-10",
  {
    variants: {
      size: {
        sm: "px-5 py-1.5 text-sm min-w-[140px]",
        md: "px-6 py-2 text-base min-w-[160px]",
        lg: "px-8 py-2.5 text-lg min-w-[180px]",
      },
    },
    defaultVariants: {
      size: "sm",
    },
  }
);

export interface GradientButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof gradientVariants> {
  children: ReactNode;
  gradientFrom?: string;
  gradientTo?: string;
  className?: string;
  buttonClassName?: string;
}

export function GradientButton({
  children,
  gradientFrom = "from-indigo-500",
  gradientTo = "to-purple-600",
  className,
  buttonClassName,
  size,
  ...props
}: GradientButtonProps) {
  return (
    <div className={cn("relative", className)}>
      <div className={cn("absolute -inset-[1px] bg-gradient-to-r rounded-full", gradientFrom, gradientTo)}></div>
      <Button 
        variant="outline" 
        size="sm" 
        className={cn(gradientVariants({ size }), buttonClassName)}
        {...props}
      >
        {children}
      </Button>
    </div>
  );
} 