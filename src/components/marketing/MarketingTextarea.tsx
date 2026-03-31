import * as React from "react";
import { cn } from "@/lib/utils";

export type MarketingTextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const MarketingTextarea = React.forwardRef<HTMLTextAreaElement, MarketingTextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:border-transparent disabled:cursor-not-allowed disabled:opacity-50 transition-all",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
MarketingTextarea.displayName = "MarketingTextarea";

export { MarketingTextarea };
