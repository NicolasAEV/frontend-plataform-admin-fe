import * as React from "react";
import { cn } from "@/lib/utils";

export interface MarketingButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
}

const MarketingButton = React.forwardRef<HTMLButtonElement, MarketingButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

    const variants = {
      default: "bg-linear-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/40",
      destructive:
        "bg-linear-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 shadow-lg shadow-red-500/30",
      outline:
        "border-2 border-orange-300 bg-transparent text-orange-600 hover:bg-orange-50 hover:border-orange-400",
      secondary:
        "bg-slate-100 text-slate-900 hover:bg-slate-200 shadow-sm",
      ghost: "hover:bg-slate-100 hover:text-slate-900",
      link: "text-orange-600 underline-offset-4 hover:underline hover:text-orange-700",
    };

    const sizes = {
      default: "h-10 px-4 py-2",
      sm: "h-9 rounded-md px-3",
      lg: "h-11 rounded-md px-8",
      icon: "h-10 w-10",
    };

    return (
      <button
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

MarketingButton.displayName = "MarketingButton";

export { MarketingButton };
