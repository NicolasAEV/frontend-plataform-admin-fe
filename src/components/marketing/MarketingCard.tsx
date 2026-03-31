import * as React from "react";
import { cn } from "@/lib/utils";

const MarketingCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border bg-white text-slate-900 shadow-sm",
      className
    )}
    {...props}
  />
));
MarketingCard.displayName = "MarketingCard";

const MarketingCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
MarketingCardHeader.displayName = "MarketingCardHeader";

const MarketingCardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight text-slate-900",
      className
    )}
    {...props}
  />
));
MarketingCardTitle.displayName = "MarketingCardTitle";

const MarketingCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-slate-600", className)}
    {...props}
  />
));
MarketingCardDescription.displayName = "MarketingCardDescription";

const MarketingCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
MarketingCardContent.displayName = "MarketingCardContent";

const MarketingCardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
MarketingCardFooter.displayName = "MarketingCardFooter";

export {
  MarketingCard,
  MarketingCardHeader,
  MarketingCardFooter,
  MarketingCardTitle,
  MarketingCardDescription,
  MarketingCardContent
};
