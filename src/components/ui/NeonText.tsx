import { HTMLAttributes, forwardRef, ElementType } from "react";
import { cn } from "@/lib/utils";

interface NeonTextProps extends HTMLAttributes<HTMLElement> {
  color?: "cyan" | "purple";
  as?: ElementType;
}

const NeonText = forwardRef<HTMLElement, NeonTextProps>(
  ({ className, color = "cyan", as: Component = "span", children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(
          color === "cyan" ? "neon-text-cyan" : "neon-text-purple",
          "font-mono tracking-wider",
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

NeonText.displayName = "NeonText";
export { NeonText };
