import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default:
      "border-0 bg-linear-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30",
    secondary:
      "border-0 bg-slate-700/50 text-slate-300 backdrop-blur-sm",
    destructive:
      "border-0 bg-red-500/20 text-red-400 backdrop-blur-sm",
    outline: "border-0 text-slate-300 bg-slate-700/30 backdrop-blur-sm",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
