import * as React from "react";
import { cn } from "@/lib/utils";

export interface MarketingLabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement> {}

const MarketingLabel = React.forwardRef<HTMLLabelElement, MarketingLabelProps>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "text-sm font-medium leading-none text-slate-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...props}
    />
  )
);
MarketingLabel.displayName = "MarketingLabel";

export { MarketingLabel };
