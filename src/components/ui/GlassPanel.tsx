import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  heavy?: boolean;
}

const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ className, heavy = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          heavy ? "glass-panel-heavy" : "glass-panel",
          "rounded-2xl transition-all duration-300",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassPanel.displayName = "GlassPanel";
export { GlassPanel };
